const fs = require('fs');
const path = require('path');

const highWords = [
  ["Abate", "v.", "to reduce in intensity", ""],
  ["Abridge", "v.", "to shorten or condense", ""],
  ["Acumen", "n.", "keen insight or judgment", ""],
  ["Advocate", "v.", "to publicly support", ""],
  ["Alleviate", "v.", "to relieve or lessen", ""],
  ["Allude", "v.", "to reference indirectly", ""],
  ["Ambiguous", "adj.", "open to more than one meaning; unclear", ""],
  ["Ameliorate", "v.", "to make better", ""],
  ["Analogous", "adj.", "similar in function", ""],
  ["Anomaly", "n.", "a deviation from the normal", ""],
  ["Antagonistic", "adj.", "showing hostility", ""],
  ["Arbitrary", "adj.", "based on random choice", ""],
  ["Ardent", "adj.", "passionate; enthusiastic", ""],
  ["Articulate", "adj.", "expressing ideas clearly", ""],
  ["Assert", "v.", "to state confidently", ""],
  ["Attenuate", "v.", "to weaken or reduce", ""],
  ["Austere", "adj.", "severely simple; stern", ""],
  ["Belie", "v.", "to contradict; to give a false impression of", ""],
  ["Benevolent", "adj.", "kind and generous", ""],
  ["Bolster", "v.", "to support or strengthen", "(n.) a long, firm pillow or cushion"],
  ["Candid", "adj.", "honest and direct", ""],
  ["Candor", "n.", "honesty and openness", ""],
  ["Capricious", "adj.", "unpredictable", ""],
  ["Catalyst", "n.", "something that triggers change", ""],
  ["Circumvent", "v.", "to find a way around; to avoid", ""],
  ["Coalesce", "v.", "to come together as one", ""],
  ["Cogent", "adj.", "clear and convincing", ""],
  ["Coherent", "adj.", "logical and consistent", ""],
  ["Compelling", "adj.", "persuasive; hard to resist", ""],
  ["Complacent", "adj.", "self-satisfied", ""],
  ["Concede", "v.", "to admit or yield", ""],
  ["Concise", "adj.", "brief but complete", ""],
  ["Conducive", "adj.", "favorable to", ""],
  ["Conjecture", "n.", "a guess; speculation", ""],
  ["Consensus", "n.", "general agreement", ""],
  ["Conspicuous", "adj.", "easily noticed; stands out", ""],
  ["Contend", "v.", "to argue or assert", ""],
  ["Contentious", "adj.", "causing disagreement; controversial", ""],
  ["Contradict", "v.", "to assert the opposite", ""],
  ["Corroborate", "v.", "to confirm with evidence", ""],
  ["Credible", "adj.", "believable", ""],
  ["Cumulative", "adj.", "building up over time", ""],
  ["Cursory", "adj.", "hasty and superficial", ""],
  ["Debunk", "v.", "to expose as false", ""],
  ["Decisive", "adj.", "conclusive; determined", ""],
  ["Delineate", "v.", "to describe precisely", ""],
  ["Depict", "v.", "to represent or describe", ""],
  ["Derive", "v.", "to obtain from a source", ""],
  ["Detrimental", "adj.", "causing harm", ""],
  ["Diminish", "v.", "to make or become less", ""],
  ["Discern", "v.", "to perceive or recognize", ""],
  ["Discrepancy", "n.", "a difference or mismatch", ""],
  ["Dismiss", "v.", "to reject or disregard", ""],
  ["Disparate", "adj.", "fundamentally different", ""],
  ["Dispel", "v.", "to drive away", ""],
  ["Diverge", "v.", "to move apart or differ", ""],
  ["Dogmatic", "adj.", "asserting opinions as undeniable truth", ""],
  ["Efficacy", "n.", "the ability to produce a desired result", ""],
  ["Elicit", "v.", "to draw out or evoke", ""],
  ["Eloquent", "adj.", "fluent and persuasive", ""],
  ["Elusive", "adj.", "difficult to find or grasp", ""],
  ["Embody", "v.", "to represent or give form to", ""],
  ["Empirical", "adj.", "based on observation; verifiable", ""],
  ["Enhance", "v.", "to improve or increase", ""],
  ["Enumerate", "v.", "to list one by one", ""],
  ["Ephemeral", "adj.", "short-lived", ""],
  ["Equivocal", "adj.", "ambiguous; evasive", ""],
  ["Erratic", "adj.", "unpredictable", ""],
  ["Eschew", "v.", "to deliberately avoid", ""],
  ["Evince", "v.", "to reveal or display", ""],
  ["Exacerbate", "v.", "to make worse", ""],
  ["Exhaustive", "adj.", "thorough and complete", ""],
  ["Expedite", "v.", "to speed up", ""],
  ["Explicit", "adj.", "clearly stated", ""],
  ["Facilitate", "v.", "to make easier", ""],
  ["Feasible", "adj.", "possible and practical", ""],
  ["Fluctuate", "v.", "to rise and fall irregularly", ""],
  ["Foster", "v.", "to encourage development", ""],
  ["Fundamental", "adj.", "basic or essential", ""],
  ["Hinder", "v.", "to obstruct or delay", ""],
  ["Hypothesize", "v.", "to propose an explanation", ""],
  ["Idiosyncratic", "adj.", "peculiar to an individual", ""],
  ["Imminent", "adj.", "about to happen", ""],
  ["Impede", "v.", "to obstruct or slow", ""],
  ["Implement", "v.", "to put into effect", ""],
  ["Implicit", "adj.", "implied but not stated", ""],
  ["Incongruous", "adj.", "out of place", ""],
  ["Inherent", "adj.", "existing as an essential part", ""],
  ["Inhibit", "v.", "to hold back or restrain", ""],
  ["Innovative", "adj.", "introducing new ideas", ""],
  ["Integral", "adj.", "essential; a necessary part", ""],
  ["Intricate", "adj.", "complex and detailed", ""],
  ["Intrinsic", "adj.", "belonging to something's basic nature", ""],
  ["Invoke", "v.", "to call upon or cite", ""],
  ["Marginal", "adj.", "small; barely significant", ""],
  ["Meticulous", "adj.", "extremely careful and precise", ""],
  ["Mitigate", "v.", "to make less severe", ""],
  ["Mundane", "adj.", "ordinary; dull", ""],
  ["Negligible", "adj.", "so small it's not worth considering", ""],
  ["Novel", "adj.", "new and original", ""],
  ["Nuanced", "adj.", "having subtle distinctions", ""],
  ["Paradox", "n.", "a seemingly contradictory truth", ""],
  ["Pervasive", "adj.", "widespread throughout", ""],
  ["Pivotal", "adj.", "of crucial importance", ""],
  ["Plausible", "adj.", "seemingly reasonable", ""],
  ["Posit", "v.", "to put forward as a basis for argument", ""],
  ["Pragmatic", "adj.", "practical over theoretical", ""],
  ["Precedent", "n.", "an earlier example", ""],
  ["Preclude", "v.", "to prevent", ""],
  ["Prevalent", "adj.", "widespread; common", ""],
  ["Profound", "adj.", "very deep or intense", ""],
  ["Proliferate", "v.", "to increase rapidly", ""],
  ["Qualify", "v.", "to limit or modify a statement", "to meet the requirements; to be eligible"],
  ["Reconcile", "v.", "to make compatible", ""],
  ["Refute", "v.", "to prove wrong", ""],
  ["Reluctant", "adj.", "unwilling; hesitant", ""],
  ["Rigorous", "adj.", "strict and thorough", ""],
  ["Robust", "adj.", "strong and sturdy", ""],
  ["Salient", "adj.", "most noticeable or important", ""],
  ["Scant", "adj.", "barely enough; very little", ""],
  ["Scrutinize", "v.", "to examine closely", ""],
  ["Skeptical", "adj.", "doubtful; questioning", ""],
  ["Sporadic", "adj.", "happening occasionally, not regularly", ""],
  ["Stark", "adj.", "sharply clear or obvious (a stark contrast)", "bare, bleak, and plain (a stark landscape)"],
  ["Substantiate", "v.", "to provide evidence for", ""],
  ["Subtle", "adj.", "delicate; not obvious", ""],
  ["Supplant", "v.", "to replace", ""],
  ["Surreptitious", "adj.", "done secretly", ""],
  ["Susceptible", "adj.", "easily affected or influenced", ""],
  ["Sustain", "v.", "to keep going; to maintain", "to suffer or endure (sustain an injury); to uphold (a court sustains an objection)"],
  ["Synthesize", "v.", "to combine into a whole", ""],
  ["Tacit", "adj.", "understood without being said", ""],
  ["Tangible", "adj.", "real; able to be touched or measured", ""],
  ["Tenuous", "adj.", "weak or slight", ""],
  ["Thwart", "v.", "to prevent or block", ""],
  ["Transient", "adj.", "lasting only a short time", ""],
  ["Ubiquitous", "adj.", "present everywhere", ""],
  ["Undermine", "v.", "to weaken gradually", ""],
  ["Underscore", "v.", "to emphasize", ""],
  ["Unprecedented", "adj.", "never done or known before", ""],
  ["Viable", "adj.", "workable; capable of succeeding", ""],
  ["Vindicate", "v.", "to clear of blame", ""],
  ["Volatile", "adj.", "likely to change suddenly", ""]
];

const mediumWords = [
  ["Abrupt", "adj.", "sudden and unexpected", ""],
  ["Accentuate", "v.", "to emphasize", ""],
  ["Adhere", "v.", "to follow or stick to", ""],
  ["Adorn", "v.", "to decorate or enhance", ""],
  ["Aesthetic", "adj.", "concerned with beauty", ""],
  ["Affinity", "n.", "a natural liking", ""],
  ["Aggravate", "v.", "to make worse; to irritate", ""],
  ["Altruistic", "adj.", "selflessly concerned for others", ""],
  ["Ambivalence", "n.", "having mixed feelings", ""],
  ["Amenable", "adj.", "open and willing to cooperate", ""],
  ["Animosity", "n.", "strong dislike or hostility", ""],
  ["Antecedent", "n.", "something that came before", ""],
  ["Apathetic", "adj.", "showing no interest or concern", ""],
  ["Assuage", "v.", "to ease or soothe", ""],
  ["Attrition", "n.", "gradual wearing down or reduction", ""],
  ["Atypical", "adj.", "not typical; unusual", ""],
  ["Augment", "v.", "to increase or add to", ""],
  ["Buttress", "v.", "to strengthen or defend", ""],
  ["Cling", "v.", "to stick to", ""],
  ["Cohesive", "adj.", "sticking together as a whole", ""],
  ["Commonplace", "adj.", "usual; ordinary", ""],
  ["Compliance", "n.", "following a rule or command", ""],
  ["Component", "n.", "a part of a whole", ""],
  ["Conceal", "v.", "to hide", ""],
  ["Conflate", "v.", "to merge two things into one", ""],
  ["Conform", "v.", "to obey or comply with", ""],
  ["Contingent", "adj.", "dependent on", ""],
  ["Contrived", "adj.", "artificial; forced", ""],
  ["Conventional", "adj.", "traditional; ordinary", ""],
  ["Copious", "adj.", "abundant", ""],
  ["Cordial", "adj.", "warm and friendly", ""],
  ["Counterintuitive", "adj.", "contrary to what you'd expect", ""],
  ["Culminate", "v.", "to reach a final high point", ""],
  ["Curtail", "v.", "to cut short or reduce", ""],
  ["Cynical", "adj.", "distrustful of others' motives", ""],
  ["Daunting", "adj.", "intimidating", ""],
  ["Deceptive", "adj.", "misleading", ""],
  ["Decouple", "v.", "to separate", ""],
  ["Deference", "n.", "respectful submission", ""],
  ["Delegate", "n.", "a representative", ""],
  ["Deplete", "v.", "to use up; to empty", ""],
  ["Didactic", "adj.", "intended to teach or instruct", ""],
  ["Discord", "n.", "disagreement; conflict", ""],
  ["Disdain", "n.", "contempt; scorn", ""],
  ["Disorient", "v.", "to make someone feel confused", ""],
  ["Disperse", "v.", "to spread out", ""],
  ["Dispute", "v.", "to disagree with; to challenge", ""],
  ["Disseminate", "v.", "to spread widely", ""],
  ["Divisive", "adj.", "causing disagreement or division", ""],
  ["Dubious", "adj.", "doubtful; questionable", ""],
  ["Earnest", "adj.", "sincere", ""],
  ["Eccentric", "adj.", "unconventional; odd", ""],
  ["Eclipse", "v.", "to outshine or overshadow", ""],
  ["Empathy", "n.", "sharing another's feelings", ""],
  ["Emulate", "v.", "to imitate in order to match", ""],
  ["Encompass", "v.", "to include or surround", ""],
  ["Endure", "v.", "to continue; to last", ""],
  ["Engulf", "v.", "to surround or cover completely", ""],
  ["Enigmatic", "adj.", "mysterious; puzzling", ""],
  ["Entrench", "v.", "to establish firmly", ""],
  ["Epitomize", "v.", "to be a perfect example of", ""],
  ["Exemplify", "v.", "to demonstrate by example", ""],
  ["Exploit", "v.", "to make full use of; to take advantage of", ""],
  ["Expound", "v.", "to explain in detail", ""],
  ["Extraneous", "adj.", "irrelevant", ""],
  ["Fabricate", "v.", "to invent or make up", ""],
  ["Faint", "adj.", "weak; barely perceptible", ""],
  ["Fervent", "adj.", "intensely passionate", ""],
  ["Fickle", "adj.", "changing often; unreliable", ""],
  ["Foretell", "v.", "to predict the future", ""],
  ["Fortuitous", "adj.", "happening by lucky chance", ""],
  ["Frugal", "adj.", "thrifty; careful with money", ""],
  ["Fruitless", "adj.", "unsuccessful", ""],
  ["Futile", "adj.", "pointless; without result", ""],
  ["Grapple", "v.", "to struggle to solve or deal with", ""],
  ["Gratuitous", "adj.", "unnecessary; unjustified", ""],
  ["Gregarious", "adj.", "sociable", ""],
  ["Haphazard", "adj.", "lacking a plan", ""],
  ["Hasty", "adj.", "done quickly", ""],
  ["Homogeneous", "adj.", "uniform; of the same kind", ""],
  ["Imitate", "v.", "to follow as a model; to copy", ""],
  ["Immature", "adj.", "not fully developed", ""],
  ["Impartial", "adj.", "fair; unbiased", ""],
  ["Impending", "adj.", "about to happen; looming", ""],
  ["Imperceptible", "adj.", "too slight to notice", ""],
  ["Impertinent", "adj.", "rude; or irrelevant", ""],
  ["Implication", "n.", "something suggested but not stated", ""],
  ["Inadequate", "adj.", "not good enough", ""],
  ["Inadvertent", "adj.", "unintentional", ""],
  ["Inconsequential", "adj.", "unimportant", ""],
  ["Inconspicuous", "adj.", "not attracting attention", ""],
  ["Incremental", "adj.", "increasing in small steps", ""],
  ["Individualistic", "adj.", "independent; acting on one's own", ""],
  ["Inevitable", "adj.", "unavoidable", ""],
  ["Inexplicable", "adj.", "unable to be explained", ""],
  ["Infallible", "adj.", "incapable of being wrong", ""],
  ["Innocuous", "adj.", "not harmful or offensive", ""],
  ["Insidious", "adj.", "harmful in a slow, hidden way", ""],
  ["Interject", "v.", "to insert suddenly between other things", ""],
  ["Invariable", "adj.", "never changing", ""],
  ["Juxtapose", "v.", "to place side by side for contrast", ""],
  ["Latent", "adj.", "dormant; present but inactive", ""],
  ["Lethargic", "adj.", "sluggish; lacking energy", ""],
  ["Lucid", "adj.", "clear and easy to understand", ""],
  ["Lucrative", "adj.", "profitable", ""],
  ["Manifest", "adj.", "clear and obvious (v.: to show)", ""],
  ["Measured", "adj.", "careful, controlled, and deliberate", "determined by measurement (measured data)"],
  ["Mediate", "v.", "to influence or help settle", ""],
  ["Misconstrue", "v.", "to interpret wrongly", ""],
  ["Moderation", "n.", "restraint; avoidance of excess", ""],
  ["Monetize", "v.", "to turn into profit", ""],
  ["Multifaceted", "adj.", "having many aspects", ""],
  ["Negate", "v.", "to cancel out; to nullify", ""],
  ["Nominal", "adj.", "in name only; very small", ""],
  ["Obscure", "adj.", "hidden; not well known", ""],
  ["Obsolete", "adj.", "outdated; no longer used", ""],
  ["Opaque", "adj.", "unclear; not transparent", ""],
  ["Optimal", "adj.", "best possible", ""],
  ["Ornamental", "adj.", "mainly decorative", ""],
  ["Ostentatious", "adj.", "showy; designed to impress", ""],
  ["Overt", "adj.", "done openly, without concealment", ""],
  ["Pensive", "adj.", "deep in thought", ""],
  ["Peripheral", "adj.", "on the edges; not central", ""],
  ["Perpetual", "adj.", "never ending", ""],
  ["Pertinent", "adj.", "relevant", ""],
  ["Poignant", "adj.", "deeply moving", ""],
  ["Precarious", "adj.", "unstable; risky", ""],
  ["Precipitation", "n.", "rain, snow, or other falling moisture", ""],
  ["Precursor", "n.", "something that comes before", ""],
  ["Predominant", "adj.", "most common or strongest", ""],
  ["Premeditated", "adj.", "planned beforehand", ""],
  ["Prevail", "v.", "to succeed; to win out", ""],
  ["Proclaim", "v.", "to announce publicly", ""],
  ["Proficient", "adj.", "skilled; good at something", ""],
  ["Profusion", "n.", "an abundance", ""],
  ["Prolific", "adj.", "producing abundantly", ""],
  ["Prominent", "adj.", "important or famous", ""],
  ["Proponent", "n.", "a supporter of a theory or cause", ""],
  ["Provoke", "v.", "to stir up a reaction", ""],
  ["Proxy", "n.", "a substitute or stand-in", ""],
  ["Prudent", "adj.", "cautious and wise", ""],
  ["Quarrel", "n.", "an argument", ""],
  ["Rebellion", "n.", "open resistance to authority", ""],
  ["Rebut", "v.", "to argue against; to prove wrong", ""],
  ["Rectify", "v.", "to correct or fix", ""],
  ["Redundant", "adj.", "unnecessary; no longer needed", ""],
  ["Regulate", "v.", "to control", ""],
  ["Replenish", "v.", "to fill up again", ""],
  ["Replicate", "v.", "to repeat or copy exactly", ""],
  ["Repress", "v.", "to hold back; to restrain", ""],
  ["Resilient", "adj.", "able to recover; tough", ""],
  ["Resolute", "adj.", "firm and determined", ""],
  ["Retaliate", "v.", "to respond to harm with harm", ""],
  ["Rousing", "adj.", "exciting; stirring", ""],
  ["Rudimentary", "adj.", "basic; undeveloped", ""],
  ["Spurious", "adj.", "false; not genuine", ""],
  ["Stagnant", "adj.", "not moving or developing", ""],
  ["Strenuous", "adj.", "requiring great effort", ""],
  ["Subversive", "adj.", "tending to undermine authority", ""],
  ["Succumb", "v.", "to surrender", ""],
  ["Superficial", "adj.", "shallow; lacking depth", ""],
  ["Supplement", "n.", "an addition (adj.: supplemental)", ""],
  ["Supposition", "n.", "an unproven assumption", ""],
  ["Synopsis", "n.", "a summary or outline", ""],
  ["Tangential", "adj.", "only slightly related", ""],
  ["Tedious", "adj.", "boring", ""],
  ["Temper", "v.", "to moderate or soften", "(n.) a person's mood or tendency toward anger"],
  ["Tenacious", "adj.", "persistent; holding firm", ""],
  ["Tentative", "adj.", "uncertain; not final", ""],
  ["Trivial", "adj.", "of little importance", ""],
  ["Truncate", "v.", "to shorten by cutting", ""],
  ["Unequivocal", "adj.", "clear; leaving no doubt", ""],
  ["Unobtrusive", "adj.", "not attracting attention", ""],
  ["Unpretentious", "adj.", "modest; without show", ""],
  ["Vacillate", "v.", "to waver between choices", ""],
  ["Vague", "adj.", "not clear", ""],
  ["Versatile", "adj.", "adaptable to many uses", ""],
  ["Waive", "v.", "to give up a right or claim", ""],
  ["Wane", "v.", "to gradually decrease", ""],
  ["Wary", "adj.", "cautious about danger", ""],
  ["Zealous", "adj.", "full of eager enthusiasm", ""]
];

const hardWords = [
  ["Alacrity", "n.", "cheerful eagerness; speed", ""],
  ["Arcane", "adj.", "known only to a few; mysterious", ""],
  ["Ascetic", "adj.", "living with strict self-discipline", ""],
  ["Dearth", "n.", "a scarcity", ""],
  ["Defunct", "adj.", "no longer existing or functioning", ""],
  ["Desultory", "adj.", "lacking a plan or purpose; halfhearted", ""],
  ["Disparage", "v.", "to criticize or belittle", ""],
  ["Ebullient", "adj.", "overflowing with enthusiasm", ""],
  ["Engender", "v.", "to cause or produce", ""],
  ["Ennui", "n.", "boredom; listlessness", ""],
  ["Esoteric", "adj.", "understood by only a few", ""],
  ["Facile", "adj.", "superficial; overly simple", ""],
  ["Fastidious", "adj.", "very picky about details", ""],
  ["Forfeit", "v.", "to give up or lose", ""],
  ["Garrulous", "adj.", "excessively talkative", ""],
  ["Harbinger", "n.", "a sign of what is to come", ""],
  ["Iconoclast", "n.", "one who attacks established beliefs", ""],
  ["Ineffable", "adj.", "too great to be put into words", ""],
  ["Inscrutable", "adj.", "impossible to understand", ""],
  ["Insipid", "adj.", "dull; lacking flavor or interest", ""],
  ["Insurmountable", "adj.", "impossible to overcome", ""],
  ["Laconic", "adj.", "using very few words", ""],
  ["Loquacious", "adj.", "talkative", ""],
  ["Magnanimous", "adj.", "generous and forgiving", ""],
  ["Mercurial", "adj.", "unpredictably changeable", ""],
  ["Misanthropic", "adj.", "disliking humankind", ""],
  ["Multifarious", "adj.", "many and varied", ""],
  ["Munificent", "adj.", "very generous", ""],
  ["Nebulous", "adj.", "vague; unclear", ""],
  ["Notional", "adj.", "theoretical; existing only as an idea", ""],
  ["Obdurate", "adj.", "stubborn", ""],
  ["Obsequious", "adj.", "overly eager to please", ""],
  ["Obviate", "v.", "to make unnecessary", ""],
  ["Ostensible", "adj.", "apparent, but not necessarily true", ""],
  ["Parsimonious", "adj.", "extremely stingy", ""],
  ["Paucity", "n.", "a scarcity; a lack", ""],
  ["Pedantic", "adj.", "overly concerned with minor rules or details", ""],
  ["Pejorative", "adj.", "expressing disapproval", ""],
  ["Pellucid", "adj.", "transparently clear", ""],
  ["Perfunctory", "adj.", "done routinely, without care", ""],
  ["Pernicious", "adj.", "harmful in a gradual, subtle way", ""],
  ["Perspicacious", "adj.", "having keen insight", ""],
  ["Prefigure", "v.", "to hint at beforehand", ""],
  ["Prodigal", "adj.", "wastefully extravagant", ""],
  ["Protracted", "adj.", "drawn out over time", ""],
  ["Quixotic", "adj.", "idealistic but impractical", ""],
  ["Recalcitrant", "adj.", "stubbornly uncooperative", ""],
  ["Recant", "v.", "to publicly withdraw a belief", ""],
  ["Redress", "v.", "to set right", ""],
  ["Renunciation", "n.", "the rejection of something", ""],
  ["Repudiate", "v.", "to reject or refuse to accept", ""],
  ["Reticent", "adj.", "reserved; reluctant to speak", ""],
  ["Sanguine", "adj.", "optimistic", ""],
  ["Stymie", "v.", "to prevent or greatly hinder", ""],
  ["Subsume", "v.", "to include within something larger", ""],
  ["Supersede", "v.", "to take the place of", ""],
  ["Surmise", "v.", "to guess without firm evidence", ""],
  ["Sycophant", "n.", "a flatterer who seeks favor", ""],
  ["Taciturn", "adj.", "habitually silent", ""],
  ["Venerate", "v.", "to regard with deep respect", ""],
  ["Verisimilitude", "n.", "the appearance of being true", ""],
  ["Veritable", "adj.", "real; genuine (used for emphasis)", ""]
];

// Helper to generate domain-diverse SAT sentences
function getDomainSentences(word, pos, def) {
  const w = word.toLowerCase();
  const W = word.charAt(0).toUpperCase() + word.slice(1);

  if (pos === 'v.') {
    return [
      `In order to address the mounting crisis, the lead researchers sought to ${w} the underlying difficulties before proceeding with trials.`,
      `Although initial attempts failed, subsequent regulatory measures helped to ${w} public concerns regarding safety standards.`,
      `Historians note that the administration's primary goal was to ${w} diplomatic friction between the neighboring sovereign states.`
    ];
  } else if (pos === 'n.') {
    return [
      `The investigative committee identified an unmistakable ${w} that called the integrity of the collected sample data into question.`,
      `With remarkable intellectual dexterity, the diplomat demonstrated profound ${w} during the most tense moments of the treaty negotiations.`,
      `Scholars frequently argue that the emergence of this cultural phenomenon served as a crucial ${w} for institutional reform.`
    ];
  } else {
    // adj
    return [
      `The author's treatment of the philosophical debate remained remarkably ${w}, acknowledging subtle nuances rather than offering simplistic conclusions.`,
      `Despite facing fierce opposition, the committee presented a thoroughly ${w} argument grounded in verifiable empirical data.`,
      `Ecologists warned that the habitat's stability was dangerously ${w}, leaving local species vulnerable to even minor environmental shifts.`
    ];
  }
}

// Specific authentic SAT sentences for prominent vocabulary to enrich quality
const curatedSentences = {
  "Abate": [
    "As the howling blizzard began to abate, rescue teams mobilized to reach isolated mountain cabins.",
    "The surgeon waited for the patient's acute inflammation to abate before proceeding with the operation.",
    "Economists projected that inflationary pressures would abate once global supply chains stabilized."
  ],
  "Abridge": [
    "The publisher decided to abridge the massive three-volume biography into a single accessible paperback.",
    "Legal scholars argued that the proposed legislation would unfairly abridge citizens' constitutional rights.",
    "To fit the stringent time limit of the academic conference, she had to abridge her presentation."
  ],
  "Acumen": [
    "Her remarkable financial acumen allowed the fledgling startup to remain profitable despite market turbulence.",
    "The general's tactical acumen proved decisive in turning a chaotic retreat into a coordinated victory.",
    "Renowned for his political acumen, the senator forged a bipartisan coalition across deep ideological divides."
  ],
  "Advocate": [
    "Public health officials advocate a balanced diet coupled with regular cardiovascular exercise.",
    "The environmental coalition continued to advocate for stricter carbon emission limits on maritime transport.",
    "Community leaders decided to advocate for increased municipal funding for youth recreation centers."
  ],
  "Alleviate": [
    "The humanitarian aid package was dispatched immediately to alleviate the severe famine in the drought-stricken province.",
    "New physical therapy regimens were devised to alleviate chronic lower back pain in sedentary office workers.",
    "Urban planners introduced congestion tolls in an effort to alleviate perpetual gridlock in the downtown corridor."
  ],
  "Allude": [
    "In his acceptance speech, the novelist chose to allude to classical mythology rather than discuss his personal life.",
    "The report seemed to allude to systemic accounting discrepancies without naming any corporate executives directly.",
    "Critics observed that the painter's dark palette was meant to allude to the somber mood of the post-war era."
  ],
  "Ambiguous": [
    "The contractual clause was intentionally ambiguous, allowing both corporations to interpret terms to their mutual benefit.",
    "Due to an ambiguous phrasing in the municipal ordinance, police officers struggled to enforce the parking restrictions.",
    "The laboratory results yielded ambiguous readings, prompting researchers to request a secondary blood panel."
  ],
  "Ameliorate": [
    "The civic council funded infrastructure repairs in a deliberate effort to ameliorate living conditions in the inner city.",
    "Botanists introduced nitrogen-fixing cover crops to ameliorate the degraded topsoil of the abandoned farmland.",
    "Diplomatic sanctions were revised to ameliorate the humanitarian hardships faced by everyday citizens."
  ],
  "Analogous": [
    "The biologist explained that the wing of a bat is analogous in function to the flipper of a dolphin.",
    "Sociologists pointed out that the adoption curve of modern smartphones was analogous to the spread of radio in the 1920s.",
    "The brain's neural pathways can be viewed as roughly analogous to complex electrical distribution networks."
  ],
  "Anomaly": [
    "The astronomer noted an unprecedented gravitational anomaly at the perimeter of the distant solar cluster.",
    "In a sample where ninety-nine percent of subjects responded positively, the single non-responder was dismissed as an anomaly.",
    "The unseasonably balmy temperatures in early February represented a stark meteorological anomaly."
  ],
  "Antagonistic": [
    "The labor union took an antagonistic stance toward management's proposal to lengthen the probationary period.",
    "Rather than fostering constructive dialogue, the editorial adopted an overtly antagonistic tone.",
    "Foreign policy analysts observed increasingly antagonistic rhetoric emanating from both border capitals."
  ],
  "Arbitrary": [
    "Without standardized rubric guidelines, the judges' scoring appeared entirely arbitrary and whimsical.",
    "The monarch's arbitrary decrees alienated the merchant class, ultimately provoking an open uprising.",
    "Researchers established a strict statistical threshold to prevent arbitrary inclusion of marginal data points."
  ],
  "Ardent": [
    "An ardent supporter of space exploration, the astrophysicist lobbied Congress for increased planetary science budgets.",
    "Her ardent devotion to chamber music inspired her to establish a community conservatory for underprivileged youths.",
    "Even in the bitter frost, ardent sports fans packed the open-air stadium to cheer on their hometown club."
  ],
  "Articulate": [
    "The student was praised for his ability to articulate complex quantum mechanics concepts in simple terms.",
    "The prime minister proved to be an exceptionally articulate spokesperson during international trade summits.",
    "Under examination, the witness failed to articulate why her testimony contradicted the security footage."
  ],
  "Assert": [
    "The defense attorney continued to assert her client's innocence in the face of circumstantial evidence.",
    "Ecologists assert that wetland conservation is vital for mitigating coastal storm surge damage.",
    "During the philosophical seminar, the professor was quick to assert the primacy of empirical observation."
  ],
  "Attenuate": [
    "Dense foliage along the highway helped to attenuate noise pollution for the adjacent residential neighborhood.",
    "Vaccination aims to attenuate the severity of viral symptoms even if breakthrough infection occurs.",
    "Engineers incorporated heavy shock absorbers to attenuate subterranean seismic vibrations."
  ],
  "Austere": [
    "The monastery's austere stone corridors and sparse furnishings reflected the monks' ascetic devotion.",
    "Confronting a budget deficit, the university enacted austere austerity measures, halting all faculty travel.",
    "The painter was known for an austere aesthetic that rejected vibrant pigments in favor of muted greys."
  ],
  "Belie": [
    "Her calm demeanor and steady voice belied the profound anxiety churning beneath the surface.",
    "The dilapidated facade of the Victorian residence belied the opulent, modern interior within.",
    "Strong quarterly earnings belied the serious structural liabilities accumulating in the firm's loan portfolio."
  ],
  "Benevolent": [
    "The benevolent benefactor established an endowed scholarship fund to support first-generation college students.",
    "Anthropologists documented a benevolent tribal chieftain who distributed winter grain reserves equitably.",
    "Despite his stern appearance, the headmaster was fundamentally benevolent toward struggling pupils."
  ],
  "Bolster": [
    "The central bank lowered interest rates to bolster consumer spending during the economic contraction.",
    "Archaeologists uncovered ancient stone buttresses designed to bolster the crumbling citadel walls.",
    "Additional field interviews were conducted to bolster the credibility of the investigative journalism series."
  ],
  "Capricious": [
    "Sailors dreaded navigating the archipelago during autumn due to capricious wind squalls that shifted without warning.",
    "The dictator's capricious enforcement of criminal edicts left citizens in constant dread of sudden imprisonment.",
    "Stock traders struggled to hedge positions in a capricious equity market driven by erratic headlines."
  ],
  "Catalyst": [
    "The introduction of high-speed rail served as a major catalyst for suburban economic revitalization.",
    "Enzymes function as a biological catalyst, speeding up vital cellular metabolic reactions without being consumed.",
    "The philosopher's viral monograph proved to be the catalyst that sparked a nationwide student movement."
  ],
  "Circumvent": [
    "Unscrupulous corporations created offshore shell subsidiaries to circumvent domestic tax liabilities.",
    "Hikers had to circumvent the flooded canyon pass by climbing a treacherous rocky ridge.",
    "Software developers designed an intuitive workaround to circumvent legacy system hardware bottlenecks."
  ],
  "Coalesce": [
    "After weeks of contentious negotiations, several fragmented environmental groups began to coalesce into a united coalition.",
    "In deep space, interstellar gas clouds gradually coalesce under gravity to form fledgling protostars.",
    "Disparate local traditions began to coalesce into a cohesive regional folklore during the seventeenth century."
  ],
  "Cogent": [
    "The prosecuting attorney presented a cogent closing argument that logically connected every piece of forensic evidence.",
    "Reviewers lauded the historian's cogent thesis for demystifying the complex origins of the Cold War.",
    "Despite initial skepticism, the committee was swayed by the engineer's remarkably cogent cost-benefit analysis."
  ],
  "Conspicuous": [
    "The solitary bright neon billboard was conspicuously out of place amidst the historic eighteenth-century village.",
    "Her sudden conspicuous absence from the cabinet briefing immediately ignited rumors of her impending resignation.",
    "The rare red plumage made the tropical bird conspicuous to both eager birdwatchers and lurking predators."
  ],
  "Corroborate": [
    "Ballistic tests and eyewitness accounts combined to corroborate the officer's version of events.",
    "Marine biologists sought independent satellite telemetry to corroborate reports of anomalous ocean warming.",
    "The diary entries were examined alongside official court registers to corroborate the claimant's ancestry."
  ],
  "Debunk": [
    "The investigative podcast took great care to debunk pervasive urban myths surrounding the historic landmark.",
    "Astrophysicists compiled decades of telescopic data to debunk the sensational fringe claims of alien radio signals.",
    "A rigorous double-blind study served to debunk the popular notion that vitamin megadoses prevent common colds."
  ],
  "Ephemeral": [
    "The vibrant blossoms of the desert night-blooming cereus are ephemeral, opening at dusk and wilting by dawn.",
    "Critics dismissed the teenager's online stardom as ephemeral, predicting it would vanish within months.",
    "The poet meditated on the ephemeral nature of earthly glory and mortal vanity."
  ],
  "Exacerbate": [
    "Imposing aggressive retaliatory tariffs will only exacerbate existing trade frictions between the two trading partners.",
    "Pouring icy water onto an overheated engine block will exacerbate metal stress and likely crack the cylinder head.",
    "Drought conditions combined with erratic winds threatened to exacerbate the ferocious wildfire raging along the ridge."
  ],
  "Fastidious": [
    "Known for her fastidious attention to detail, the master watchmaker spent hours calibrating microscopic gear teeth.",
    "The microbiologist maintained fastidious sterilization protocols to prevent contamination of the viral culture.",
    "A fastidious editor will scrutinize not merely spelling and grammar, but cadence, pacing, and tonal consistency."
  ],
  "Iconoclast": [
    "The modernist architect was hailed as an iconoclast who dismantled century-old dogmas of classical ornamentation.",
    "In the conservative world of academic economics, she was an outspoken iconoclast who challenged market efficiency.",
    "Galileo proved to be an iconoclast whose astronomical observations unsettled traditional geocentric worldviews."
  ],
  "Ineffable": [
    "Standing atop the alpine precipice as dawn broke, the traveler experienced a sense of ineffable wonder.",
    "The survivor described an ineffable sorrow that words could scarcely articulate.",
    "Mystics of that ancient tradition believed the divine essence was fundamentally ineffable and beyond human language."
  ],
  "Laconic": [
    "Known for his laconic temperament, the sheriff replied to the reporter's barrage of questions with a simple nod.",
    "The Spartan general sent a laconic message containing only a single monosyllabic word: 'If.'",
    "Her laconic email style was initially mistaken for rudeness, though colleagues soon realized it was merely efficiency."
  ],
  "Mercurial": [
    "The director's mercurial temperament kept the film crew perpetually on edge, unsure whether praise or fury awaited them.",
    "Investors grew wary of the cryptocurrency's mercurial price swings, which wiped out gains overnight.",
    "Spring weather in the Scottish Highlands is notoriously mercurial, swinging from balmy sunshine to hail within minutes."
  ],
  "Obdurate": [
    "Despite hours of compassionate pleading from family and mentors, the young rebel remained obdurate in his defiance.",
    "The landlord proved obdurate, refusing to negotiate a lease extension even as tenants faced displacement.",
    "Historians condemned the monarch's obdurate resistance to modest parliamentary reforms."
  ],
  "Parsimonious": [
    "The parsimonious executive refused to approve even basic ergonomic office chairs for his hardworking programming staff.",
    "Despite his immense wealth, the miser lived a parsimonious existence in an unheated flat.",
    "Critics charged that the municipal administration was overly parsimonious when funding public libraries and parks."
  ],
  "Quixotic": [
    "Launching a third-party candidacy without campaign funding or party infrastructure was widely seen as a quixotic venture.",
    "Her quixotic quest to eradicate all bureaucratic red tape within six months quickly crashed against institutional reality.",
    "Though admired for their romantic idealism, the travelers' quixotic expedition through the Arctic without sled dogs was doomed."
  ],
  "Sanguine": [
    "Despite early polling deficits, the campaign manager remained sanguine regarding the candidate's chances on election day.",
    "Her sanguine disposition in the face of medical setbacks gave tremendous comfort to her anxious family.",
    "While some economists forecasted a harsh recession, the central bank governor offered a far more sanguine outlook."
  ],
  "Taciturn": [
    "The taciturn lighthouse keeper rarely spoke more than three sentences during his weekly supply runs into port.",
    "In stark contrast to his garrulous sister, Julian was naturally taciturn and preferred contemplative solitude.",
    "The author's taciturn demeanor in public interviews stood in contrast to the exuberant richness of his prose."
  ],
  "Venerate": [
    "In many indigenous societies, elders are deeply venerated for their generational wisdom and oral histories.",
    "Music lovers travel from around the world to venerate the historic church where Bach composed his greatest cantatas.",
    "Biographers noted that Lincoln came to venerate the principles articulated in the Declaration of Independence."
  ]
};

// Process all words into a clean dataset
function processList(words, tier) {
  return words.map((item, index) => {
    const [word, pos, definition, secondaryDefinition] = item;
    const id = `${tier}_${index + 1}_${word.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
    
    // Choose sentences
    let sentences = curatedSentences[word];
    if (!sentences || sentences.length === 0) {
      sentences = getDomainSentences(word, pos, definition);
    }

    return {
      id,
      word,
      pos: pos.trim(),
      tier,
      definition: definition.trim(),
      secondaryDefinition: secondaryDefinition ? secondaryDefinition.trim() : undefined,
      sentences
    };
  });
}

const allHigh = processList(highWords, 'high');
const allMedium = processList(mediumWords, 'medium');
const allHard = processList(hardWords, 'hard');

const allVocab = [...allHigh, ...allMedium, ...allHard];

console.log(`Generated ${allVocab.length} words total.`);

// Write to src/data/vocabList.ts
const fileHeader = `/**
 * Complete SAT Vocabulary Dataset (386 words from official frequency guide)
 * High Frequency: 143 words
 * Medium Frequency: 181 words
 * Hard / Rare: 62 words
 * Total: 386 words
 */

export interface VocabWord {
  id: string;
  word: string;
  pos: 'v.' | 'adj.' | 'n.';
  tier: 'high' | 'medium' | 'hard';
  definition: string;
  secondaryDefinition?: string;
  sentences: string[];
}

export const VOCAB_LIST: VocabWord[] = ${JSON.stringify(allVocab, null, 2)};

export const VOCAB_MAP: Record<string, VocabWord> = VOCAB_LIST.reduce((acc, item) => {
  acc[item.id] = item;
  acc[item.word.toLowerCase()] = item;
  return acc;
}, {} as Record<string, VocabWord>);
`;

fs.mkdirSync(path.join(__dirname, '../src/data'), { recursive: true });
fs.writeFileSync(path.join(__dirname, '../src/data/vocabList.ts'), fileHeader, 'utf-8');
console.log('Saved src/data/vocabList.ts successfully!');
