import React, { useState, useEffect, useLayoutEffect, useRef} from'react';
import confetti from'canvas-confetti';
import {
  Lightbulb,
  Play,
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  Volume2,
  Award,
  EyeOff,
  ChevronRight,
  AlertCircle,
} from'lucide-react';
import { VocabWord} from'../data/vocabList.ts';
import {
  WordProgress,
  recordAnswer,
  selectNextWordsQueue,
} from'../utils/srsEngine.ts';
import {
  generateQuestion,
  QuestionItem,
  QuestionType,
} from'../utils/questionGenerator.ts';
import { speakWord, TestSessionResult} from'../utils/storage.ts';

export type PracticeMode ='adaptive' |'completion' |'context' |'mixed' |'incorrect' |'quick-quiz';

function formatChoiceSentenceCase(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return text;
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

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
  initialTier?:'all' |'high' |'medium' |'hard';
  preselectedWords?: VocabWord[];
  onNavigateToTab: (tab:'dashboard' |'incorrect' |'directory') => void;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  allWords,
  progressMap,
  onUpdateProgress,
  onRecordSession,
  initialMode ='adaptive',
  initialTier ='all',
  preselectedWords,
  onNavigateToTab,
}) => {
  // Session Configuration State
  const [mode, setMode] = useState<PracticeMode>(initialMode);
  const [tierFilter, setTierFilter] = useState<'all' |'high' |'medium' |'hard'>(initialTier);
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [timedMode, setTimedMode] = useState<boolean>(initialMode ==='quick-quiz');

  // Active Session State
  const [isPracticing, setIsPracticing] = useState<boolean>(false);
  const [isComplete, setIsComplete] = useState<boolean>(false);
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [strikethroughOptions, setStrikethroughOptions] = useState<Record<string, boolean>>({});
  const [eliminateToolActive, setEliminateToolActive] = useState<boolean>(false);
  const [timerSeconds, setTimerSeconds] = useState<number>(initialMode ==='quick-quiz' ? 24 : 60);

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

  const submitHandlerRef = useRef<() => void>(() => {});
  const nextHandlerRef = useRef<() => void>(() => {});

  // Sync mode and tier when launched from Dashboard
  useEffect(() => {
    setMode(initialMode);
    if (initialMode ==='quick-quiz') {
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

  // Keyboard navigation: A, B, C, D to pick; Enter to submit/next
  useEffect(() => {
    if (!isPracticing || isComplete) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const key = e.key.toUpperCase();
      if (!isAnswerSubmitted) {
        if (['A','B','C','D'].includes(key)) {
          setSelectedOptionId(key);
} else if (e.key ==='Enter' && selectedOptionId) {
          submitHandlerRef.current();
}
} else {
        if (e.key ==='Enter') {
          nextHandlerRef.current();
}
}
};

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
}, [isPracticing, isComplete, isAnswerSubmitted, selectedOptionId, currentIndex]);

  const startSessionWithWords = (targetWords: VocabWord[]) => {
    const isQuickQuiz = mode ==='quick-quiz';
    const generated: QuestionItem[] = targetWords.map((word, i) => {
      let qType: QuestionType ='sentence-completion';
      if (mode ==='context') {
        qType ='words-in-context';
} else if (mode ==='mixed' || mode ==='quick-quiz') {
        qType = i % 2 === 0 ?'sentence-completion' :'words-in-context';
} else {
        qType = Math.random() > 0.5 ?'sentence-completion' :'words-in-context';
}

      const p = progressMap[word.id];
      return generateQuestion(word, qType, p?.lastSentenceIndex, allWords);
});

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
    let pool: VocabWord[] = [];
    const count = mode ==='quick-quiz' ? 5 : questionCount;

    if (mode ==='quick-quiz') {
      setTimedMode(true);
      pool = selectNextWordsQueue(allWords, progressMap, 5, {
        tier: tierFilter,
});
} else if (mode ==='incorrect') {
      pool = selectNextWordsQueue(allWords, progressMap, count, {
        onlyIncorrect: true,
        tier: tierFilter,
});
      if (pool.length === 0) {
        pool = selectNextWordsQueue(allWords, progressMap, count, {
          tier: tierFilter,
});
}
} else {
      pool = selectNextWordsQueue(allWords, progressMap, count, {
        tier: tierFilter,
});
}

    if (pool.length === 0) {
      pool = allWords.slice(0, count);
}

    startSessionWithWords(pool);
};

  const currentQ = questions[currentIndex];

  const handleSubmitAnswer = () => {
    if (!currentQ || isAnswerSubmitted) return;

    const chosenOption = currentQ.options.find((o) => o.id === selectedOptionId);
    const isCorrect = chosenOption ? chosenOption.isCorrect : false;

    const currentProg = progressMap[currentQ.word.id];
    const updatedProg = recordAnswer(currentProg, currentQ.word.id, isCorrect, {
      questionType: currentQ.type,
      questionText: currentQ.rawSentence,
      userAnswer: chosenOption ? chosenOption.text :'(Timeout / Unanswered)',
      correctAnswer:
        currentQ.type ==='sentence-completion'
          ? currentQ.word.word
          : currentQ.word.definition,
});

    const newMap = {
      ...progressMap,
      [currentQ.word.id]: updatedProg,
};
    onUpdateProgress(newMap);

    const newIncorrect = [...sessionResults.incorrectWords];
    const newMastered = [...sessionResults.masteredWords];

    if (isCorrect) {
      if (updatedProg.status ==='mastered') {
        newMastered.push(currentQ.word);
        try {
          confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.7},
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
      setTimerSeconds(mode ==='quick-quiz' ? 24 : 60);
} else {
      finishSession();
}
};

  const finishSession = () => {
    setIsComplete(true);
    setIsPracticing(false);

    const sessionRecord: TestSessionResult = {
      id:`session_${Date.now()}`,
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
          origin: { y: 0.6},
});
} catch (e) {}
}
};

  useEffect(() => {
    submitHandlerRef.current = handleSubmitAnswer;
    nextHandlerRef.current = handleNextQuestion;
});

  const toggleStrikethrough = (optionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setStrikethroughOptions((prev) => ({
      ...prev,
      [optionId]: !prev[optionId],
}));
};

  // 1. SESSION COMPLETE SCREEN
  if (isComplete) {
    const accuracy = Math.round((sessionResults.correctCount / questions.length) * 100);

    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-brand-50 border-2 border-brand-200 text-brand-600 flex items-center justify-center mx-auto">
            <Award className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
              Practice Session Completed
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 mt-1">SAT Practice Score Report</h1>
            <p className="text-slate-700 text-sm mt-1">
              {accuracy >= 80
                ?'Outstanding accuracy! Your vocabulary recall is sharp and test-ready.'
                : accuracy >= 60
                ?'Solid progress! Review the items below to turn mistakes into long-term retention.'
                :'Good effort! Missed words are now safely queued in your Saved Incorrect deck for targeted drills.'}
            </p>
          </div>

          {/* Big Score Matrix */}
          <div className="grid grid-cols-3 gap-4 py-4 max-w-lg mx-auto">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <span className="text-xs text-slate-700 block font-medium">Accuracy</span>
              <span
                className={`text-3xl font-extrabold tabular-nums ${
                  accuracy >= 80
                    ?'text-emerald-600'
                    : accuracy >= 60
                    ?'text-amber-600'
                    :'text-rose-600'
}`}
              >
                {accuracy}%
              </span>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <span className="text-xs text-slate-700 block font-medium">Score</span>
              <span className="text-3xl font-extrabold text-slate-900 tabular-nums">
                {sessionResults.correctCount} / {questions.length}
              </span>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <span className="text-xs text-slate-700 block font-medium">Mastered &amp; Retired</span>
              <span className="text-3xl font-extrabold text-emerald-600 tabular-nums">
                +{sessionResults.masteredWords.length}
              </span>
            </div>
          </div>

          {/* Retention Impact Breakdown */}
          <div className="text-left bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Retention &amp; Queue Status Updates
            </h3>

            {/* Mastered words */}
            {sessionResults.masteredWords.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Newly Mastered &amp; Retired from Active Rotation:
                </span>
                <div className="flex flex-wrap gap-2 pt-1">
                  {sessionResults.masteredWords.map((w) => (
                    <span
                      key={w.id}
                      className="text-xs px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-lg font-medium border border-emerald-200/70"
                    >
                      {w.word}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Incorrect words */}
            {sessionResults.incorrectWords.length > 0 ? (
              <div className="space-y-1.5 pt-2 border-t border-slate-200">
                <span className="text-xs font-semibold text-rose-700 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                  Kept in Active Rotation &amp; Saved to Incorrect Deck:
                </span>
                <div className="flex flex-wrap gap-2 pt-1">
                  {sessionResults.incorrectWords.map((w) => (
                    <span
                      key={w.id}
                      className="text-xs px-2.5 py-1 bg-rose-100 text-rose-800 rounded-lg font-medium border border-rose-200/70"
                    >
                      {w.word}
                    </span>
                  ))}
                </div>
                <p className="text-2xs text-slate-700 mt-2">
                  *These words will be presented in subsequent practice rounds using alternative sentence contexts.
                </p>
              </div>
            ) : (
              <div className="text-xs text-emerald-700 font-medium flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Zero errors in this session! No words added to the incorrect queue.
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            {sessionResults.incorrectWords.length > 0 ? (
              <button
                onClick={() => startSessionWithWords(sessionResults.incorrectWords)}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Drill Missed Words Immediately ({sessionResults.incorrectWords.length})</span>
              </button>
            ) : null}

            <button
              onClick={() => {
                setIsComplete(false);
                setIsPracticing(false);
                scrollViewportToTop();
}}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm shadow-md transition-all cursor-pointer"
            >
              Start Another Session
            </button>

            <button
              onClick={() => onNavigateToTab('dashboard')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition-all cursor-pointer"
            >
              View Dashboard
            </button>
          </div>
        </div>
      </div>
    );
}

  // 2. ACTIVE QUESTION VIEW (SAT BLUEBOOK STYLE)
  if (isPracticing && currentQ) {
    const isChosenOptionCorrect =
      isAnswerSubmitted && selectedOptionId === currentQ.correctOptionId;
    const progressForWord = progressMap[currentQ.word.id];
    const consecutive = progressForWord?.consecutiveCorrect || 0;

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 pb-24 md:pb-6 space-y-5 sm:space-y-6">
        {/* SAT Digital Exam Top Bar */}
        <div className="bg-white rounded-2xl px-4 sm:px-6 py-3.5 sm:py-4 shadow-xs border border-slate-200/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <span className="font-bold text-slate-900 text-xs sm:text-sm tracking-wide whitespace-nowrap">
              Question {currentIndex + 1} of {questions.length}
            </span>
            <div className="w-24 sm:w-44 bg-slate-100 h-2 rounded-full overflow-hidden hidden sm:block">
              <div
                style={{ width:`${((currentIndex + 1) / questions.length) * 100}%`}}
                className="bg-brand-700 h-full transition-all duration-300"
              />
            </div>
            <span className="text-2xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 truncate">
              {currentQ.type ==='sentence-completion' ?'Sentence Completion' :'Words in Context'}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Elimination Tool Toggle */}
            <button
              onClick={() => setEliminateToolActive(!eliminateToolActive)}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                eliminateToolActive
                  ?'bg-rose-50 border-rose-300 text-rose-700'
                  :'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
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
                    ?'bg-rose-100 text-rose-700 animate-pulse'
                    :'bg-slate-100 text-slate-700'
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
                    onClick={() => speakWord(currentQ.rawSentence)}
                    className="flex items-center gap-1 text-slate-600 hover:text-brand-700 transition-colors cursor-pointer"
                    title="Listen to full passage pronunciation"
                    aria-label="Listen to full passage"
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
              <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-xs border border-slate-200/90 space-y-4 animate-in fade-in duration-300">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h4 className="font-bold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-brand-700" />
                    <span>SAT Strategy &amp; Context Analysis</span>
                  </h4>
                  <span className="text-xs text-slate-500 font-medium">
                    Word: <strong className="text-slate-900">{currentQ.word.word}</strong> ({currentQ.word.pos})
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
                        <div key={idx} className="flex items-start gap-2 bg-slate-50/80 p-2 rounded-lg">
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
              <div className="grid grid-cols-1 gap-2.5 sm:gap-3" role="radiogroup" aria-label="Multiple choice options">
                {currentQ.options.map((option) => {
                  const isSelected = selectedOptionId === option.id;
                  const isStriked = !!strikethroughOptions[option.id];

                  let cardStyle =
'border-slate-200 bg-white text-slate-900 hover:border-brand-300 hover:bg-slate-50/70';
                  let letterStyle =
'bg-slate-100 text-slate-700 border-slate-200';

                  if (isAnswerSubmitted) {
                    if (option.isCorrect) {
                      cardStyle =
'border-emerald-500 bg-emerald-50/90 text-emerald-950 font-semibold ring-2 ring-emerald-400';
                      letterStyle ='bg-emerald-600 text-white border-emerald-600';
} else if (isSelected && !option.isCorrect) {
                      cardStyle =
'border-rose-400 bg-rose-50/90 text-rose-950 font-semibold ring-2 ring-rose-300';
                      letterStyle ='bg-rose-600 text-white border-rose-600';
} else {
                      cardStyle =
'border-slate-200 bg-slate-50/50 text-slate-400 opacity-60';
                      letterStyle =
'bg-slate-100 text-slate-400 border-slate-200';
}
} else if (isSelected) {
                    cardStyle =
'border-brand-700 bg-brand-50/90 text-brand-950 font-bold ring-2 ring-brand-700 shadow-xs';
                    letterStyle =
'bg-brand-700 text-white border-brand-700';
} else if (isStriked) {
                    cardStyle =
'border-slate-200 bg-slate-50/80 text-slate-400 opacity-50';
                    letterStyle =
'bg-slate-100 text-slate-400 border-slate-200 line-through';
}

                  return (
                    <div
                      key={option.id}
                      role="button"
                      tabIndex={0}
                      data-testid={`option-${option.id}`}
                      aria-label={`Option ${option.id}: ${option.text}`}
                      onKeyDown={(e) => {
                        if (e.key ==='Enter' || e.key ==='') {
                          e.preventDefault();
                          if (!isAnswerSubmitted) setSelectedOptionId(option.id);
}
}}
                      onClick={() => {
                        if (isAnswerSubmitted) return;
                        if (eliminateToolActive) {
                          setStrikethroughOptions((prev) => ({ ...prev, [option.id]: !prev[option.id]}));
} else {
                          setSelectedOptionId(option.id);
}
}}
                      className={`relative flex items-center justify-between p-3.5 sm:p-4 rounded-xl border-2 transition-all cursor-pointer select-none min-h-[52px] ${cardStyle}`}
                    >
                      <div className="flex items-center gap-3 pr-4 min-w-0">
                        <span
                          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center font-bold text-xs sm:text-sm border shrink-0 transition-colors ${letterStyle}`}
                        >
                          {option.id}
                        </span>
                        <span
                          className={`text-sm sm:text-base break-words leading-snug ${
                            isStriked && !isAnswerSubmitted ?'line-through text-slate-400' :''
}`}
                        >
                          {formatChoiceSentenceCase(option.text)}
                        </span>
                      </div>

                      {/* Right Indicator / Strikethrough affordance */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={(e) => toggleStrikethrough(option.id, e)}
                          disabled={isAnswerSubmitted}
                          className={`p-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                            isStriked
                              ?'bg-rose-100 text-rose-700'
                              :'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
}`}
                          title="Cross out option"
                        >
                          <EyeOff className="w-3.5 h-3.5" />
                        </button>

                        {isAnswerSubmitted && option.isCorrect && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        )}
                        {isAnswerSubmitted && isSelected && !option.isCorrect && (
                          <XCircle className="w-5 h-5 text-rose-600" />
                        )}
                      </div>
                    </div>
                  );
})}
              </div>

              {/* Action Bar (Before Submission) */}
              {!isAnswerSubmitted && (
                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={!selectedOptionId}
                    className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all shadow-sm flex items-center justify-center gap-2 ${
                      selectedOptionId
                        ?'bg-brand-700 hover:bg-brand-800 text-white cursor-pointer shadow-brand-700/20 active:scale-[0.99]'
                        :'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
}`}
                  >
                    <span>Submit Answer</span>
                  </button>
                  <p className="text-center text-2xs text-slate-400">
                    Keyboard: <strong>A, B, C, D</strong> to select · <strong>Enter</strong> to submit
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
                        ?'bg-emerald-50 border-emerald-200 text-emerald-950'
                        :'bg-rose-50 border-rose-200 text-rose-950'
}`}
                  >
                    {isChosenOptionCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1 text-xs">
                      <h4 className="font-bold text-sm">
                        {isChosenOptionCorrect ?'Correct! Excellent deduction.' :'Incorrect.'}
                      </h4>
                      <p>
                        {isChosenOptionCorrect
                          ?`"${currentQ.word.word}" fits both tone and logical requirements.`
                          :`Correct was (${currentQ.correctOptionId})"${
                              currentQ.options.find((o) => o.isCorrect)?.text
}".`}
                      </p>
                      <div className="pt-1">
                        {isChosenOptionCorrect ? (
                          progressForWord?.status ==='mastered' ? (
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

                  {/* Next Question CTA */}
                  <button
                    onClick={handleNextQuestion}
                    className="w-full py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm shadow-sm shadow-brand-700/20 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                  >
                    <span>{currentIndex + 1 < questions.length ?'Next Question' :'Complete & View Results'}</span>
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
                  ?'bg-brand-700 text-white shadow-md shadow-brand-700/20 cursor-pointer'
                  :'bg-slate-200 text-slate-400 cursor-not-allowed'
}`}
            >
              <span>Submit Answer</span>
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="w-full py-3 rounded-xl bg-brand-700 text-white font-bold text-sm shadow-md shadow-brand-700/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{currentIndex + 1 < questions.length ?'Next Question' :'View Results'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
}

  // 3. LAUNCHER / SETUP SCREEN
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-slate-200 space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Interactive SAT Simulator
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Configure Your Practice Session
          </h1>
          <p className="text-slate-700 text-sm mt-1">
            Choose your question format and syllabus tier. Practice questions dynamically cycle through authentic
            academic passages across sciences, history, literature, and social sciences.
          </p>
        </div>

        {/* 1. Mode Selection */}
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
            Select Testing Mode
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Quick 2-Minute Daily Quiz */}
            <div
              onClick={() => {
                setMode('quick-quiz');
                setTimedMode(true);
}}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                mode ==='quick-quiz'
                  ?'border-brand-700 bg-brand-50/80 shadow-xs'
                  :'border-slate-200 bg-white hover:border-slate-300'
}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">2-Minute Daily Quiz</span>
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                  Daily Habit · 5 Qs
                </span>
              </div>
              <p className="text-xs text-slate-700 mt-1">
                Fast 5-question sprint with 24s/Q countdown. Keeps your daily study streak alive.
              </p>
            </div>

            {/* Adaptive Smart Queue */}
            <div
              onClick={() => setMode('adaptive')}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                mode ==='adaptive'
                  ?'border-brand-700 bg-brand-50/80 shadow-xs'
                  :'border-slate-200 bg-white hover:border-slate-300'
}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">Adaptive Smart Queue</span>
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-brand-50 text-brand-800 border border-brand-200">
                  Recommended
                </span>
              </div>
              <p className="text-xs text-slate-700 mt-1">
                Leitner spaced repetition prioritizing due reviews and saved incorrect words.
              </p>
            </div>

            {/* Mixed SAT Exam Format */}
            <div
              onClick={() => setMode('mixed')}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                mode ==='mixed'
                  ?'border-brand-700 bg-brand-50/80 shadow-xs'
                  :'border-slate-200 bg-white hover:border-slate-300'
}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">Mixed SAT Format</span>
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                  50 / 50 Split
                </span>
              </div>
              <p className="text-xs text-slate-700 mt-1">
                Alternates between fill-in-the-blank and words-in-context, matching the Digital SAT Reading &amp; Writing format.
              </p>
            </div>

            {/* Sentence Completion */}
            <div
              onClick={() => setMode('completion')}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                mode ==='completion'
                  ?'border-brand-700 bg-brand-50/80 shadow-xs'
                  :'border-slate-200 bg-white hover:border-slate-300'
}`}
            >
              <span className="font-bold text-slate-900 text-sm">Sentence Completion (Fill-in)</span>
              <p className="text-xs text-slate-700 mt-1">
                Passage with a blank. Choose the most precise and logical word from 4 choices.
              </p>
            </div>

            {/* Words in Context */}
            <div
              onClick={() => setMode('context')}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                mode ==='context'
                  ?'border-brand-700 bg-brand-50/80 shadow-xs'
                  :'border-slate-200 bg-white hover:border-slate-300'
}`}
            >
              <span className="font-bold text-slate-900 text-sm">Words in Context</span>
              <p className="text-xs text-slate-700 mt-1">
                Underlined word in passage. Verify comprehension by choosing what it most nearly means.
              </p>
            </div>
          </div>
        </div>

        {/* 2. Frequency Tier Filter */}
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
            Target Frequency Tier
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id:'all', title:'All Tiers', desc:'386 Words'},
              { id:'high', title:'High Frequency', desc:'143 Words'},
              { id:'medium', title:'Medium Frequency', desc:'181 Words'},
              { id:'hard', title:'Hard / Rare', desc:'62 Words'},
            ].map((tier) => (
              <button
                key={tier.id}
                onClick={() => setTierFilter(tier.id as any)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  tierFilter === tier.id
                    ?'border-slate-900 bg-slate-900 text-white'
                    :'border-slate-200 bg-white hover:bg-slate-50 text-slate-800'
}`}
              >
                <span className="text-xs font-bold block">{tier.title}</span>
                <span
                  className={`text-2xs block ${
                    tierFilter === tier.id ?'text-slate-300' :'text-slate-600'
}`}
                >
                  {tier.desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 3. Session Length & Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
              Question Count
            </label>
            <div className="flex gap-2">
              {[5, 10, 20, 30].map((num) => (
                <button
                  key={num}
                  onClick={() => setQuestionCount(num)}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    questionCount === num
                      ?'border-brand-700 bg-brand-700 text-white'
                      :'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
}`}
                >
                  {num} Qs
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
              Timer Setting
            </label>
            <div className="flex gap-2">
              <button
                onClick={() => setTimedMode(false)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  !timedMode
                    ?'border-slate-900 bg-slate-900 text-white'
                    :'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
}`}
              >
                Untimed
              </button>
              <button
                onClick={() => setTimedMode(true)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors flex items-center justify-center gap-1 cursor-pointer ${
                  timedMode
                    ?'border-slate-900 bg-slate-900 text-white'
                    :'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
}`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>60s / Q</span>
              </button>
            </div>
          </div>
        </div>

        {/* Start Button */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-slate-500 text-center sm:text-left">
            Passages dynamically rotate from 1,150+ academic contexts.
          </span>

          <button
            onClick={handleStartSession}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm shadow-md shadow-brand-700/20 transition-all cursor-pointer active:scale-[0.99]"
          >
            <Play className="w-4 h-4" />
            <span>Begin SAT Practice</span>
          </button>
        </div>
      </div>
    </div>
  );
};
