import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Lightbulb,
  CheckCircle2,
  Clock,
  Volume2,
  EyeOff,
  ChevronRight,
  AlertCircle,
} from 'lucide-react';
import { VocabWord } from '../data/vocabList.ts';
import { WordProgress, recordAnswer } from '../utils/srsEngine.ts';
import type { QuestionItem } from '../utils/questionGenerator.ts';
import { TestSessionResult } from '../utils/storage.ts';
import { getPracticeKeyAction } from '../utils/practiceKeys.ts';
import { shouldShowInSessionSignupPrompt } from '../utils/signupPrompt.ts';
import { useSignupPromptSnooze } from '../hooks/useSignupPromptSnooze.ts';
import { SignupPrompt } from './SignupPrompt.tsx';
import { PracticeResults } from './PracticeResults.tsx';
import { AnswerOptionCard } from './AnswerOptionCard.tsx';
import { PracticeSetup } from './PracticeSetup.tsx';
import {
  buildSessionQuestions,
  getDefaultQuestionCount,
  selectSessionWords,
  type PracticeMode,
  type TierFilter,
} from '../utils/practiceSession.ts';
import { speakText, speakWord, getSpeakableBlankedSentence } from '../utils/speech.ts';

export type { PracticeMode } from '../utils/practiceSession.ts';

function scrollViewportToTop(): void {
  if (typeof window === 'undefined') return;
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

interface PracticeViewProps {
  allWords: VocabWord[];
  progressMap: Record<string, WordProgress>;
  onUpdateProgress: (newMap: Record<string, WordProgress>) => void;
  onRecordSession: (session: TestSessionResult) => void;
  initialMode?: PracticeMode;
  initialTier?: TierFilter;
  preselectedWords?: VocabWord[];
  onNavigateToTab: (tab: 'dashboard' | 'incorrect' | 'directory') => void;
  /** Opens sign-up; when given (guests on a cloud-enabled site), the results screen invites them to save progress */
  onRequestSignUp?: () => void;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  allWords,
  progressMap,
  onUpdateProgress,
  onRecordSession,
  initialMode = 'adaptive',
  initialTier = 'all',
  preselectedWords,
  onNavigateToTab,
  onRequestSignUp,
}) => {
  // Session Configuration State
  const [mode, setMode] = useState<PracticeMode>(initialMode);
  const [tierFilter, setTierFilter] = useState<TierFilter>(initialTier);
  // 5 questions for a brand-new student's first session, 10 afterwards (they can still pick any length)
  const [questionCount, setQuestionCount] = useState<number>(() => getDefaultQuestionCount(progressMap));
  const [timedMode, setTimedMode] = useState<boolean>(initialMode === 'quick-quiz');

  // Active Session State
  const [isPracticing, setIsPracticing] = useState<boolean>(false);
  const [isComplete, setIsComplete] = useState<boolean>(false);
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [strikethroughOptions, setStrikethroughOptions] = useState<Record<string, boolean>>({});
  const [eliminateToolActive, setEliminateToolActive] = useState<boolean>(false);
  const [timerSeconds, setTimerSeconds] = useState<number>(initialMode === 'quick-quiz' ? 24 : 60);

  // Session Results Tracking
  const [sessionResults, setSessionResults] = useState<{
    correctCount: number;
    incorrectWords: VocabWord[];
    masteredWords: VocabWord[];
  }>({
    correctCount: 0,
    incorrectWords: [],
    masteredWords: [],
  });

  // Guest sign-up invitations (after the 5th answer and on the results screen); "Not now" snoozes all of them
  const signupSnooze = useSignupPromptSnooze();
  const showSignupPrompt = Boolean(onRequestSignUp) && !signupSnooze.isSnoozed;

  const submitHandlerRef = useRef<() => void>(() => {});
  const nextHandlerRef = useRef<() => void>(() => {});
  // Question id already answered, so one answer can never be recorded twice
  const submittedQuestionIdRef = useRef<string | null>(null);

  // Sync mode and tier when launched from Dashboard
  useEffect(() => {
    setMode(initialMode);
    if (initialMode === 'quick-quiz') {
      setTimedMode(true);
    }
  }, [initialMode]);

  useEffect(() => {
    setTierFilter(initialTier);
  }, [initialTier]);

  // Handle preselected words directly if passed
  useEffect(() => {
    if (preselectedWords && preselectedWords.length > 0) {
      startSessionWithWords(preselectedWords);
    }
  }, [preselectedWords]);

  // Timer countdown (pure state decrement only; never call parent callbacks inside updater)
  useEffect(() => {
    if (!isPracticing || isAnswerSubmitted || !timedMode || isComplete) return;

    const interval = setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [isPracticing, isAnswerSubmitted, timedMode, isComplete, currentIndex]);

  // Auto-submit safely outside state updater when timer reaches 0
  useEffect(() => {
    if (isPracticing && !isAnswerSubmitted && timedMode && !isComplete && timerSeconds === 0) {
      submitHandlerRef.current();
    }
  }, [timerSeconds, isPracticing, isAnswerSubmitted, timedMode, isComplete]);

  // Keyboard shortcuts: A–D or 1–4 to pick, Enter to submit / go to the next question
  useEffect(() => {
    if (!isPracticing || isComplete) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const action = getPracticeKeyAction(e, {
        isAnswerSubmitted,
        hasSelection: selectedOptionId !== null,
      });
      if (!action) return;
      e.preventDefault();
      if (action.type === 'select') {
        setSelectedOptionId(action.optionId);
      } else if (action.type === 'submit') {
        submitHandlerRef.current();
      } else {
        nextHandlerRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPracticing, isComplete, isAnswerSubmitted, selectedOptionId, currentIndex]);

  const startSessionWithWords = (targetWords: VocabWord[]) => {
    const isQuickQuiz = mode === 'quick-quiz';
    const generated = buildSessionQuestions(targetWords, mode, progressMap, allWords);

    setQuestions(generated);
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setIsAnswerSubmitted(false);
    setStrikethroughOptions({});
    setTimerSeconds(isQuickQuiz ? 24 : 60);
    setSessionResults({
      correctCount: 0,
      incorrectWords: [],
      masteredWords: [],
    });
    setIsPracticing(true);
    setIsComplete(false);
    scrollViewportToTop();
  };

  useLayoutEffect(() => {
    if (isPracticing || isComplete) {
      scrollViewportToTop();
    }
  }, [isPracticing, isComplete, currentIndex]);

  const handleStartSession = () => {
    if (mode === 'quick-quiz') setTimedMode(true);
    startSessionWithWords(
      selectSessionWords(allWords, progressMap, mode, tierFilter, questionCount),
    );
  };

  const currentQ = questions[currentIndex];

  const handleSubmitAnswer = () => {
    if (!currentQ || isAnswerSubmitted || submittedQuestionIdRef.current === currentQ.id) return;
    submittedQuestionIdRef.current = currentQ.id;

    const chosenOption = currentQ.options.find((o) => o.id === selectedOptionId);
    const isCorrect = chosenOption ? chosenOption.isCorrect : false;

    const currentProg = progressMap[currentQ.word.id];
    const updatedProg = recordAnswer(currentProg, currentQ.word.id, isCorrect, {
      questionType: currentQ.type,
      questionText: currentQ.rawSentence,
      userAnswer: chosenOption ? chosenOption.text : '(Timeout / Unanswered)',
      correctAnswer:
        currentQ.type === 'sentence-completion' ? currentQ.word.word : currentQ.word.definition,
    });

    const newMap = {
      ...progressMap,
      [currentQ.word.id]: updatedProg,
    };
    onUpdateProgress(newMap);

    const newIncorrect = [...sessionResults.incorrectWords];
    const newMastered = [...sessionResults.masteredWords];

    if (isCorrect) {
      if (updatedProg.status === 'mastered') {
        newMastered.push(currentQ.word);
        try {
          confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.7 },
          });
        } catch (e) {}
      }
    } else {
      newIncorrect.push(currentQ.word);
    }

    setSessionResults({
      correctCount: sessionResults.correctCount + (isCorrect ? 1 : 0),
      incorrectWords: newIncorrect,
      masteredWords: newMastered,
    });

    setIsAnswerSubmitted(true);
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsAnswerSubmitted(false);
      setStrikethroughOptions({});
      setTimerSeconds(mode === 'quick-quiz' ? 24 : 60);
    } else {
      finishSession();
    }
  };

  const finishSession = () => {
    setIsComplete(true);
    setIsPracticing(false);

    const sessionRecord: TestSessionResult = {
      id: `session_${Date.now()}`,
      timestamp: Date.now(),
      mode,
      total: questions.length,
      correct: sessionResults.correctCount,
      incorrectWords: sessionResults.incorrectWords.map((w) => w.word),
      masteredWords: sessionResults.masteredWords.map((w) => w.word),
    };
    onRecordSession(sessionRecord);

    if (sessionResults.correctCount >= Math.ceil(questions.length * 0.8)) {
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
        });
      } catch (e) {}
    }
  };

  useEffect(() => {
    submitHandlerRef.current = handleSubmitAnswer;
    nextHandlerRef.current = handleNextQuestion;
  });

  // 1. SESSION COMPLETE SCREEN
  if (isComplete) {
    return (
      <PracticeResults
        correctCount={sessionResults.correctCount}
        totalQuestions={questions.length}
        incorrectWords={sessionResults.incorrectWords}
        masteredWords={sessionResults.masteredWords}
        onRetryIncorrect={() => startSessionWithWords(sessionResults.incorrectWords)}
        onStartAnother={() => {
          setIsComplete(false);
          setIsPracticing(false);
          scrollViewportToTop();
        }}
        onViewDashboard={() => onNavigateToTab('dashboard')}
        signupPrompt={
          onRequestSignUp && showSignupPrompt
            ? { onCreateAccount: onRequestSignUp, onDismiss: signupSnooze.dismiss }
            : undefined
        }
      />
    );
  }

  // 2. ACTIVE QUESTION VIEW (SAT BLUEBOOK STYLE)
  if (isPracticing && currentQ) {
    const isChosenOptionCorrect =
      isAnswerSubmitted && selectedOptionId === currentQ.correctOptionId;
    const progressForWord = progressMap[currentQ.word.id];
    const consecutive = progressForWord?.consecutiveCorrect || 0;

    return (
      <div
        data-practice-root
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 pb-24 md:pb-6 space-y-5 sm:space-y-6"
      >
        {/* SAT Digital Exam Top Bar */}
        <div className="bg-white rounded-2xl px-4 sm:px-6 py-3.5 sm:py-4 shadow-xs border border-slate-200/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <span className="font-bold text-slate-900 text-xs sm:text-sm tracking-wide whitespace-nowrap">
              Question {currentIndex + 1} of {questions.length}
            </span>
            <div className="w-24 sm:w-44 bg-slate-100 h-2 rounded-full overflow-hidden hidden sm:block">
              <div
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                className="bg-brand-700 h-full transition-all duration-300"
              />
            </div>
            <span className="text-2xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 truncate">
              {currentQ.type === 'sentence-completion' ? 'Sentence Completion' : 'Words in Context'}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Elimination Tool Toggle */}
            <button
              onClick={() => setEliminateToolActive(!eliminateToolActive)}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                eliminateToolActive
                  ? 'bg-rose-50 border-rose-300 text-rose-700'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
              title="Toggle Option Elimination Mode (Cross out choices)"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Eliminate Choices</span>
            </button>

            {/* Timer if enabled */}
            {timedMode && (
              <div
                className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-mono font-bold tabular-nums ${
                  timerSeconds <= 15
                    ? 'bg-rose-100 text-rose-700 animate-pulse'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{timerSeconds}s</span>
              </div>
            )}
          </div>
        </div>

        {/* SAT Reading Passage & Question Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Passage & Context */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-xs border border-slate-200/90 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs text-slate-500">
                <span className="font-semibold uppercase tracking-wider text-2xs sm:text-xs">
                  Section 1 · Reading &amp; Writing Excerpt
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-2xs font-bold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
                    {currentQ.word.tier.toUpperCase()} TIER
                  </span>
                  <button
                    onClick={() =>
                      speakText(
                        currentQ.type === 'sentence-completion' && !isAnswerSubmitted
                          ? getSpeakableBlankedSentence(currentQ.sentenceParts.before)
                          : currentQ.rawSentence,
                      )
                    }
                    className="flex items-center gap-1 text-slate-600 hover:text-brand-700 transition-colors cursor-pointer"
                    title="Listen to the passage"
                    aria-label="Listen to the passage"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Audio</span>
                  </button>
                </div>
              </div>

              {/* The Text Passage in authentic academic serif */}
              <div className="text-base sm:text-lg lg:text-xl font-serif text-slate-800 leading-relaxed sm:leading-loose p-2 sm:p-4 rounded-xl bg-slate-50/60 border border-slate-200/70">
                {currentQ.sentenceParts.before}
                {currentQ.sentenceParts.highlighted && (
                  <span className="underline decoration-brand-500 decoration-3 font-semibold text-brand-900 bg-brand-100/80 px-1 rounded">
                    {currentQ.sentenceParts.highlighted}
                  </span>
                )}
                {currentQ.sentenceParts.after}
              </div>

              <div className="flex items-center justify-between text-2xs text-slate-400 pt-1">
                <span>Domain: Humanities &amp; Science Literature</span>
                <span>Adaptive Leitner Engine Active</span>
              </div>
            </div>

            {/* Detailed Solution & Strategy Breakdown */}
            {isAnswerSubmitted && (
              <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-xs border border-slate-200/90 space-y-4 ui-fade-in">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-brand-700" />
                    <span>SAT Strategy &amp; Context Analysis</span>
                  </h4>
                  <span className="text-xs text-slate-500 font-medium">
                    Word: <strong className="text-slate-900">{currentQ.word.word}</strong> (
                    {currentQ.word.pos})
                  </span>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-1.5">
                    <p className="text-slate-900 font-medium">
                      <strong>Definition:</strong> {currentQ.explanation.definition}
                    </p>
                    {currentQ.explanation.secondaryMeaning && (
                      <p className="text-amber-900 bg-amber-50/80 px-2.5 py-1 rounded border border-amber-200/70 text-xs">
                        <strong>2nd meaning:</strong> {currentQ.explanation.secondaryMeaning}
                      </p>
                    )}
                  </div>

                  <div className="bg-brand-50/50 p-3.5 rounded-xl border border-brand-100 space-y-1">
                    <span className="text-2xs font-bold uppercase tracking-wider text-brand-800 block">
                      Passage Clue Analysis
                    </span>
                    <p className="text-slate-800 leading-relaxed italic text-xs sm:text-sm">
                      {currentQ.explanation.clueAnalysis}
                    </p>
                  </div>

                  {/* Distractor Elimination Guide */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <span className="text-2xs font-bold uppercase tracking-wider text-slate-500 block">
                      Distractor Elimination Analysis
                    </span>
                    <div className="space-y-1.5 text-xs">
                      {currentQ.explanation.distractors.map((d, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 bg-slate-50/80 p-2 rounded-lg"
                        >
                          <span className="text-rose-500 font-bold shrink-0">✕</span>
                          <span className="text-slate-600">{d.meaningOrNote}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Question Prompt, 4 Options & Response Controls */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6 lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-xs border border-slate-200/90 space-y-5">
              {/* Question Prompt */}
              <div className="space-y-1.5">
                <span className="text-2xs font-bold uppercase tracking-wider text-brand-700">
                  Question Prompt
                </span>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-snug">
                  {currentQ.prompt}
                </h2>
                <p className="text-2xs sm:text-xs text-slate-500">
                  Only one choice is correct. Use context clues and tone to eliminate traps.
                </p>
              </div>

              {/* 4 Multiple Choice Options (A, B, C, D) */}
              <div
                className="grid grid-cols-1 gap-2.5 sm:gap-3"
                role="radiogroup"
                aria-label="Multiple choice options"
              >
                {currentQ.options.map((option) => (
                  <AnswerOptionCard
                    key={option.id}
                    option={option}
                    isSelected={selectedOptionId === option.id}
                    isStriked={!!strikethroughOptions[option.id]}
                    isAnswerSubmitted={isAnswerSubmitted}
                    eliminateToolActive={eliminateToolActive}
                    onSelect={() => setSelectedOptionId(option.id)}
                    onToggleStrike={() =>
                      setStrikethroughOptions((prev) => ({
                        ...prev,
                        [option.id]: !prev[option.id],
                      }))
                    }
                  />
                ))}
              </div>

              {/* Action Bar (Before Submission) */}
              {!isAnswerSubmitted && (
                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={!selectedOptionId}
                    className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all shadow-sm flex items-center justify-center gap-2 ${
                      selectedOptionId
                        ? 'bg-brand-700 hover:bg-brand-800 text-white cursor-pointer shadow-brand-700/20 active:scale-[0.99]'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                    }`}
                  >
                    <span>Submit Answer</span>
                  </button>
                  <p className="text-center text-2xs text-slate-400">
                    Keyboard: <strong>A–D</strong> or <strong>1–4</strong> to select ·{' '}
                    <strong>Enter</strong> to submit
                  </p>
                </div>
              )}

              {/* Status & Next Button (After Submission) */}
              {isAnswerSubmitted && (
                <div className="pt-3 border-t border-slate-100 space-y-4">
                  {/* Result Banner */}
                  <div
                    className={`p-3.5 rounded-xl border flex items-start gap-3 ${
                      isChosenOptionCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                    }`}
                  >
                    {isChosenOptionCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-bold text-sm">
                          {isChosenOptionCorrect ? 'Correct! Excellent deduction.' : 'Incorrect.'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => speakWord(currentQ.word.word)}
                          className="flex items-center gap-1 px-2 py-1 rounded-md bg-white/80 border border-current/20 text-2xs font-semibold hover:bg-white transition-colors cursor-pointer shrink-0"
                          title={`Hear how to say "${currentQ.word.word}"`}
                          aria-label={`Pronounce ${currentQ.word.word}`}
                          data-testid="pronounce-word"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{currentQ.word.word}</span>
                        </button>
                      </div>
                      <p>
                        {isChosenOptionCorrect
                          ? `"${currentQ.word.word}" fits both tone and logical requirements.`
                          : `Correct was (${currentQ.correctOptionId})"${
                              currentQ.options.find((o) => o.isCorrect)?.text
                            }".`}
                      </p>
                      <div className="pt-1">
                        {isChosenOptionCorrect ? (
                          progressForWord?.status === 'mastered' ? (
                            <span className="text-emerald-800 bg-emerald-100/90 px-2 py-0.5 rounded-md font-semibold inline-block">
                              ✓ Mastered &amp; Retired from Active Rotation!
                            </span>
                          ) : (
                            <span className="text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-md font-medium inline-block">
                              Advanced to Reviewing ({consecutive}/3 consecutive correct)
                            </span>
                          )
                        ) : (
                          <span className="text-rose-800 bg-rose-100 px-2 py-0.5 rounded-md font-semibold inline-block">
                            Saved in Error Deck · Will retest with fresh passage
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Early guest sign-up invitation, after the 5th answer */}
                  {onRequestSignUp &&
                    showSignupPrompt &&
                    shouldShowInSessionSignupPrompt({
                      answeredInSession: currentIndex + 1,
                      sessionLength: questions.length,
                      isAnswerSubmitted,
                    }) && (
                      <SignupPrompt
                        variant="compact"
                        placement="in_session"
                        missedCount={sessionResults.incorrectWords.length}
                        onCreateAccount={onRequestSignUp}
                        onDismiss={signupSnooze.dismiss}
                      />
                    )}

                  {/* Next Question CTA */}
                  <button
                    onClick={handleNextQuestion}
                    className="w-full py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm shadow-sm shadow-brand-700/20 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                  >
                    <span>
                      {currentIndex + 1 < questions.length
                        ? 'Next Question'
                        : 'Complete & View Results'}
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <p className="text-center text-2xs text-slate-400">
                    Press <strong>Enter</strong> to advance to next question
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Floating Thumb-Zone Action Dock */}
        <div className="fixed bottom-[calc(3.5rem+env(safe-area-inset-bottom))] left-0 right-0 p-3 bg-white/95 backdrop-blur-md border-t border-slate-200 z-30 shadow-lg md:hidden">
          {!isAnswerSubmitted ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={!selectedOptionId}
              className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                selectedOptionId
                  ? 'bg-brand-700 text-white shadow-md shadow-brand-700/20 cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>Submit Answer</span>
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="w-full py-3 rounded-xl bg-brand-700 text-white font-bold text-sm shadow-md shadow-brand-700/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{currentIndex + 1 < questions.length ? 'Next Question' : 'View Results'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // 3. LAUNCHER / SETUP SCREEN
  return (
    <PracticeSetup
      mode={mode}
      setMode={setMode}
      tierFilter={tierFilter}
      setTierFilter={setTierFilter}
      questionCount={questionCount}
      setQuestionCount={setQuestionCount}
      timedMode={timedMode}
      setTimedMode={setTimedMode}
      onStart={handleStartSession}
    />
  );
};
