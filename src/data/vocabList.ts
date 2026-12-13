/**
 * Complete SAT Vocabulary Dataset (386 curated SAT vocabulary words)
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

export const VOCAB_LIST: VocabWord[] = [
  {
    "id": "high_1_abate",
    "word": "Abate",
    "pos": "v.",
    "tier": "high",
    "definition": "to reduce in intensity",
    "sentences": [
      "As the howling blizzard began to abate, rescue teams mobilized to reach isolated mountain cabins.",
      "The surgeon waited for the patient's acute inflammation to abate before proceeding with the operation.",
      "Economists projected that inflationary pressures would abate once global supply chains stabilized."
    ]
  },
  {
    "id": "high_2_abridge",
    "word": "Abridge",
    "pos": "v.",
    "tier": "high",
    "definition": "to shorten or condense",
    "sentences": [
      "The publisher decided to abridge the massive three-volume biography into a single accessible paperback.",
      "Legal scholars argued that the proposed legislation would unfairly abridge citizens' constitutional rights.",
      "To fit the stringent time limit of the academic conference, she had to abridge her presentation."
    ]
  },
  {
    "id": "high_3_acumen",
    "word": "Acumen",
    "pos": "n.",
    "tier": "high",
    "definition": "keen insight or judgment",
    "sentences": [
      "Her remarkable financial acumen allowed the fledgling startup to remain profitable despite market turbulence.",
      "The general's tactical acumen proved decisive in turning a chaotic retreat into a coordinated victory.",
      "Renowned for his political acumen, the senator forged a bipartisan coalition across deep ideological divides."
    ]
  },
  {
    "id": "high_4_advocate",
    "word": "Advocate",
    "pos": "v.",
    "tier": "high",
    "definition": "to publicly support",
    "sentences": [
      "Public health officials advocate a balanced diet coupled with regular cardiovascular exercise.",
      "The environmental coalition continued to advocate for stricter carbon emission limits on maritime transport.",
      "Community leaders decided to advocate for increased municipal funding for youth recreation centers."
    ]
  },
  {
    "id": "high_5_alleviate",
    "word": "Alleviate",
    "pos": "v.",
    "tier": "high",
    "definition": "to relieve or lessen",
    "sentences": [
      "The humanitarian aid package was dispatched immediately to alleviate the severe famine in the drought-stricken province.",
      "New physical therapy regimens were devised to alleviate chronic lower back pain in sedentary office workers.",
      "Urban planners introduced congestion tolls in an effort to alleviate perpetual gridlock in the downtown corridor."
    ]
  },
  {
    "id": "high_6_allude",
    "word": "Allude",
    "pos": "v.",
    "tier": "high",
    "definition": "to reference indirectly",
    "sentences": [
      "In his acceptance speech, the novelist chose to allude to classical mythology rather than discuss his personal life.",
      "The report seemed to allude to systemic accounting discrepancies without naming any corporate executives directly.",
      "Critics observed that the painter's dark palette was meant to allude to the somber mood of the post-war era."
    ]
  },
  {
    "id": "high_7_ambiguous",
    "word": "Ambiguous",
    "pos": "adj.",
    "tier": "high",
    "definition": "open to more than one meaning; unclear",
    "sentences": [
      "The contractual clause was intentionally ambiguous, allowing both corporations to interpret terms to their mutual benefit.",
      "Due to ambiguous phrasing in the municipal ordinance, police officers struggled to enforce the parking restrictions.",
      "The laboratory results yielded ambiguous readings, prompting researchers to request a secondary blood panel."
    ]
  },
  {
    "id": "high_8_ameliorate",
    "word": "Ameliorate",
    "pos": "v.",
    "tier": "high",
    "definition": "to make better",
    "sentences": [
      "The civic council funded infrastructure repairs in a deliberate effort to ameliorate living conditions in the inner city.",
      "Botanists introduced nitrogen-fixing cover crops to ameliorate the degraded topsoil of the abandoned farmland.",
      "Diplomatic sanctions were revised to ameliorate the humanitarian hardships faced by everyday citizens."
    ]
  },
  {
    "id": "high_9_analogous",
    "word": "Analogous",
    "pos": "adj.",
    "tier": "high",
    "definition": "similar in function",
    "sentences": [
      "The biologist explained that the wing of a bat is analogous in function to the flipper of a dolphin.",
      "Sociologists pointed out that the adoption curve of modern smartphones was analogous to the spread of radio in the 1920s.",
      "The brain's neural pathways can be viewed as roughly analogous to complex electrical distribution networks."
    ]
  },
  {
    "id": "high_10_anomaly",
    "word": "Anomaly",
    "pos": "n.",
    "tier": "high",
    "definition": "a deviation from the normal",
    "sentences": [
      "The astronomer noted an unprecedented gravitational anomaly at the perimeter of the distant solar cluster.",
      "In a sample where ninety-nine percent of subjects responded positively, the single non-responder was dismissed as an anomaly.",
      "The unseasonably balmy temperatures in early February represented a stark meteorological anomaly."
    ]
  },
  {
    "id": "high_11_antagonistic",
    "word": "Antagonistic",
    "pos": "adj.",
    "tier": "high",
    "definition": "showing hostility",
    "sentences": [
      "The labor union took an antagonistic stance toward management's proposal to lengthen the probationary period.",
      "Rather than fostering constructive dialogue, the editorial adopted an overtly antagonistic tone.",
      "Foreign policy analysts observed increasingly antagonistic rhetoric emanating from both border capitals."
    ]
  },
  {
    "id": "high_12_arbitrary",
    "word": "Arbitrary",
    "pos": "adj.",
    "tier": "high",
    "definition": "based on random choice",
    "sentences": [
      "Without standardized rubric guidelines, the judges' scoring appeared entirely arbitrary and whimsical.",
      "The monarch's arbitrary decrees alienated the merchant class, ultimately provoking an open uprising.",
      "Researchers established a strict statistical threshold to prevent arbitrary inclusion of marginal data points."
    ]
  },
  {
    "id": "high_13_ardent",
    "word": "Ardent",
    "pos": "adj.",
    "tier": "high",
    "definition": "passionate; enthusiastic",
    "sentences": [
      "An ardent supporter of space exploration, the astrophysicist lobbied Congress for increased planetary science budgets.",
      "Her ardent devotion to chamber music inspired her to establish a community conservatory for underprivileged youths.",
      "Even in the bitter frost, ardent sports fans packed the open-air stadium to cheer on their hometown club."
    ]
  },
  {
    "id": "high_14_articulate",
    "word": "Articulate",
    "pos": "adj.",
    "tier": "high",
    "definition": "expressing ideas clearly",
    "sentences": [
      "The student was praised for his ability to articulate complex quantum mechanics concepts in simple terms.",
      "The prime minister proved to be an exceptionally articulate spokesperson during international trade summits.",
      "Under examination, the witness failed to articulate why her testimony contradicted the security footage."
    ]
  },
  {
    "id": "high_15_assert",
    "word": "Assert",
    "pos": "v.",
    "tier": "high",
    "definition": "to state confidently",
    "sentences": [
      "The defense attorney continued to assert her client's innocence in the face of circumstantial evidence.",
      "Ecologists assert that wetland conservation is vital for mitigating coastal storm surge damage.",
      "During the philosophical seminar, the professor was quick to assert the primacy of empirical observation."
    ]
  },
  {
    "id": "high_16_attenuate",
    "word": "Attenuate",
    "pos": "v.",
    "tier": "high",
    "definition": "to weaken or reduce",
    "sentences": [
      "Dense foliage along the highway helped to attenuate noise pollution for the adjacent residential neighborhood.",
      "Vaccination aims to attenuate the severity of viral symptoms even if breakthrough infection occurs.",
      "Engineers incorporated heavy shock absorbers to attenuate subterranean seismic vibrations."
    ]
  },
  {
    "id": "high_17_austere",
    "word": "Austere",
    "pos": "adj.",
    "tier": "high",
    "definition": "severely simple; stern",
    "sentences": [
      "The monastery's austere stone corridors and sparse furnishings reflected the monks' ascetic devotion.",
      "Confronting a budget deficit, the university enacted austere austerity measures, halting all faculty travel.",
      "The painter was known for an austere aesthetic that rejected vibrant pigments in favor of muted greys."
    ]
  },
  {
    "id": "high_18_belie",
    "word": "Belie",
    "pos": "v.",
    "tier": "high",
    "definition": "to contradict; to give a false impression of",
    "sentences": [
      "The architect's calm demeanor appeared to belie the intense pressure she felt ahead of the design review.",
      "Careful archival records often belie popular myths about how rapidly ancient cities were built.",
      "High quarterly revenue figures can sometimes belie underlying cash-flow problems within a company."
    ]
  },
  {
    "id": "high_19_benevolent",
    "word": "Benevolent",
    "pos": "adj.",
    "tier": "high",
    "definition": "kind and generous",
    "sentences": [
      "The benevolent benefactor established an endowed scholarship fund to support first-generation college students.",
      "Anthropologists documented a benevolent tribal chieftain who distributed winter grain reserves equitably.",
      "Despite his stern appearance, the headmaster was fundamentally benevolent toward struggling pupils."
    ]
  },
  {
    "id": "high_20_bolster",
    "word": "Bolster",
    "pos": "v.",
    "tier": "high",
    "definition": "to support or strengthen",
    "secondaryDefinition": "(n.) a long, firm pillow or cushion",
    "sentences": [
      "The central bank lowered interest rates to bolster consumer spending during the economic contraction.",
      "Archaeologists uncovered ancient stone buttresses designed to bolster the crumbling citadel walls.",
      "Additional field interviews were conducted to bolster the credibility of the investigative journalism series."
    ]
  },
  {
    "id": "high_21_candid",
    "word": "Candid",
    "pos": "adj.",
    "tier": "high",
    "definition": "honest and direct",
    "sentences": [
      "During the post-mortem meeting, the engineer offered a candid assessment of the software flaws without sugarcoating the delays.",
      "Audiences appreciated the documentary filmmaker's candid interviews, which revealed both the triumphs and missteps of the expedition.",
      "Rather than giving a polished press statement, the mayor shared candid reflections on the city's budget crisis."
    ]
  },
  {
    "id": "high_22_candor",
    "word": "Candor",
    "pos": "n.",
    "tier": "high",
    "definition": "honesty and openness",
    "sentences": [
      "Voters praised the senator's refreshing candor when she openly acknowledged the policy's unintended costs.",
      "The memoir is admired for its disarming candor, as the author hides none of his early failures.",
      "Mediators urged both negotiating teams to speak with candor so that lingering distrust could be resolved."
    ]
  },
  {
    "id": "high_23_capricious",
    "word": "Capricious",
    "pos": "adj.",
    "tier": "high",
    "definition": "impulsively unpredictable and whimsical",
    "sentences": [
      "Sailors dreaded navigating the archipelago during autumn due to capricious wind squalls that shifted without warning.",
      "The dictator's capricious enforcement of criminal edicts left citizens in constant dread of sudden imprisonment.",
      "Stock traders struggled to hedge positions in a capricious equity market driven by erratic headlines."
    ]
  },
  {
    "id": "high_24_catalyst",
    "word": "Catalyst",
    "pos": "n.",
    "tier": "high",
    "definition": "something that triggers change",
    "sentences": [
      "The introduction of high-speed rail served as a major catalyst for suburban economic revitalization.",
      "Enzymes function as a biological catalyst, speeding up vital cellular metabolic reactions without being consumed.",
      "The philosopher's viral monograph proved to be the catalyst that sparked a nationwide student movement."
    ]
  },
  {
    "id": "high_25_circumvent",
    "word": "Circumvent",
    "pos": "v.",
    "tier": "high",
    "definition": "to find a way around; to avoid",
    "sentences": [
      "Unscrupulous corporations created offshore shell subsidiaries to circumvent domestic tax liabilities.",
      "Hikers had to circumvent the flooded canyon pass by climbing a treacherous rocky ridge.",
      "Software developers designed an intuitive workaround to circumvent legacy system hardware bottlenecks."
    ]
  },
  {
    "id": "high_26_coalesce",
    "word": "Coalesce",
    "pos": "v.",
    "tier": "high",
    "definition": "to come together as one",
    "sentences": [
      "After weeks of contentious negotiations, several fragmented environmental groups began to coalesce into a united coalition.",
      "In deep space, interstellar gas clouds gradually coalesce under gravity to form fledgling protostars.",
      "Disparate local traditions began to coalesce into a cohesive regional folklore during the seventeenth century."
    ]
  },
  {
    "id": "high_27_cogent",
    "word": "Cogent",
    "pos": "adj.",
    "tier": "high",
    "definition": "clear and convincing",
    "sentences": [
      "The prosecuting attorney presented a cogent closing argument that logically connected every piece of forensic evidence.",
      "Reviewers lauded the historian's cogent thesis for demystifying the complex origins of the Cold War.",
      "Despite initial skepticism, the committee was swayed by the engineer's remarkably cogent cost-benefit analysis."
    ]
  },
  {
    "id": "high_28_coherent",
    "word": "Coherent",
    "pos": "adj.",
    "tier": "high",
    "definition": "logical and consistent",
    "sentences": [
      "After weeks of fragmented drafts, the essayist finally wove her scattered notes into a coherent argument.",
      "Witnesses gave conflicting timelines at first, making it difficult for investigators to form a coherent account of the accident.",
      "By aligning all regional clinics under one protocol, the health network established a coherent strategy for disease prevention."
    ]
  },
  {
    "id": "high_29_compelling",
    "word": "Compelling",
    "pos": "adj.",
    "tier": "high",
    "definition": "persuasive; hard to resist",
    "sentences": [
      "Fossil evidence from the canyon provided a compelling case that ancient rivers once flowed across the arid plateau.",
      "The defense attorney delivered a compelling closing argument that persuaded even the most skeptical jurors.",
      "Rising enrollment numbers offered compelling proof that the new hands-on curriculum engaged students."
    ]
  },
  {
    "id": "high_30_complacent",
    "word": "Complacent",
    "pos": "adj.",
    "tier": "high",
    "definition": "self-satisfied",
    "sentences": [
      "Having won three consecutive championships, the team grew complacent and neglected basic defensive drills.",
      "Cybersecurity experts warned the firm not to become complacent after passing a single routine audit.",
      "Early commercial success made the software founder complacent, leaving the company unprepared for agile competitors."
    ]
  },
  {
    "id": "high_31_concede",
    "word": "Concede",
    "pos": "v.",
    "tier": "high",
    "definition": "to admit or yield",
    "sentences": [
      "Although the historian defended her broader thesis, she had to concede that two minor dates in the appendix were inaccurate.",
      "After trailing by an insurmountable margin in the final precincts, the candidate stepped forward to concede the election.",
      "Even fierce critics of the transit plan began to concede that traffic congestion had dropped significantly."
    ]
  },
  {
    "id": "high_32_concise",
    "word": "Concise",
    "pos": "adj.",
    "tier": "high",
    "definition": "brief but complete",
    "sentences": [
      "Journal editors asked the reporter to trim his rambling draft into a concise three-paragraph summary.",
      "Because slide space was limited, the researcher wrote concise bullet points that captured every key finding in few words.",
      "The manual's concise instructions allowed new technicians to assemble the sensor in under ten minutes."
    ]
  },
  {
    "id": "high_33_conducive",
    "word": "Conducive",
    "pos": "adj.",
    "tier": "high",
    "definition": "favorable to",
    "sentences": [
      "Dim lighting, quiet rooms, and cool temperatures create an environment conducive to uninterrupted sleep.",
      "Low interest rates and streamlined permitting were highly conducive to small-business expansion across the district.",
      "Open-ended seminar discussions proved far more conducive to critical thinking than rote memorization."
    ]
  },
  {
    "id": "high_34_conjecture",
    "word": "Conjecture",
    "pos": "n.",
    "tier": "high",
    "definition": "a guess; speculation",
    "sentences": [
      "Without physical artifacts from the sunken vessel, any claim about its cargo remains pure conjecture.",
      "The astronomer cautioned that dark-matter explanations were still informed conjecture rather than confirmed fact.",
      "Reporters waited for verified lab results instead of publishing unsubstantiated conjecture about the contamination."
    ]
  },
  {
    "id": "high_35_consensus",
    "word": "Consensus",
    "pos": "n.",
    "tier": "high",
    "definition": "general agreement",
    "sentences": [
      "After hours of debate over funding priorities, the twelve board members finally reached a unanimous consensus.",
      "Climate scientists share a broad consensus that rising ocean temperatures accelerate coral bleaching.",
      "Because committee members remained deeply divided, no consensus emerged on where to locate the new library."
    ]
  },
  {
    "id": "high_36_conspicuous",
    "word": "Conspicuous",
    "pos": "adj.",
    "tier": "high",
    "definition": "easily noticed; stands out",
    "sentences": [
      "The bright crimson banner looked conspicuous against the pale limestone facade of the courthouse.",
      "Wearing a neon cycling jacket in the dim fog made the courier immediately conspicuous to oncoming drivers.",
      "A single empty chair at the head of the banquet table was conspicuous to every guest in the hall."
    ]
  },
  {
    "id": "high_37_contend",
    "word": "Contend",
    "pos": "v.",
    "tier": "high",
    "definition": "to argue or assert",
    "sentences": [
      "Several economists contend that remote work has permanently reshaped downtown commercial real estate.",
      "In her biography, the scholar continues to contend that the playwright drafted the tragedy during his exile.",
      "Defense lawyers intend to contend that the searched files lay outside the scope of the original warrant."
    ]
  },
  {
    "id": "high_38_contentious",
    "word": "Contentious",
    "pos": "adj.",
    "tier": "high",
    "definition": "causing disagreement; controversial",
    "sentences": [
      "Zoning changes near the historic waterfront sparked a contentious town hall meeting that lasted past midnight.",
      "Even decades later, the treaty's border provisions remain a contentious issue among regional historians.",
      "To avoid turning the workshop into a contentious debate, the moderator established strict ground rules for turn-taking."
    ]
  },
  {
    "id": "high_39_contradict",
    "word": "Contradict",
    "pos": "v.",
    "tier": "high",
    "definition": "to assert the opposite",
    "sentences": [
      "Satellite measurements of glacier thickness appear to contradict earlier estimates based solely on ground surveys.",
      "Because the eyewitness's second statement seemed to contradict her initial report, detectives reviewed the timestamps.",
      "New archaeological finds at the harbor contradict the long-standing belief that the island was uninhabited before 1200 CE."
    ]
  },
  {
    "id": "high_40_corroborate",
    "word": "Corroborate",
    "pos": "v.",
    "tier": "high",
    "definition": "to confirm with evidence",
    "sentences": [
      "Ballistic tests and eyewitness accounts combined to corroborate the officer's version of events.",
      "Marine biologists sought independent satellite telemetry to corroborate reports of anomalous ocean warming.",
      "The diary entries were examined alongside official court registers to corroborate the claimant's ancestry."
    ]
  },
  {
    "id": "high_41_credible",
    "word": "Credible",
    "pos": "adj.",
    "tier": "high",
    "definition": "believable",
    "sentences": [
      "Independent verification from three laboratories gave the researcher's astonishing claim a credible foundation.",
      "Because the anonymous tip lacked dates or corroborating records, editors did not consider it a credible source.",
      "Having practiced maritime law for twenty years, she was viewed by the panel as a credible authority on shipping treaties."
    ]
  },
  {
    "id": "high_42_cumulative",
    "word": "Cumulative",
    "pos": "adj.",
    "tier": "high",
    "definition": "building up over time",
    "sentences": [
      "While a single missed night of sleep feels manageable, the cumulative effect of chronic rest deprivation impairs memory.",
      "Ecologists measured the cumulative impact of decades of small pesticide runoffs on the coastal estuary.",
      "Rather than grading only a final exam, the course relies on cumulative assessments taken throughout the semester."
    ]
  },
  {
    "id": "high_43_cursory",
    "word": "Cursory",
    "pos": "adj.",
    "tier": "high",
    "definition": "hasty and superficial",
    "sentences": [
      "A cursory glance at the spreadsheet missed the decimal error buried in row forty-two.",
      "Reviewers criticized the inspector's cursory walkthrough, noting that he spent barely five minutes checking the wiring.",
      "Because she only had time for a cursory reading before class, she overlooked the essay's subtle irony."
    ]
  },
  {
    "id": "high_44_debunk",
    "word": "Debunk",
    "pos": "v.",
    "tier": "high",
    "definition": "to expose as false",
    "sentences": [
      "The investigative podcast took great care to debunk pervasive urban myths surrounding the historic landmark.",
      "Astrophysicists compiled decades of telescopic data to debunk the sensational fringe claims of alien radio signals.",
      "A rigorous double-blind study served to debunk the popular notion that vitamin megadoses prevent common colds."
    ]
  },
  {
    "id": "high_45_decisive",
    "word": "Decisive",
    "pos": "adj.",
    "tier": "high",
    "definition": "conclusive; determined",
    "sentences": [
      "A late three-point shot in the final two seconds secured a decisive victory for the visiting team.",
      "During the factory power outage, the supervisor's decisive leadership kept workers safe and prevented equipment damage.",
      "DNA matching provided decisive proof that ended decades of uncertainty over the artifact's origin."
    ]
  },
  {
    "id": "high_46_delineate",
    "word": "Delineate",
    "pos": "v.",
    "tier": "high",
    "definition": "to describe precisely",
    "sentences": [
      "The updated contract took pains to delineate each partner's financial responsibilities in unmistakable detail.",
      "Using crisp contour lines, the cartographer was able to delineate the steep ridges of the alpine pass.",
      "In the opening chapter, the sociologist seeks to delineate the exact boundaries between civic trust and political loyalty."
    ]
  },
  {
    "id": "high_47_depict",
    "word": "Depict",
    "pos": "v.",
    "tier": "high",
    "definition": "to represent or describe",
    "sentences": [
      "Frescoes discovered in the villa vividly depict farmers harvesting olives alongside bustling coastal markets.",
      "The director chose to depict the protagonist not as a flawless hero, but as a conflicted leader.",
      "Early maps often depict uncharted ocean waters with elaborate drawings of mythical sea creatures."
    ]
  },
  {
    "id": "high_48_derive",
    "word": "Derive",
    "pos": "v.",
    "tier": "high",
    "definition": "to obtain from a source",
    "sentences": [
      "Many modern painkillers derive their active compounds from molecules originally isolated in tree bark.",
      "Physicists were able to derive the planet's orbital mass directly from the motion of its smallest moon.",
      "Rural towns along the river derive nearly all of their seasonal tourism revenue from whitewater rafting."
    ]
  },
  {
    "id": "high_49_detrimental",
    "word": "Detrimental",
    "pos": "adj.",
    "tier": "high",
    "definition": "causing harm",
    "sentences": [
      "Prolonged exposure to industrial noise has a detrimental effect on workers' long-term hearing.",
      "Cutting maintenance budgets to boost short-term profits proved detrimental to the railway's safety record.",
      "Sleep specialists warn that late-night screen glare can be detrimental to deep restorative rest."
    ]
  },
  {
    "id": "high_50_diminish",
    "word": "Diminish",
    "pos": "v.",
    "tier": "high",
    "definition": "to make or become less",
    "sentences": [
      "As afternoon clouds rolled over the valley, the harsh glare of the desert sun began to diminish.",
      "Adding minor setbacks to the story does not diminish the genuine significance of the explorer's achievement.",
      "Automated toll booths helped diminish long morning backups along the bridge approach."
    ]
  },
  {
    "id": "high_51_discern",
    "word": "Discern",
    "pos": "v.",
    "tier": "high",
    "definition": "to perceive or recognize",
    "sentences": [
      "Through the thick coastal mist, the lookout could barely discern the silhouette of the harbor lighthouse.",
      "Trained art restorers can discern subtle differences between original seventeenth-century brushstrokes and later touch-ups.",
      "At first the signal looked like random static, until analysts began to discern a repeating mathematical pattern."
    ]
  },
  {
    "id": "high_52_discrepancy",
    "word": "Discrepancy",
    "pos": "n.",
    "tier": "high",
    "definition": "a difference or mismatch",
    "sentences": [
      "Auditors flagged a troubling discrepancy between the warehouse inventory log and the actual crates on the floor.",
      "Physicists investigated a tiny discrepancy in the particle's measured velocity that defied standard equations.",
      "A sharp discrepancy between promised delivery times and customer reviews prompted the retailer to overhaul shipping."
    ]
  },
  {
    "id": "high_53_dismiss",
    "word": "Dismiss",
    "pos": "v.",
    "tier": "high",
    "definition": "to reject or disregard",
    "sentences": [
      "Established geologists were quick to dismiss the idea of drifting continents until seafloor mapping proved them wrong.",
      "Rather than thoroughly examining the junior analyst's warning, executives chose to dismiss it as unnecessary alarmism.",
      "The judge agreed to dismiss the civil suit after discovering that the filing deadline had passed years earlier."
    ]
  },
  {
    "id": "high_54_disparate",
    "word": "Disparate",
    "pos": "adj.",
    "tier": "high",
    "definition": "fundamentally different",
    "sentences": [
      "The museum exhibition brings together disparate traditions, pairing minimalist Nordic ceramics with ornate Moroccan textiles.",
      "Analysts struggled to combine disparate datasets collected under incompatible measurement standards.",
      "Despite their disparate backgrounds in music and biochemistry, the two founders built a thriving acoustic startup."
    ]
  },
  {
    "id": "high_55_dispel",
    "word": "Dispel",
    "pos": "v.",
    "tier": "high",
    "definition": "to drive away",
    "sentences": [
      "Publishing raw clinical trial numbers helped dispel public rumors about the vaccine's ingredients.",
      "The coach's calm halftime speech did much to dispel the nervousness lingering in the locker room.",
      "High-resolution telescope images finally served to dispel the myth that canals crossed the Martian surface."
    ]
  },
  {
    "id": "high_56_diverge",
    "word": "Diverge",
    "pos": "v.",
    "tier": "high",
    "definition": "to move apart or differ",
    "sentences": [
      "After sharing the same highway for fifty miles, the two scenic routes diverge sharply toward separate mountain passes.",
      "Although the two scholars started from identical census records, their interpretations diverge on why migration slowed.",
      "Recent wage growth in coastal tech hubs has continued to diverge from trends in rural manufacturing counties."
    ]
  },
  {
    "id": "high_57_dogmatic",
    "word": "Dogmatic",
    "pos": "adj.",
    "tier": "high",
    "definition": "asserting opinions as undeniable truth",
    "sentences": [
      "Because the chair remained dogmatic about his preferred methodology, younger scientists stopped proposing alternative experiments.",
      "Good science requires open inquiry rather than a dogmatic refusal to reconsider outdated assumptions.",
      "Her dogmatic insistence that only one artistic movement had merit alienated colleagues across the department."
    ]
  },
  {
    "id": "high_58_efficacy",
    "word": "Efficacy",
    "pos": "n.",
    "tier": "high",
    "definition": "the ability to produce a desired result",
    "sentences": [
      "Randomized double-blind trials are the gold standard for measuring the true efficacy of a new medication.",
      "Educators debated the efficacy of shorter school weeks by comparing standardized reading scores over three years.",
      "Water-quality monitors confirmed the filter's remarkable efficacy in removing microscopic lead particles."
    ]
  },
  {
    "id": "high_59_elicit",
    "word": "Elicit",
    "pos": "v.",
    "tier": "high",
    "definition": "to draw out or evoke",
    "sentences": [
      "The comedian's deadpan delivery managed to elicit laughter even from the sternest critics in the front row.",
      "Carefully phrased interview prompts are designed to elicit detailed memories rather than simple yes-or-no answers.",
      "Announcement of the historic park's closure failed to surprise observers, though it did elicit fierce protests."
    ]
  },
  {
    "id": "high_60_eloquent",
    "word": "Eloquent",
    "pos": "adj.",
    "tier": "high",
    "definition": "fluent and persuasive",
    "sentences": [
      "Even political opponents applauded the ambassador's eloquent tribute, praising its graceful rhythm and clarity.",
      "Through eloquent prose that blended personal memory with legal history, the author moved readers nationwide.",
      "The valedictorian delivered an eloquent farewell address that captured the graduating class's shared hopes."
    ]
  },
  {
    "id": "high_61_elusive",
    "word": "Elusive",
    "pos": "adj.",
    "tier": "high",
    "definition": "difficult to find or grasp",
    "sentences": [
      "Despite decades of tracking expeditions in the cloud forest, the nocturnal snow leopard remained an elusive quarry.",
      "For many theoretical physicists, a single unified equation linking gravity and quantum mechanics remains an elusive goal.",
      "She tried to recall the elusive melody she had heard on the radio, yet the refrain kept slipping from memory."
    ]
  },
  {
    "id": "high_62_embody",
    "word": "Embody",
    "pos": "v.",
    "tier": "high",
    "definition": "to represent or give form to",
    "sentences": [
      "The restored town hall was designed to embody the civic pride and architectural craftsmanship of the nineteenth century.",
      "Critics noted that the protagonist's quiet integrity seemed to embody the ideals of the entire reform movement.",
      "Three core principles—transparency, speed, and accountability—embody the agency's updated service charter."
    ]
  },
  {
    "id": "high_63_empirical",
    "word": "Empirical",
    "pos": "adj.",
    "tier": "high",
    "definition": "based on observation; verifiable",
    "sentences": [
      "Rather than relying on untested speculation, the researchers built their conclusions on empirical measurements from five field sites.",
      "Clinical psychologists demanded empirical evidence from controlled experiments before endorsing the memory technique.",
      "Over two centuries of empirical weather logs allowed oceanographers to trace subtle shifts in monsoon timing."
    ]
  },
  {
    "id": "high_64_enhance",
    "word": "Enhance",
    "pos": "v.",
    "tier": "high",
    "definition": "to improve or increase",
    "sentences": [
      "Restorers cleaned centuries of soot from the ceiling frescoes to enhance the brilliance of the original pigments.",
      "Adding dedicated bike lanes and shaded trees helped enhance both pedestrian safety and neighborhood appeal.",
      "Acoustic panels installed behind the orchestra stage noticeably enhance the warmth of cello solos."
    ]
  },
  {
    "id": "high_65_enumerate",
    "word": "Enumerate",
    "pos": "v.",
    "tier": "high",
    "definition": "to list one by one",
    "sentences": [
      "Before signing the lease, the inspector walked through each room to enumerate every scratch and repair need on a checklist.",
      "In the opening section, the author pauses to enumerate the four distinct causes behind the canal's collapse.",
      "The safety manual takes care to enumerate all required protective steps in exact numerical order."
    ]
  },
  {
    "id": "high_66_ephemeral",
    "word": "Ephemeral",
    "pos": "adj.",
    "tier": "high",
    "definition": "short-lived",
    "sentences": [
      "The vibrant blossoms of the desert night-blooming cereus are ephemeral, opening at dusk and wilting by dawn.",
      "Critics dismissed the teenager's online stardom as ephemeral, predicting it would vanish within months.",
      "The poet meditated on the ephemeral nature of earthly glory and mortal vanity."
    ]
  },
  {
    "id": "high_67_equivocal",
    "word": "Equivocal",
    "pos": "adj.",
    "tier": "high",
    "definition": "ambiguous; evasive",
    "sentences": [
      "Pressed to state whether she supported the tax hike, the spokesperson offered an equivocal reply that pleased neither side.",
      "Because the test results were equivocal—showing mild improvement in half the patients and none in the rest—further trials were ordered.",
      "Diplomats intentionally drafted an equivocal clause so each government could interpret the commitment differently."
    ]
  },
  {
    "id": "high_68_erratic",
    "word": "Erratic",
    "pos": "adj.",
    "tier": "high",
    "definition": "irregular and unpredictable in pattern",
    "sentences": [
      "Due to erratic spring frosts that swung from warm sunshine to sudden freezes, local orchards lost half their blossoms.",
      "A faulty fuel sensor caused the drone's flight path to become erratic, veering left and right without warning.",
      "Viewers grew confused by the series' erratic release schedule, with new episodes appearing months apart at random."
    ]
  },
  {
    "id": "high_69_eschew",
    "word": "Eschew",
    "pos": "v.",
    "tier": "high",
    "definition": "to deliberately avoid",
    "sentences": [
      "Preferring quiet craftsmanship over publicity, the watchmaker chose to eschew flashy advertising campaigns.",
      "Modern nutritional guidelines advise athletes to eschew sugary energy drinks in favor of balanced hydration.",
      "The minimalist sculptor decided to eschew ornate pedestals and display raw bronze directly on the gallery floor."
    ]
  },
  {
    "id": "high_70_evince",
    "word": "Evince",
    "pos": "v.",
    "tier": "high",
    "definition": "to reveal or display",
    "sentences": [
      "Through meticulous footnotes and balanced counterarguments, the student's thesis continued to evince genuine scholarly maturity.",
      "Even during tense cross-examination, the witness did not evince any sign of panic or hesitation.",
      "Early letters from the young composer already evince the bold harmonic experimentation of his later symphonies."
    ]
  },
  {
    "id": "high_71_exacerbate",
    "word": "Exacerbate",
    "pos": "v.",
    "tier": "high",
    "definition": "to make worse",
    "sentences": [
      "Imposing aggressive retaliatory tariffs will only exacerbate existing trade frictions between the two trading partners.",
      "Pouring icy water onto an overheated engine block will exacerbate metal stress and likely crack the cylinder head.",
      "Drought conditions combined with erratic winds threatened to exacerbate the ferocious wildfire raging along the ridge."
    ]
  },
  {
    "id": "high_72_exhaustive",
    "word": "Exhaustive",
    "pos": "adj.",
    "tier": "high",
    "definition": "thorough and complete",
    "sentences": [
      "Following an exhaustive six-month audit of every receipt and invoice, investigators accounted for every missing dollar.",
      "The botanist compiled an exhaustive field guide cataloging all four hundred moss species native to the rainforest.",
      "Before certifying the aircraft wing, engineers ran an exhaustive series of stress tests across extreme temperatures."
    ]
  },
  {
    "id": "high_73_expedite",
    "word": "Expedite",
    "pos": "v.",
    "tier": "high",
    "definition": "to speed up",
    "sentences": [
      "Digital passport kiosks were installed at major terminals to expedite international arrivals during holiday peaks.",
      "Hiring two additional surveyors helped expedite permit approvals so bridge construction could begin before winter.",
      "Courier services offer overnight air freight to expedite urgent medical supplies to remote clinics."
    ]
  },
  {
    "id": "high_74_explicit",
    "word": "Explicit",
    "pos": "adj.",
    "tier": "high",
    "definition": "clearly stated",
    "sentences": [
      "To prevent billing disputes, the agreement included explicit deadlines and exact dollar amounts for every milestone.",
      "Unlike earlier hints, the director's memo gave explicit instructions to halt production immediately.",
      "The museum posted explicit signs reminding visitors not to touch the fragile seventeenth-century tapestries."
    ]
  },
  {
    "id": "high_75_facilitate",
    "word": "Facilitate",
    "pos": "v.",
    "tier": "high",
    "definition": "to make easier",
    "sentences": [
      "Bilingual signage and audio guides were introduced to facilitate museum navigation for international travelers.",
      "Construction of the high-speed rail link helped facilitate daily commuting between neighboring industrial hubs.",
      "Shared digital lab notebooks facilitate real-time collaboration among astronomers working across four continents."
    ]
  },
  {
    "id": "high_76_feasible",
    "word": "Feasible",
    "pos": "adj.",
    "tier": "high",
    "definition": "possible and practical",
    "sentences": [
      "With battery prices falling rapidly, solar microgrids have become an economically feasible option for island villages.",
      "Engineers concluded that tunneling beneath the active fault line was neither financially nor structurally feasible.",
      "Given the tight three-week deadline, printing a shortened paperback edition was the only feasible plan."
    ]
  },
  {
    "id": "high_77_fluctuate",
    "word": "Fluctuate",
    "pos": "v.",
    "tier": "high",
    "definition": "to rise and fall irregularly",
    "sentences": [
      "Coastal tide levels fluctuate twice daily as gravitational forces from the moon pull ocean water across the basin.",
      "Fresh produce prices tend to fluctuate seasonally, dropping sharply during harvest months and rising in midwinter.",
      "Observers noticed the patient's blood pressure continue to fluctuate wildly until the new dosage stabilized."
    ]
  },
  {
    "id": "high_78_foster",
    "word": "Foster",
    "pos": "v.",
    "tier": "high",
    "definition": "to encourage development",
    "sentences": [
      "Weekly cross-departmental lunches were created to foster stronger trust and creative exchange among engineers and designers.",
      "Community gardens foster neighborhood pride by turning vacant lots into shared green spaces.",
      "Mentorship fellowships aim to foster independent research skills among first-generation college students."
    ]
  },
  {
    "id": "high_79_fundamental",
    "word": "Fundamental",
    "pos": "adj.",
    "tier": "high",
    "definition": "basic or essential",
    "sentences": [
      "Understanding atomic bonding is fundamental to nearly every branch of modern chemistry and materials science.",
      "Freedom of peaceful assembly is protected as a fundamental right within the nation's founding charter.",
      "Rather than tweaking surface colors, the architect proposed a fundamental redesign of the building's load-bearing frame."
    ]
  },
  {
    "id": "high_80_hinder",
    "word": "Hinder",
    "pos": "v.",
    "tier": "high",
    "definition": "to obstruct or delay",
    "sentences": [
      "Thick ice across the shipping canal threatened to hinder cargo deliveries to northern ports for weeks.",
      "Excessive paperwork and redundant approvals often hinder rapid emergency relief after severe storms.",
      "A lingering ankle sprain did not stop her from finishing the race, though it did hinder her sprint pace."
    ]
  },
  {
    "id": "high_81_hypothesize",
    "word": "Hypothesize",
    "pos": "v.",
    "tier": "high",
    "definition": "to propose an explanation",
    "sentences": [
      "Observing unusually bright rings around the dwarf planet, astronomers began to hypothesize that an unseen moon shaped the dust.",
      "Marine biologists hypothesize that whales rely on subtle magnetic cues during their annual ocean migrations.",
      "Before running the chemical assay, students must hypothesize which catalyst will accelerate the reaction fastest."
    ]
  },
  {
    "id": "high_82_idiosyncratic",
    "word": "Idiosyncratic",
    "pos": "adj.",
    "tier": "high",
    "definition": "peculiar to an individual",
    "sentences": [
      "The novelist was famous for his idiosyncratic writing habits, drafting every chapter exclusively with green ink on index cards.",
      "An idiosyncratic sense of humor filled the director's films with quirky visual jokes unlike anyone else's work.",
      "Piano students immediately recognize Glenn Gould's idiosyncratic posture and low custom-built bench."
    ]
  },
  {
    "id": "high_83_imminent",
    "word": "Imminent",
    "pos": "adj.",
    "tier": "high",
    "definition": "about to happen",
    "sentences": [
      "Darkening storm clouds, sudden gusts, and distant thunder signaled that a severe downpour was imminent.",
      "Seismologists issued evacuation alerts when rising tremors indicated that a volcanic eruption was imminent.",
      "With negotiations deadlocked hours before midnight, a citywide transit strike looked imminent."
    ]
  },
  {
    "id": "high_84_impede",
    "word": "Impede",
    "pos": "v.",
    "tier": "high",
    "definition": "to obstruct or slow",
    "sentences": [
      "Fallen timber and washed-out culverts continued to impede rescue vehicles trying to reach the mountain village.",
      "Dense bureaucratic bottlenecks can impede the rollout of clean-water infrastructure even when funding is approved.",
      "Heavy silt buildup along the riverbed began to impede the natural migration of spawning salmon."
    ]
  },
  {
    "id": "high_85_implement",
    "word": "Implement",
    "pos": "v.",
    "tier": "high",
    "definition": "to put into effect",
    "sentences": [
      "Starting next autumn, the school district plans to implement a later morning start time across all high schools.",
      "Software engineers worked through the weekend to implement stronger encryption across every user login screen.",
      "City planners gathered feedback from shopkeepers before voting to implement pedestrian-only weekends on Main Street."
    ]
  },
  {
    "id": "high_86_implicit",
    "word": "Implicit",
    "pos": "adj.",
    "tier": "high",
    "definition": "implied but not stated",
    "sentences": [
      "Though the contract never stated a dress code directly, neat professional attire was an implicit expectation of the role.",
      "There was an implicit understanding among the hiking partners that no one would leave a slower climber behind.",
      "Critics noted an implicit critique of consumerism woven silently into the painting's crowded storefront scene."
    ]
  },
  {
    "id": "high_87_incongruous",
    "word": "Incongruous",
    "pos": "adj.",
    "tier": "high",
    "definition": "out of place",
    "sentences": [
      "A bright pink neon sign looked jarring and incongruous mounted on the facade of the medieval stone abbey.",
      "Wearing muddy hiking boots with a tailored velvet tuxedo struck guests as amusingly incongruous.",
      "Critics felt the cheerful pop soundtrack sounded incongruous during the film's quiet funeral scene."
    ]
  },
  {
    "id": "high_88_inherent",
    "word": "Inherent",
    "pos": "adj.",
    "tier": "high",
    "definition": "existing as an essential part",
    "sentences": [
      "Seasoned mountain guides respect the inherent risks of sudden avalanches even on familiar alpine trails.",
      "An inherent strength of ceramic tiles is their natural resistance to moisture and heat.",
      "Economists studied the inherent volatility built into markets that rely on a single seasonal crop."
    ]
  },
  {
    "id": "high_89_inhibit",
    "word": "Inhibit",
    "pos": "v.",
    "tier": "high",
    "definition": "to hold back or restrain",
    "sentences": [
      "Cold soil temperatures inhibit seed germination, keeping desert wildflowers dormant until warm spring rains arrive.",
      "Strict censorship laws can inhibit investigative journalism by making reporters fearful of prosecution.",
      "Certain preservatives are added to fruit juice specifically to inhibit unwanted bacterial growth."
    ]
  },
  {
    "id": "high_90_innovative",
    "word": "Innovative",
    "pos": "adj.",
    "tier": "high",
    "definition": "introducing new ideas",
    "sentences": [
      "The architectural firm won an international prize for its innovative rainwater-harvesting roof made of recycled glass.",
      "Using drones to plant mangrove seedlings along flooded coastlines proved to be an innovative reforestation method.",
      "Teachers praised the museum's innovative touch-table exhibit that lets blind visitors feel topological maps."
    ]
  },
  {
    "id": "high_91_integral",
    "word": "Integral",
    "pos": "adj.",
    "tier": "high",
    "definition": "essential; a necessary part",
    "sentences": [
      "Pollinating bees play an integral role in maintaining healthy orchard yields across temperate climates.",
      "Daily ear-training exercises are an integral part of every conservatory student's musical foundation.",
      "Reliable freight railways remain integral to supplying inland factories with raw steel and lumber."
    ]
  },
  {
    "id": "high_92_intricate",
    "word": "Intricate",
    "pos": "adj.",
    "tier": "high",
    "definition": "complex and detailed",
    "sentences": [
      "Watchmakers spent months assembling the timepiece's intricate network of miniature brass gears and springs.",
      "The tapestry depicts an intricate floral border woven from more than forty shades of dyed silk thread.",
      "Readers marveled at how the mystery novel's intricate plot connected seemingly unrelated clues from chapter one."
    ]
  },
  {
    "id": "high_93_intrinsic",
    "word": "Intrinsic",
    "pos": "adj.",
    "tier": "high",
    "definition": "belonging to something's basic nature",
    "sentences": [
      "Even when markets fluctuate, collectors argue that rare manuscripts retain an intrinsic historical value.",
      "Psychologists distinguish between external cash rewards and intrinsic motivation driven by sheer curiosity.",
      "Flexibility is an intrinsic property of rubber that makes it ideal for shock-absorbing gaskets."
    ]
  },
  {
    "id": "high_94_invoke",
    "word": "Invoke",
    "pos": "v.",
    "tier": "high",
    "definition": "to call upon or cite",
    "sentences": [
      "Defense attorneys attempted to invoke a rarely used maritime statute to move the trial to federal court.",
      "During the drought emergency, the governor decided to invoke executive powers to restrict lawn watering.",
      "Essayists frequently invoke historical speeches to lend moral weight to contemporary civic debates."
    ]
  },
  {
    "id": "high_95_marginal",
    "word": "Marginal",
    "pos": "adj.",
    "tier": "high",
    "definition": "small; barely significant",
    "sentences": [
      "Doubling the advertising budget yielded only a marginal uptick in ticket sales, barely covering printing costs.",
      "While the new turbine blade produced a marginal two-percent efficiency gain, engineers judged the upgrade worthwhile.",
      "With only marginal differences separating the two soil samples, agronomists treated both fields identically."
    ]
  },
  {
    "id": "high_96_meticulous",
    "word": "Meticulous",
    "pos": "adj.",
    "tier": "high",
    "definition": "extremely careful and precise",
    "sentences": [
      "Before restoring the fragile oil canvas, the conservator kept meticulous notes documenting every millimeter of cracked paint.",
      "Precision aerospace parts require meticulous inspection under magnifying lenses to catch microscopic fractures.",
      "Her meticulous proofreading eliminated even the tiniest punctuation inconsistency across the four-hundred-page manuscript."
    ]
  },
  {
    "id": "high_97_mitigate",
    "word": "Mitigate",
    "pos": "v.",
    "tier": "high",
    "definition": "to make less severe",
    "sentences": [
      "Coastal wetlands act as natural sponges that help mitigate storm-surge flooding during severe hurricanes.",
      "Adding acoustic barriers along the highway helped mitigate traffic noise for nearby elementary schools.",
      "Diversifying retirement savings across bonds and equities can help mitigate sudden market downturns."
    ]
  },
  {
    "id": "high_98_mundane",
    "word": "Mundane",
    "pos": "adj.",
    "tier": "high",
    "definition": "ordinary; dull",
    "sentences": [
      "After months aboard the orbital station, astronauts looked forward even to mundane Earth routines like grocery shopping.",
      "The essayist possessed a rare gift for turning mundane tasks—such as shelling peas or sweeping a porch—into vivid prose.",
      "Software automation freed analysts from mundane data-entry chores so they could focus on complex modeling."
    ]
  },
  {
    "id": "high_99_negligible",
    "word": "Negligible",
    "pos": "adj.",
    "tier": "high",
    "definition": "so small it's not worth considering",
    "sentences": [
      "Because wind resistance inside the sealed vacuum tube was negligible, the steel sphere fell at textbook acceleration.",
      "Upgrading the office printers produced a negligible savings of barely three dollars per month.",
      "Chemists confirmed that trace mineral levels in the filtered water were so tiny as to be medically negligible."
    ]
  },
  {
    "id": "high_100_novel",
    "word": "Novel",
    "pos": "adj.",
    "tier": "high",
    "definition": "new and original",
    "sentences": [
      "Biochemists tested a novel enzyme extracted from deep-sea thermal vents to break down plastic polymers.",
      "Instead of traditional lecture halls, the university piloted a novel outdoor classroom model in city parks.",
      "The jazz quartet thrilled audiences with a novel blend of West African percussion and classical string arrangements."
    ]
  },
  {
    "id": "high_101_nuanced",
    "word": "Nuanced",
    "pos": "adj.",
    "tier": "high",
    "definition": "having subtle distinctions",
    "sentences": [
      "Avoiding simplistic heroes and villains, the biographer painted a nuanced portrait of the wartime diplomat.",
      "A nuanced reading of the treaty reveals subtle distinctions between temporary ceasefires and permanent peace terms.",
      "Panelists praised the journalist for offering a nuanced analysis of why rural towns had differing economic outcomes."
    ]
  },
  {
    "id": "high_102_paradox",
    "word": "Paradox",
    "pos": "n.",
    "tier": "high",
    "definition": "a seemingly contradictory truth",
    "sentences": [
      "Economists studied the seeming paradox of households saving more money precisely when interest rates fell.",
      "It felt like a baffling paradox that adding a new highway lane actually slowed commute times by attracting more drivers.",
      "Poets often explore the paradox that intense grief and deep gratitude can coexist in the same moment."
    ]
  },
  {
    "id": "high_103_pervasive",
    "word": "Pervasive",
    "pos": "adj.",
    "tier": "high",
    "definition": "widespread throughout",
    "sentences": [
      "Smartphones have become so pervasive in modern classrooms that schools now write dedicated policies for their use.",
      "Marine biologists warned about the pervasive presence of microplastics found in every ocean depth sampled.",
      "A pervasive sense of optimism swept through the town once the historic textile mill reopened."
    ]
  },
  {
    "id": "high_104_pivotal",
    "word": "Pivotal",
    "pos": "adj.",
    "tier": "high",
    "definition": "of crucial importance",
    "sentences": [
      "Securing reliable chilled storage proved to be the pivotal breakthrough that allowed vaccines to reach remote clinics.",
      "Historians regard the invention of movable type as a pivotal turning point in the spread of literacy.",
      "Her calm testimony during the afternoon hearing played a pivotal role in reshaping the committee's final vote."
    ]
  },
  {
    "id": "high_105_plausible",
    "word": "Plausible",
    "pos": "adj.",
    "tier": "high",
    "definition": "seemingly reasonable",
    "sentences": [
      "Given the charred timber and dry autumn winds, lightning seemed the most plausible explanation for the forest fire.",
      "While the suspect's alibi sounded plausible on paper, train ticket timestamps quickly disproved it.",
      "Planetary scientists proposed a plausible mechanism explaining how subsurface liquid oceans remain warm on icy moons."
    ]
  },
  {
    "id": "high_106_posit",
    "word": "Posit",
    "pos": "v.",
    "tier": "high",
    "definition": "to put forward as a basis for argument",
    "sentences": [
      "In the opening chapter, the anthropologists posit that early coastal settlements traded obsidian across open water.",
      "Geometric proofs often begin by asking students to posit a set of foundational axioms before deducing theorems.",
      "Economic historians posit that improved crop rotation doubled grain yields well before steam machinery arrived."
    ]
  },
  {
    "id": "high_107_pragmatic",
    "word": "Pragmatic",
    "pos": "adj.",
    "tier": "high",
    "definition": "practical over theoretical",
    "sentences": [
      "Rather than chasing an idealized budget overhaul, the treasurer offered a pragmatic plan that could pass before Friday.",
      "Known for his pragmatic approach to gardening, he planted drought-tolerant native grasses instead of thirsty turf.",
      "While idealists debated abstract principles, pragmatic engineers focused on patching the leaking aqueduct immediately."
    ]
  },
  {
    "id": "high_108_precedent",
    "word": "Precedent",
    "pos": "n.",
    "tier": "high",
    "definition": "an earlier example",
    "sentences": [
      "By ruling in favor of the student newspaper, the court set an influential legal precedent for future press cases.",
      "Never before had the town granted a thirty-year tax exemption, leaving councilors worried about creating a costly precedent.",
      "Art historians found no direct precedent for the sculptor's bold decision to suspend granite blocks from steel cables."
    ]
  },
  {
    "id": "high_109_preclude",
    "word": "Preclude",
    "pos": "v.",
    "tier": "high",
    "definition": "to prevent",
    "sentences": [
      "Severe winter blizzards along the mountain ridge preclude any road repairs until late spring.",
      "Signing an exclusive distribution clause would preclude the bakery from selling its loaves at local farmers' markets.",
      "Having a minor allergy to pollen does not necessarily preclude someone from enjoying outdoor trail running."
    ]
  },
  {
    "id": "high_110_prevalent",
    "word": "Prevalent",
    "pos": "adj.",
    "tier": "high",
    "definition": "widespread; common",
    "sentences": [
      "Seasonal allergies become especially prevalent in April when oak and birch trees release clouds of pollen.",
      "Contactless mobile payments are now far more prevalent in urban cafés than paper checks.",
      "Surveyors noticed that cedar shingles were the most prevalent roofing material across nineteenth-century coastal cottages."
    ]
  },
  {
    "id": "high_111_profound",
    "word": "Profound",
    "pos": "adj.",
    "tier": "high",
    "definition": "very deep or intense",
    "sentences": [
      "Reading the astronomer's essays at sixteen had a profound influence on her decision to pursue astrophysics.",
      "A profound silence settled over the concert hall as the violinist held the final delicate note.",
      "The invention of antibiotics brought a profound transformation in global life expectancy."
    ]
  },
  {
    "id": "high_112_proliferate",
    "word": "Proliferate",
    "pos": "v.",
    "tier": "high",
    "definition": "to increase rapidly",
    "sentences": [
      "Once fiber-optic cables reached the rural valley, independent remote-work cafés began to proliferate along Main Street.",
      "Without natural predators in the warm lagoon, invasive lionfish can proliferate at an alarming rate.",
      "Affordable digital cameras caused amateur nature documentaries to proliferate across streaming platforms."
    ]
  },
  {
    "id": "high_113_qualify",
    "word": "Qualify",
    "pos": "v.",
    "tier": "high",
    "definition": "to limit or modify a broad claim",
    "secondaryDefinition": "to meet the requirements; to be eligible",
    "sentences": [
      "Although the economist praised the jobs report, she made sure to qualify her optimism by noting rising housing costs.",
      "Careful scientists always qualify preliminary findings with clear reminders about sample size limits.",
      "When asked if the battery would last ten years, the engineer had to qualify his answer depending on winter temperatures."
    ]
  },
  {
    "id": "high_114_reconcile",
    "word": "Reconcile",
    "pos": "v.",
    "tier": "high",
    "definition": "to make compatible",
    "sentences": [
      "Bookkeepers worked late to reconcile discrepancies between online ticket sales and bank deposit slips.",
      "Philosophers have long sought to reconcile individual personal freedom with collective civic responsibility.",
      "After years of estrangement over family property, the two siblings finally met to reconcile their differences."
    ]
  },
  {
    "id": "high_115_refute",
    "word": "Refute",
    "pos": "v.",
    "tier": "high",
    "definition": "to prove wrong",
    "sentences": [
      "High-precision carbon dating of the parchment served to refute claims that the manuscript was an ancient original.",
      "During the televised debate, the scientist cited satellite temperature logs to refute her opponent's assertions.",
      "Clear medical imaging allowed doctors to refute the initial misdiagnosis within minutes."
    ]
  },
  {
    "id": "high_116_reluctant",
    "word": "Reluctant",
    "pos": "adj.",
    "tier": "high",
    "definition": "unwilling; hesitant",
    "sentences": [
      "Burned by previous software glitches, hospital nurses were reluctant to adopt the untested scheduling app.",
      "Even though the trail promised sweeping canyon views, weary hikers were reluctant to climb another steep switchback.",
      "Because winter nights remained chilly, farmers were reluctant to plant tender tomato seedlings too early."
    ]
  },
  {
    "id": "high_117_rigorous",
    "word": "Rigorous",
    "pos": "adj.",
    "tier": "high",
    "definition": "strict and thorough",
    "sentences": [
      "Every bridge cable undergoes rigorous laboratory stress testing before engineers approve it for highway construction.",
      "Medical schools maintain rigorous admission standards to ensure graduates can handle high-pressure clinical decisions.",
      "The historian applied a rigorous fact-checking method, cross-referencing each diary entry with ship manifests."
    ]
  },
  {
    "id": "high_118_robust",
    "word": "Robust",
    "pos": "adj.",
    "tier": "high",
    "definition": "strong and sturdy",
    "sentences": [
      "Built with reinforced steel joints, the expedition rover remained robust even on jagged volcanic terrain.",
      "Thanks to strong consumer exports, the region enjoyed robust manufacturing growth throughout the autumn quarter.",
      "A robust immune system recovers far more quickly from common seasonal colds."
    ]
  },
  {
    "id": "high_119_salient",
    "word": "Salient",
    "pos": "adj.",
    "tier": "high",
    "definition": "most noticeable or important",
    "sentences": [
      "Rather than summarizing every footnote, the briefing highlighted only the three most salient policy risks.",
      "When comparing both smartphones, battery endurance stood out as the single most salient difference for travelers.",
      "Good editors trim minor digressions so the essay's salient thesis shines clearly."
    ]
  },
  {
    "id": "high_120_scant",
    "word": "Scant",
    "pos": "adj.",
    "tier": "high",
    "definition": "barely enough; very little",
    "sentences": [
      "After months without rain, the mountain reservoir held scant water—barely enough to supply the village for two weeks.",
      "Archaeologists had scant written records from the bronze-age settlement, forcing them to rely on pottery shards.",
      "Despite working double shifts, the night crew received scant recognition in the company's annual newsletter."
    ]
  },
  {
    "id": "high_121_scrutinize",
    "word": "Scrutinize",
    "pos": "v.",
    "tier": "high",
    "definition": "to examine closely",
    "sentences": [
      "Before approving the merger, federal regulators will scrutinize every page of the two airlines' pricing agreements.",
      "Art authenticators used ultraviolet lamps to scrutinize the signature hidden beneath layers of aged varnish.",
      "Peer reviewers closely scrutinize experimental tables to verify that statistical tests were applied properly."
    ]
  },
  {
    "id": "high_122_skeptical",
    "word": "Skeptical",
    "pos": "adj.",
    "tier": "high",
    "definition": "doubtful; questioning",
    "sentences": [
      "Having seen similar miracle diets fail before, nutritionists remained skeptical of the pill's dramatic claims.",
      "When the forecast promised sunshine despite dark clouds overhead, hikers stayed skeptical and packed raincoats.",
      "A skeptical reader asks to see original data sources rather than trusting bold headlines alone."
    ]
  },
  {
    "id": "high_123_sporadic",
    "word": "Sporadic",
    "pos": "adj.",
    "tier": "high",
    "definition": "happening occasionally, not regularly",
    "sentences": [
      "Aside from sporadic bursts of drizzle in the morning, the outdoor music festival enjoyed dry skies all weekend.",
      "Because rural cell coverage was sporadic, text messages often arrived hours after they were sent.",
      "Attendance at the evening book club was sporadic, ranging from twelve readers one week to just two the next."
    ]
  },
  {
    "id": "high_124_stark",
    "word": "Stark",
    "pos": "adj.",
    "tier": "high",
    "definition": "sharply clear, harsh, or unmistakable",
    "secondaryDefinition": "bare, bleak, and plain (e.g. a stark landscape)",
    "sentences": [
      "Side-by-side aerial photos revealed a stark contrast between the lush protected forest and the cleared hillside.",
      "The report painted a stark picture of declining freshwater reserves across the arid southwest.",
      "Wearing a dark charcoal coat against the fresh snow created a stark visual silhouette."
    ]
  },
  {
    "id": "high_125_substantiate",
    "word": "Substantiate",
    "pos": "v.",
    "tier": "high",
    "definition": "to provide evidence for",
    "sentences": [
      "Without bank receipts or signed contracts, the plaintiff could not substantiate his claim of unpaid wages.",
      "Core ice samples from Antarctica helped climatologists substantiate theories about ancient atmospheric carbon shifts.",
      "Investigative reporters must substantiate every anonymous allegation with independent documentary proof."
    ]
  },
  {
    "id": "high_126_subtle",
    "word": "Subtle",
    "pos": "adj.",
    "tier": "high",
    "definition": "delicate; not obvious",
    "sentences": [
      "Only an experienced tea taster could detect the subtle hint of roasted almond beneath the bold bergamot flavor.",
      "A subtle shift in the character's tone hinted that she no longer trusted her longtime mentor.",
      "The photographer preferred subtle morning shadows over harsh midday sunlight."
    ]
  },
  {
    "id": "high_127_supplant",
    "word": "Supplant",
    "pos": "v.",
    "tier": "high",
    "definition": "to replace",
    "sentences": [
      "Within a decade, digital streaming platforms began to supplant physical DVD rentals in most households.",
      "Electric heat pumps are gradually starting to supplant older oil furnaces in colder northern cities.",
      "Though smartphones offer convenience, they have yet to fully supplant printed hardcover novels for bedtime reading."
    ]
  },
  {
    "id": "high_128_surreptitious",
    "word": "Surreptitious",
    "pos": "adj.",
    "tier": "high",
    "definition": "done secretly",
    "sentences": [
      "During the boring lecture, two students exchanged surreptitious glances and quietly passed a folded note under the desk.",
      "Competitors hired spies to take surreptitious photographs of the prototype vehicle inside the locked garage.",
      "The chef added a surreptitious pinch of smoked paprika while guests looked away, keeping his secret ingredient hidden."
    ]
  },
  {
    "id": "high_129_susceptible",
    "word": "Susceptible",
    "pos": "adj.",
    "tier": "high",
    "definition": "easily affected or influenced",
    "sentences": [
      "Young citrus saplings are especially susceptible to damage during sudden late-winter frosts.",
      "Without two-factor verification, simple password logins remain susceptible to automated phishing attacks.",
      "Patients recovering from surgery are more susceptible to secondary infections in crowded wards."
    ]
  },
  {
    "id": "high_130_sustain",
    "word": "Sustain",
    "pos": "v.",
    "tier": "high",
    "definition": "to keep going or support over time",
    "secondaryDefinition": "to suffer or endure (sustain an injury); to uphold (a court sustains an objection)",
    "sentences": [
      "Rich volcanic soil and steady mountain streams helped sustain thriving terraced farms for centuries.",
      "Runners eat complex carbohydrates the night before a marathon to sustain their energy past mile twenty.",
      "Without steady ticket donations, small regional theaters struggle to sustain year-round productions."
    ]
  },
  {
    "id": "high_131_synthesize",
    "word": "Synthesize",
    "pos": "v.",
    "tier": "high",
    "definition": "to combine into a whole",
    "sentences": [
      "For her capstone paper, Elena had to synthesize findings from botany, economics, and urban history into one thesis.",
      "Green plants rely on sunlight to synthesize glucose sugars from water and carbon dioxide.",
      "The skilled mediator listened to all six union representatives in order to synthesize a single compromise proposal."
    ]
  },
  {
    "id": "high_132_tacit",
    "word": "Tacit",
    "pos": "adj.",
    "tier": "high",
    "definition": "understood without being said",
    "sentences": [
      "Although no written rule forbade talking in the reading room, a tacit agreement kept every patron silent.",
      "By nodding calmly without raising objections, the board members gave their tacit approval to the budget change.",
      "Experienced jazz musicians rely on tacit cues—a raised eyebrow or slight tempo shift—to trade solos seamlessly."
    ]
  },
  {
    "id": "high_133_tangible",
    "word": "Tangible",
    "pos": "adj.",
    "tier": "high",
    "definition": "real; able to be touched or measured",
    "sentences": [
      "After months of abstract planning, the freshly paved community bike path offered tangible proof of progress.",
      "Collectors prefer owning tangible vinyl records they can hold rather than invisible digital audio files.",
      "Reduced emergency wait times gave taxpayers a tangible benefit from the hospital expansion."
    ]
  },
  {
    "id": "high_134_tenuous",
    "word": "Tenuous",
    "pos": "adj.",
    "tier": "high",
    "definition": "weak or slight",
    "sentences": [
      "Because the witness could barely recall the driver's face, prosecutors admitted their case rested on tenuous evidence.",
      "Scholars saw only a tenuous link between the two poems, noting that a single shared metaphor was likely coincidence.",
      "With food rations running low, the mountaineers maintained a tenuous grip on their high-altitude camp."
    ]
  },
  {
    "id": "high_135_thwart",
    "word": "Thwart",
    "pos": "v.",
    "tier": "high",
    "definition": "to prevent or block",
    "sentences": [
      "Updated fraud-detection filters managed to thwart thousands of unauthorized login attempts overnight.",
      "Heavy coastal fog threatened to thwart the search helicopter's plan to survey the rocky shoreline.",
      "Neighboring shopkeepers organized a petition to thwart the developer's proposal to block street parking."
    ]
  },
  {
    "id": "high_136_transient",
    "word": "Transient",
    "pos": "adj.",
    "tier": "high",
    "definition": "lasting only a short time",
    "sentences": [
      "Spring desert wildflowers are famous for their transient beauty, blooming vividly for just a few days after rainfall.",
      "Because seasonal resort towns rely on transient summer workers, local housing demand spikes in June and drops in September.",
      "Economists hoped the price surge would prove transient rather than becoming a permanent fixture."
    ]
  },
  {
    "id": "high_137_ubiquitous",
    "word": "Ubiquitous",
    "pos": "adj.",
    "tier": "high",
    "definition": "present everywhere",
    "sentences": [
      "Once rare luxury items, QR code menus became virtually ubiquitous in neighborhood restaurants within two years.",
      "Pigeons are so ubiquitous across major public squares worldwide that residents scarcely notice them anymore.",
      "Portable lithium batteries have grown ubiquitous, powering everything from earbuds to cordless drills."
    ]
  },
  {
    "id": "high_138_undermine",
    "word": "Undermine",
    "pos": "v.",
    "tier": "high",
    "definition": "to weaken gradually",
    "sentences": [
      "Contradicting safety guidelines in public can quickly undermine residents' trust in emergency officials.",
      "Constant seawater seepage began to undermine the concrete foundation of the aging seaside pier.",
      "Unverified rumors threatened to undermine months of careful peace negotiations between the two councils."
    ]
  },
  {
    "id": "high_139_underscore",
    "word": "Underscore",
    "pos": "v.",
    "tier": "high",
    "definition": "to emphasize or highlight clearly",
    "sentences": [
      "The recent power grid failure served to underscore the urgent need for updated underground transmission lines.",
      "In her closing remarks, the principal repeated the safety pledge twice to underscore how seriously the school took it.",
      "Rising floodwaters across three counties underscore the importance of restoring natural riverbank marshes."
    ]
  },
  {
    "id": "high_140_unprecedented",
    "word": "Unprecedented",
    "pos": "adj.",
    "tier": "high",
    "definition": "never done or known before",
    "sentences": [
      "Astronomers cheered when the new space telescope captured images at an unprecedented level of crystal clarity.",
      "Three consecutive weeks above 105 degrees marked an unprecedented heat wave for the coastal town.",
      "Voter turnout reached an unprecedented eighty-four percent, breaking every local record since 1920."
    ]
  },
  {
    "id": "high_141_viable",
    "word": "Viable",
    "pos": "adj.",
    "tier": "high",
    "definition": "workable; capable of succeeding",
    "sentences": [
      "With ferry docks damaged by the storm, building a temporary pontoon bridge was the only viable route to the island.",
      "Cheaper solar panels have finally turned off-grid desert farming into a financially viable business.",
      "Because two critical witnesses moved abroad, prosecutors doubted the case remained legally viable."
    ]
  },
  {
    "id": "high_142_vindicate",
    "word": "Vindicate",
    "pos": "v.",
    "tier": "high",
    "definition": "to clear of blame",
    "sentences": [
      "Newly unsealed laboratory notebooks helped vindicate the chemist, proving she had discovered the reaction years earlier.",
      "When coastal erosion spared homes built on stilts, engineers felt the storm results did much to vindicate their design.",
      "Surveillance footage from the loading dock was enough to vindicate the falsely accused delivery driver."
    ]
  },
  {
    "id": "high_143_volatile",
    "word": "Volatile",
    "pos": "adj.",
    "tier": "high",
    "definition": "likely to change suddenly",
    "sentences": [
      "Because global oil prices remain notoriously volatile, airlines often lock in fuel contracts months ahead.",
      "Chemists store the volatile solvent in chilled glass bottles so it will not evaporate or ignite.",
      "Fans worried about the coach's volatile temper, which swung unpredictably from cheerful praise to furious outbursts."
    ]
  },
  {
    "id": "medium_1_abrupt",
    "word": "Abrupt",
    "pos": "adj.",
    "tier": "medium",
    "definition": "sudden and unexpected",
    "sentences": [
      "Midway through the lively press conference, the spokesperson made an abrupt departure without taking a single follow-up question.",
      "Drivers braked sharply when the winding coastal highway came to an abrupt end at a washed-out wooden bridge.",
      "After months of mild autumn weather, an abrupt cold snap froze every pond in the valley overnight."
    ]
  },
  {
    "id": "medium_2_accentuate",
    "word": "Accentuate",
    "pos": "v.",
    "tier": "medium",
    "definition": "to make more noticeable or prominent",
    "sentences": [
      "The gallery curator hung pale linen drapes behind the bronze sculpture to accentuate its sharp geometric shadows.",
      "High-contrast typography helped accentuate the warning labels on the redesigned medicine bottles.",
      "Rather than hiding the oak beams, the architect used warm spotlights to accentuate the ceiling's craftsmanship."
    ]
  },
  {
    "id": "medium_3_adhere",
    "word": "Adhere",
    "pos": "v.",
    "tier": "medium",
    "definition": "to follow or stick to",
    "sentences": [
      "Every technician in the cleanroom must strictly adhere to sterilization procedures before touching the optical lenses.",
      "To prevent mold from peeling the wallpaper, contractors verified that the eco-friendly paste would adhere firmly to plaster.",
      "The hiking club expects all volunteers to adhere to marked trails so fragile alpine meadows remain undisturbed."
    ]
  },
  {
    "id": "medium_4_adorn",
    "word": "Adorn",
    "pos": "v.",
    "tier": "medium",
    "definition": "to decorate or enhance",
    "sentences": [
      "Intricate ceramic tiles painted with botanical motifs adorn the vaulted entryway of the historic train station.",
      "Students wove bright marigold garlands to adorn the courtyard pillars before the autumn festival began.",
      "Hand-carved brass medallions adorn the heavy oak doors of the civic library."
    ]
  },
  {
    "id": "medium_5_aesthetic",
    "word": "Aesthetic",
    "pos": "adj.",
    "tier": "medium",
    "definition": "concerned with beauty",
    "sentences": [
      "Beyond mere structural durability, the bridge designer prioritized aesthetic harmony with the surrounding sandstone cliffs.",
      "Minimalist packaging gave the ceramic tea canisters an understated aesthetic appeal that stood out on crowded shelves.",
      "Art historians praised the pavilion's aesthetic balance of weathered cedar timber and translucent glass."
    ]
  },
  {
    "id": "medium_6_affinity",
    "word": "Affinity",
    "pos": "n.",
    "tier": "medium",
    "definition": "a natural liking",
    "sentences": [
      "Even as a young child sorting pebbles by color, Maya showed a strong affinity for geological classification.",
      "Because both composers drew inspiration from Appalachian folk ballads, their chamber pieces share a natural stylistic affinity.",
      "Volunteers at the marine sanctuary often develop a deep affinity for sea otters after months of rehabilitation work."
    ]
  },
  {
    "id": "medium_7_aggravate",
    "word": "Aggravate",
    "pos": "v.",
    "tier": "medium",
    "definition": "to make worse; to irritate",
    "sentences": [
      "Ignoring the hairline crack in the dam will only aggravate seepage as spring snowmelt swells the reservoir.",
      "Late-night construction noise continued to aggravate neighbors who had already filed three formal complaints.",
      "Running on concrete sidewalks can aggravate an unhealed ankle sprain and double the recovery time."
    ]
  },
  {
    "id": "medium_8_altruistic",
    "word": "Altruistic",
    "pos": "adj.",
    "tier": "medium",
    "definition": "selflessly concerned for others",
    "sentences": [
      "Without seeking publicity or tax deductions, the retired surgeon made an altruistic donation to fund rural pediatric clinics.",
      "Biologists observed altruistic behavior when sentinel meerkats risked capture to warn the colony of circling hawks.",
      "Her altruistic decision to mentor first-generation college applicants every weekend sprang solely from gratitude for her own teachers."
    ]
  },
  {
    "id": "medium_9_ambivalence",
    "word": "Ambivalence",
    "pos": "n.",
    "tier": "medium",
    "definition": "having mixed feelings",
    "sentences": [
      "Workers expressed understandable ambivalence toward automation, welcoming safer conditions while fearing job reductions.",
      "In her diary, the novelist voiced deep ambivalence about fame, craving literary recognition yet resenting constant interviews.",
      "Voters' ambivalence toward the transit bond—supporting cleaner buses yet dreading higher property taxes—made the election tight."
    ]
  },
  {
    "id": "medium_10_amenable",
    "word": "Amenable",
    "pos": "adj.",
    "tier": "medium",
    "definition": "open and willing to cooperate",
    "sentences": [
      "Once engineers demonstrated that wider bike lanes would not slow deliveries, shopkeepers grew amenable to the street redesign.",
      "Unlike her inflexible predecessor, the new dean proved amenable to faculty suggestions for interdisciplinary seminars.",
      "Exhausted after weeks of stalemate, both union and management negotiators became amenable to binding arbitration."
    ]
  },
  {
    "id": "medium_11_animosity",
    "word": "Animosity",
    "pos": "n.",
    "tier": "medium",
    "definition": "strong dislike or hostility",
    "sentences": [
      "Years of bitter water-rights lawsuits created lasting animosity between upstream orchard owners and downstream towns.",
      "Although rivals on the debate floor, the two senators avoided personal animosity and often dined together afterward.",
      "Community dialogues helped ease lingering animosity between long-time residents and newcomers after the rezoning vote."
    ]
  },
  {
    "id": "medium_12_antecedent",
    "word": "Antecedent",
    "pos": "n.",
    "tier": "medium",
    "definition": "something that came before",
    "sentences": [
      "Scholars traced the modern detective novel's clearest antecedent to nineteenth-century newspaper crime serials.",
      "Rising housing debt served as a direct economic antecedent to the steep drop in consumer spending two years later.",
      "Botanists discovered a fossilized fern that appears to be an evolutionary antecedent of several highland species."
    ]
  },
  {
    "id": "medium_13_apathetic",
    "word": "Apathetic",
    "pos": "adj.",
    "tier": "medium",
    "definition": "showing no interest or concern",
    "sentences": [
      "Turnout dropped below twelve percent because disillusioned residents had grown apathetic toward municipal elections.",
      "Even when promised extra recess, the exhausted middle schoolers remained apathetic about organizing a spring field day.",
      "Rather than facing an apathetic audience staring at phones, the violinist was delighted to see every listener leaning forward."
    ]
  },
  {
    "id": "medium_14_assuage",
    "word": "Assuage",
    "pos": "v.",
    "tier": "medium",
    "definition": "to ease or soothe",
    "sentences": [
      "Free tutoring sessions and extended office hours helped assuage freshmen's anxiety before midterms.",
      "Publishing independent air-quality readings each morning did much to assuage residents' fears after the refinery leak.",
      "Nothing could fully assuage the farmer's disappointment after hail flattened half his wheat harvest."
    ]
  },
  {
    "id": "medium_15_attrition",
    "word": "Attrition",
    "pos": "n.",
    "tier": "medium",
    "definition": "gradual wearing down or reduction",
    "sentences": [
      "Instead of laying off clerks abruptly, the postal agency reduced payroll gradually through natural retirement and attrition.",
      "Constant sandstorms caused severe mechanical attrition on the rover's wheel bearings weeks ahead of schedule.",
      "By the final semester of the rigorous conservatory program, student attrition had narrowed the cohort from forty to eighteen."
    ]
  },
  {
    "id": "medium_16_atypical",
    "word": "Atypical",
    "pos": "adj.",
    "tier": "medium",
    "definition": "not typical; unusual",
    "sentences": [
      "Migrating monarchs spotted in November marked an atypical late-season sighting for the northern coastal station.",
      "While most volcanic rocks in the basin are dark basalt, this pale quartz formation is strikingly atypical for the region.",
      "Her calm demeanor during the emergency landing was atypical of someone terrified of flying."
    ]
  },
  {
    "id": "medium_17_augment",
    "word": "Augment",
    "pos": "v.",
    "tier": "medium",
    "definition": "to increase or add to",
    "sentences": [
      "To augment declining groundwater supplies during dry summers, the city built two rainwater-capture basins.",
      "Many freelance illustrators teach evening community classes to augment their unpredictable commission income.",
      "Clinicians added low-dose physical therapy to augment standard medication and speed joint mobility."
    ]
  },
  {
    "id": "medium_18_buttress",
    "word": "Buttress",
    "pos": "v.",
    "tier": "medium",
    "definition": "to strengthen or defend",
    "sentences": [
      "Archival shipping receipts helped buttress the historian's claim that spice merchants bypassed the taxed strait.",
      "Crews drove steel pilings deep into the riverbank to buttress the aging masonry levee before flood season.",
      "Independent replications from four labs served to buttress the biologist's controversial cellular model."
    ]
  },
  {
    "id": "medium_19_cling",
    "word": "Cling",
    "pos": "v.",
    "tier": "medium",
    "definition": "to stick to",
    "sentences": [
      "Thick morning mist continued to cling to the cedar ridges long after the valley floor warmed in sunlight.",
      "Even after electronic spreadsheets modernized accounting, veteran bookkeepers continued to cling to their handwritten ledgers.",
      "Static electricity caused stray linen threads to cling stubbornly to the tailor's wool coat."
    ]
  },
  {
    "id": "medium_20_cohesive",
    "word": "Cohesive",
    "pos": "adj.",
    "tier": "medium",
    "definition": "sticking together as a whole",
    "sentences": [
      "Though written by six different journalists, the investigative series reads like a cohesive narrative thanks to tight editing.",
      "Shared preseason training in the mountains forged the disparate rookies into a remarkably cohesive defensive unit.",
      "Without a clear central theme, the student's montage felt fragmented rather than cohesive."
    ]
  },
  {
    "id": "medium_21_commonplace",
    "word": "Commonplace",
    "pos": "adj.",
    "tier": "medium",
    "definition": "usual; ordinary",
    "sentences": [
      "Pocket calculators, once priced like luxury watches, became commonplace desk tools in schools within a single decade.",
      "Foggy mornings are so commonplace along the Oregon coast that locals rarely adjust outdoor festival schedules for mist.",
      "What seemed like science fiction fifty years ago—video calls across oceans—is now utterly commonplace."
    ]
  },
  {
    "id": "medium_22_compliance",
    "word": "Compliance",
    "pos": "n.",
    "tier": "medium",
    "definition": "following a rule or command",
    "sentences": [
      "Annual fire inspections verify every restaurant's full compliance with kitchen ventilation and exit regulations.",
      "Because clear digital reminders simplified filing, taxpayer compliance rose sharply during the pilot program.",
      "Nonprofit hospitals risk losing state grants if audits reveal gaps in safety compliance."
    ]
  },
  {
    "id": "medium_23_component",
    "word": "Component",
    "pos": "n.",
    "tier": "medium",
    "definition": "a part of a whole",
    "sentences": [
      "Each glass lens is an essential optical component inside the observatory's wide-field camera.",
      "Peer review remains a vital component of scientific publishing, catching flawed assumptions before print.",
      "When a single copper relay failed, engineers replaced the damaged component within fifteen minutes."
    ]
  },
  {
    "id": "medium_24_conceal",
    "word": "Conceal",
    "pos": "v.",
    "tier": "medium",
    "definition": "to hide",
    "sentences": [
      "Dense bamboo hedges encircle the courtyard to conceal the utility transformers from garden visitors.",
      "Despite wearing oversized sunglasses, the actor could barely conceal his excitement upon seeing fans gathered outside.",
      "Opaque lacquer boxes were crafted to conceal precious silk scrolls from humid coastal air and prying eyes."
    ]
  },
  {
    "id": "medium_25_conflate",
    "word": "Conflate",
    "pos": "v.",
    "tier": "medium",
    "definition": "to merge two things into one",
    "sentences": [
      "Economists warned commentators not to conflate temporary supply bottlenecks with permanent industrial decline.",
      "Because the two medieval kings shared a first name, careless chroniclers often conflate their military campaigns.",
      "Readers sometimes conflate the unreliable narrator's prejudices with the novelist's own personal beliefs."
    ]
  },
  {
    "id": "medium_26_conform",
    "word": "Conform",
    "pos": "v.",
    "tier": "medium",
    "definition": "to obey or comply with",
    "sentences": [
      "Every residential porch in the historic district must conform to nineteenth-century timber proportions.",
      "New electrical plugs were redesigned to conform to updated international voltage and grounding standards.",
      "Rather than pressure apprentices to conform to a rigid house style, the pottery master encouraged wild experimentation."
    ]
  },
  {
    "id": "medium_27_contingent",
    "word": "Contingent",
    "pos": "adj.",
    "tier": "medium",
    "definition": "dependent on",
    "sentences": [
      "Approval of the wildlife corridor remains contingent on securing easements from three neighboring ranch owners.",
      "Because scholarship renewal is contingent upon completing lab hours, pre-med students prioritized bench work.",
      "Outdoor symphony concerts are always contingent on clear evening skies and calm winds."
    ]
  },
  {
    "id": "medium_28_contrived",
    "word": "Contrived",
    "pos": "adj.",
    "tier": "medium",
    "definition": "artificial; forced",
    "sentences": [
      "Critics felt the sitcom's sudden millionaire inheritance twist seemed artificial and contrived rather than earned.",
      "Because the dialogue sounded overly scripted and contrived, theatergoers struggled to believe the characters' romance.",
      "To avoid contrived plot coincidences, the mystery writer spent months checking real train timetables."
    ]
  },
  {
    "id": "medium_29_conventional",
    "word": "Conventional",
    "pos": "adj.",
    "tier": "medium",
    "definition": "traditional; ordinary",
    "sentences": [
      "Instead of following conventional brick-and-mortar layouts, the bookstore placed its cafe inside a glass conservatory.",
      "Early critics dismissed jazz harmonies because they broke away from conventional European conservatory rules.",
      "While conventional wisdom once recommended resting sprains for weeks, physical therapists now favor guided motion."
    ]
  },
  {
    "id": "medium_30_copious",
    "word": "Copious",
    "pos": "adj.",
    "tier": "medium",
    "definition": "abundant",
    "sentences": [
      "The botanist filled twelve leather notebooks with copious pencil sketches of highland orchids and soil notes.",
      "After weeks of heavy spring rain, copious snowmelt poured through the canyon spillways.",
      "Reviewers praised the biography's copious archival citations, which backed up every anecdote with primary letters."
    ]
  },
  {
    "id": "medium_31_cordial",
    "word": "Cordial",
    "pos": "adj.",
    "tier": "medium",
    "definition": "warm and friendly",
    "sentences": [
      "Despite sharp policy differences during the campaign, the outgoing and incoming mayors maintained a cordial handover.",
      "The innkeeper greeted soaked travelers with a cordial smile, dry towels, and hot ginger tea.",
      "Even when negotiating tough licensing fees, both publishing houses kept their correspondence polite and cordial."
    ]
  },
  {
    "id": "medium_32_counterintuitive",
    "word": "Counterintuitive",
    "pos": "adj.",
    "tier": "medium",
    "definition": "contrary to what you'd expect",
    "sentences": [
      "Lowering speed limits actually shortened rush-hour commutes, a counterintuitive finding caused by smoother traffic merging.",
      "Adding small amounts of salt to dark chocolate enhances sweetness in a delightfully counterintuitive way.",
      "Astronomers found it counterintuitive that the planet closest to the star had cooler poles than its outer neighbor."
    ]
  },
  {
    "id": "medium_33_culminate",
    "word": "Culminate",
    "pos": "v.",
    "tier": "medium",
    "definition": "to reach a final high point",
    "sentences": [
      "Months of late-night robotics prototyping will culminate in Friday's regional arena qualification match.",
      "The violinist's world tour is scheduled to culminate with a sold-out performance at Carnegie Hall.",
      "Years of coastal marsh restoration began to culminate in the return of nesting herons last spring."
    ]
  },
  {
    "id": "medium_34_curtail",
    "word": "Curtail",
    "pos": "v.",
    "tier": "medium",
    "definition": "to cut short or reduce",
    "sentences": [
      "Severe drought forced water utilities to curtail daytime lawn irrigation across fourteen suburbs.",
      "Rising printing costs led the quarterly magazine to curtail its travel section from twenty pages to eight.",
      "City ordinances aim to curtail late-night freight idling near residential apartment blocks."
    ]
  },
  {
    "id": "medium_35_cynical",
    "word": "Cynical",
    "pos": "adj.",
    "tier": "medium",
    "definition": "distrustful of others' motives",
    "sentences": [
      "Having watched three promised park renovations stall, neighborhood activists grew cynical about campaign pledges.",
      "Her cynical assumption that every volunteer sought free publicity proved wrong when donors stayed anonymous.",
      "Behind the detective's cynical exterior lay a genuine compassion for overlooked witnesses."
    ]
  },
  {
    "id": "medium_36_daunting",
    "word": "Daunting",
    "pos": "adj.",
    "tier": "medium",
    "definition": "intimidating",
    "sentences": [
      "Translating four thousand pages of faded maritime logbooks looked like a daunting task for one summer intern.",
      "Even seasoned mountaineers respect the daunting vertical ice wall guarding the summit ridge.",
      "Breaking the daunting calculus syllabus into daily fifteen-minute drills helped nervous students build confidence."
    ]
  },
  {
    "id": "medium_37_deceptive",
    "word": "Deceptive",
    "pos": "adj.",
    "tier": "medium",
    "definition": "misleading",
    "sentences": [
      "Calm turquoise surface waters near the reef proved deceptive, hiding powerful cross-currents just below.",
      "Regulators fined the supplement brand for deceptive packaging that implied clinical approval where none existed.",
      "From across the valley, the clear desert air created a deceptive sense of distance, making miles look like blocks."
    ]
  },
  {
    "id": "medium_38_decouple",
    "word": "Decouple",
    "pos": "v.",
    "tier": "medium",
    "definition": "to separate",
    "sentences": [
      "Clean-energy planners aim to decouple industrial manufacturing growth from rising carbon emissions.",
      "Engineers installed shock-absorbing springs to decouple the sensitive telescope mirror from ground vibrations.",
      "By changing payroll schedules, the firm managed to decouple quarterly bonuses from volatile stock swings."
    ]
  },
  {
    "id": "medium_39_deference",
    "word": "Deference",
    "pos": "n.",
    "tier": "medium",
    "definition": "respectful submission",
    "sentences": [
      "Out of deference to the elderly woodworker's forty years of experience, apprentices waited silently before speaking.",
      "In many courtrooms, attorneys rise and address the bench as 'Your Honor' as a traditional gesture of deference.",
      "Reviewers noted that the junior coauthor wrote with excessive deference toward senior scholars, hesitating to challenge errors."
    ]
  },
  {
    "id": "medium_40_delegate",
    "word": "Delegate",
    "pos": "n.",
    "tier": "medium",
    "definition": "a representative",
    "sentences": [
      "Each regional chapter elected one voting delegate to represent its teachers at the national convention.",
      "Unable to attend the summit in Geneva, the prime minister sent her deputy as an official delegate.",
      "As the youngest delegate on the trade council, Priya carefully recorded every amendment before casting her ballot."
    ]
  },
  {
    "id": "medium_41_deplete",
    "word": "Deplete",
    "pos": "v.",
    "tier": "medium",
    "definition": "to use up; to empty",
    "sentences": [
      "Overpumping from deep irrigation wells can deplete ancient underground aquifers far faster than rainfall refills them.",
      "Continuous wildflower harvesting threatened to deplete native clover beds relied upon by local honeybees.",
      "Running a power-hungry GPS tracker all afternoon will quickly deplete a hiker's smartphone battery."
    ]
  },
  {
    "id": "medium_42_didactic",
    "word": "Didactic",
    "pos": "adj.",
    "tier": "medium",
    "definition": "intended to teach or instruct",
    "sentences": [
      "Unlike playful fairy tales, the nineteenth-century children's reader adopted a stern, didactic tone designed to teach thrift.",
      "Some theatergoers felt the third act became overly didactic, reading more like a civics lecture than natural drama.",
      "Medieval stained-glass windows served a didactic purpose, illustrating parables for congregations who could not read Latin."
    ]
  },
  {
    "id": "medium_43_discord",
    "word": "Discord",
    "pos": "n.",
    "tier": "medium",
    "definition": "disagreement; conflict",
    "sentences": [
      "Disagreements over backstage lighting budgets sowed brief discord among the theater's normally united directors.",
      "An out-of-tune cello introduced jarring discord into the string quartet's rehearsal.",
      "To resolve discord on the editorial board, the publisher introduced transparent criteria for selecting cover stories."
    ]
  },
  {
    "id": "medium_44_disdain",
    "word": "Disdain",
    "pos": "n.",
    "tier": "medium",
    "definition": "contempt; scorn",
    "sentences": [
      "The classical pastry chef looked with thinly veiled disdain at prepackaged frozen pie crusts.",
      "Critics noted that the aristocrat spoke of manual trades with cold disdain, dismissing carpenters as mere laborers.",
      "Rather than treating beginner questions with disdain, the astronomy professor welcomed every curious inquiry."
    ]
  },
  {
    "id": "medium_45_disorient",
    "word": "Disorient",
    "pos": "v.",
    "tier": "medium",
    "definition": "to make someone feel confused",
    "sentences": [
      "Sudden whiteout blizzards on the tundra can disorient even experienced sled dogs within minutes.",
      "Switching abruptly between mirror-image museum wings tended to disorient first-time visitors searching for the exit.",
      "Jet lag and unfamiliar street signs combined to disorient the traveler on his first evening in Kyoto."
    ]
  },
  {
    "id": "medium_46_disperse",
    "word": "Disperse",
    "pos": "v.",
    "tier": "medium",
    "definition": "to spread out",
    "sentences": [
      "Gentle afternoon breezes helped disperse morning woodsmoke trapped inside the steep mountain valley.",
      "Once the fireworks finale ended, ushers opened six wide gates so crowds could disperse safely toward transit stations.",
      "Milkweed pods split open in October winds to disperse silky seeds across neighboring meadows."
    ]
  },
  {
    "id": "medium_47_dispute",
    "word": "Dispute",
    "pos": "v.",
    "tier": "medium",
    "definition": "to disagree with; to challenge",
    "sentences": [
      "Two neighboring towns continue to dispute the exact boundary marker along the shifting river bend.",
      "While reviewers praised the biography's prose, several historians dispute its claim about the treaty's secret author.",
      "Even fierce rivals rarely dispute the physicist's mathematical elegance, focusing instead on experimental cost."
    ]
  },
  {
    "id": "medium_48_disseminate",
    "word": "Disseminate",
    "pos": "v.",
    "tier": "medium",
    "definition": "to spread widely",
    "sentences": [
      "Mobile weather alerts help emergency agencies disseminate tornado warnings across rural counties within seconds.",
      "Public libraries were founded to disseminate scientific and literary knowledge freely to working citizens.",
      "Open-access journals allow marine researchers to disseminate coral-bleaching datasets worldwide without paywalls."
    ]
  },
  {
    "id": "medium_49_divisive",
    "word": "Divisive",
    "pos": "adj.",
    "tier": "medium",
    "definition": "causing disagreement or division",
    "sentences": [
      "Closing the downtown plaza to cars became the city's most divisive ballot question in decades, splitting merchants and cyclists.",
      "Editorial writers urged the new principal to avoid divisive rhetoric and rebuild unity among parent groups.",
      "Though intended as a routine rule update, the dress-code memo sparked a deeply divisive campus debate."
    ]
  },
  {
    "id": "medium_50_dubious",
    "word": "Dubious",
    "pos": "adj.",
    "tier": "medium",
    "definition": "doubtful; questionable",
    "sentences": [
      "Consumers remained rightly dubious about the mail-order lotion that claimed to erase wrinkles in twenty-four hours.",
      "Geologists viewed the treasure map's dubious coordinates with skepticism because no harbor matched the drawing.",
      "Achieving a billion-dollar valuation without any paying customers earned the startup a dubious reputation."
    ]
  },
  {
    "id": "medium_51_earnest",
    "word": "Earnest",
    "pos": "adj.",
    "tier": "medium",
    "definition": "sincere",
    "sentences": [
      "Though her voice trembled slightly, the eighth grader made an earnest plea to keep the neighborhood pool open.",
      "Auditors respected the new treasurer's earnest effort to untangle ten years of sloppy receipts.",
      "Unlike sarcastic stand-up routines, the folk singer's ballads carried an earnest warmth that hushed the noisy room."
    ]
  },
  {
    "id": "medium_52_eccentric",
    "word": "Eccentric",
    "pos": "adj.",
    "tier": "medium",
    "definition": "unconventional; odd",
    "sentences": [
      "Known as an eccentric inventor, the watchmaker kept thirty ticking cuckoo clocks synchronized inside his greenhouse.",
      "Neighbors fondly tolerated the botanist's eccentric habit of wearing tweed suits while tending heirloom pumpkins.",
      "Beneath the detective's eccentric obsession with matching colored pencils lay a razor-sharp analytical mind."
    ]
  },
  {
    "id": "medium_53_eclipse",
    "word": "Eclipse",
    "pos": "v.",
    "tier": "medium",
    "definition": "to outshine or overshadow",
    "sentences": [
      "Her breathtaking marathon finish seemed to eclipse every earlier track record set at the stadium.",
      "Rapid streaming adoption threatened to eclipse physical DVD rentals within just five holiday seasons.",
      "Although the younger painter's bold murals briefly drew the spotlight, they never managed to eclipse her mentor's quiet reputation."
    ]
  },
  {
    "id": "medium_54_empathy",
    "word": "Empathy",
    "pos": "n.",
    "tier": "medium",
    "definition": "sharing another's feelings",
    "sentences": [
      "Reading first-person letters from nineteenth-century nurses deepened the medical students' empathy for wartime patients.",
      "Effective mediators listen with genuine empathy, acknowledging each family's stress before proposing compromises.",
      "Observing chimpanzees comfort distressed troop members prompted researchers to study animal empathy more closely."
    ]
  },
  {
    "id": "medium_55_emulate",
    "word": "Emulate",
    "pos": "v.",
    "tier": "medium",
    "definition": "to imitate in order to match",
    "sentences": [
      "Young jazz trumpeters spent hours replaying vintage vinyl records trying to emulate Miles Davis's phrasing.",
      "Regional bike-share programs sought to emulate Copenhagen's protected intersection lanes after seeing accident rates drop.",
      "Rather than merely try to emulate her sister's painting style, Maya invented her own textured palette."
    ]
  },
  {
    "id": "medium_56_encompass",
    "word": "Encompass",
    "pos": "v.",
    "tier": "medium",
    "definition": "to include or surround",
    "sentences": [
      "Next year's expanded ecology curriculum will encompass coastal wetlands, urban heat islands, and watershed policy.",
      "The national monument's new boundary lines encompass three ancient cliff dwellings previously left unprotected.",
      "Few single textbooks can successfully encompass both classical thermodynamics and modern statistical mechanics."
    ]
  },
  {
    "id": "medium_57_endure",
    "word": "Endure",
    "pos": "v.",
    "tier": "medium",
    "definition": "to continue; to last",
    "sentences": [
      "Granite aqueducts built by Roman engineers have managed to endure earthquakes and floods for nearly two millennia.",
      "Arctic foxes must endure subzero gales for months while hunting beneath thick snowpack.",
      "Although pop trends fade within seasons, finely crafted wooden furniture can endure across generations."
    ]
  },
  {
    "id": "medium_58_engulf",
    "word": "Engulf",
    "pos": "v.",
    "tier": "medium",
    "definition": "to surround or cover completely",
    "sentences": [
      "Thick gray sea fog rolled past the headland to engulf the harbor lighthouse in less than ten minutes.",
      "Without firebreaks carved along the ridge, dry brushfires can quickly engulf neighboring timber cabins.",
      "Loud applause threatened to engulf the shy playwright as she walked onto the stage."
    ]
  },
  {
    "id": "medium_59_enigmatic",
    "word": "Enigmatic",
    "pos": "adj.",
    "tier": "medium",
    "definition": "mysterious; puzzling",
    "sentences": [
      "Archaeologists puzzled for decades over the enigmatic stone spheres carved without tools on the remote island.",
      "With a brief, enigmatic smile, the chess grandmaster refused to explain why he sacrificed his queen on move twelve.",
      "Readers debated the novel's enigmatic final paragraph, which left the protagonist's fate deliberately unresolved."
    ]
  },
  {
    "id": "medium_60_entrench",
    "word": "Entrench",
    "pos": "v.",
    "tier": "medium",
    "definition": "to establish firmly",
    "sentences": [
      "Subsidizing outdated coal plants would only entrench high-emission infrastructure for another generation.",
      "Early search-engine habits helped entrench keyboard shortcuts as everyday computing reflexes.",
      "Critics feared that strict tracking tests in third grade might entrench unfair academic stereotypes."
    ]
  },
  {
    "id": "medium_61_epitomize",
    "word": "Epitomize",
    "pos": "v.",
    "tier": "medium",
    "definition": "to be a perfect example of",
    "sentences": [
      "With its soaring glass atrium and reclaimed steel trusses, the train hall came to epitomize civic optimism.",
      "Quiet generosity and tireless mentorship epitomize everything colleagues admire about Dr. Patel.",
      "To many historians, the hand-cranked printing press seems to epitomize the rapid spread of Renaissance scholarship."
    ]
  },
  {
    "id": "medium_62_exemplify",
    "word": "Exemplify",
    "pos": "v.",
    "tier": "medium",
    "definition": "to demonstrate by example",
    "sentences": [
      "Hand-stitched leather saddles from the workshop exemplify the region's centuries-old equestrian craft.",
      "Three landmark court rulings exemplify how privacy statutes adapted to encrypted mobile messaging.",
      "Careful field sketches in Darwin's notebooks exemplify the patient observation behind evolutionary theory."
    ]
  },
  {
    "id": "medium_63_exploit",
    "word": "Exploit",
    "pos": "v.",
    "tier": "medium",
    "definition": "to make full use of; to take advantage of",
    "sentences": [
      "Clever sailing captains learned to exploit predictable seasonal trade winds to cut weeks off transoceanic voyages.",
      "Labor inspectors fined the subcontractor for attempting to exploit seasonal pickers with unpaid overtime.",
      "Software patches were rushed out overnight so hackers could not exploit the newly discovered router bug."
    ]
  },
  {
    "id": "medium_64_expound",
    "word": "Expound",
    "pos": "v.",
    "tier": "medium",
    "definition": "to explain in detail",
    "sentences": [
      "During the two-hour seminar, the constitutional scholar took time to expound her theory of federalism step by step.",
      "Asked about tidal ecosystems, the marine biologist paused to expound how kelp forests shelter juvenile rockfish.",
      "In clear, patient chapters, the cookbook pauses to expound the chemistry of sourdough fermentation."
    ]
  },
  {
    "id": "medium_65_extraneous",
    "word": "Extraneous",
    "pos": "adj.",
    "tier": "medium",
    "definition": "irrelevant",
    "sentences": [
      "Strict editors trimmed forty pages of extraneous travel anecdotes so the biography's core narrative moved briskly.",
      "Soundproof booths block extraneous street rumble while acoustic engineers test microphone clarity.",
      "When solving word problems, students must ignore extraneous numbers that play no role in the equation."
    ]
  },
  {
    "id": "medium_66_fabricate",
    "word": "Fabricate",
    "pos": "v.",
    "tier": "medium",
    "definition": "to invent or make up",
    "sentences": [
      "Investigative reporters uncovered leaked emails proving the lab technician chose to fabricate safety test scores.",
      "Using precision laser cutters, aerospace machinists fabricate titanium brackets accurate to fractions of a millimeter.",
      "Caught without homework, the nervous student tried to fabricate an elaborate story about a power outage."
    ]
  },
  {
    "id": "medium_67_faint",
    "word": "Faint",
    "pos": "adj.",
    "tier": "medium",
    "definition": "weak; barely perceptible",
    "sentences": [
      "Only a faint trace of lavender remained inside the antique cedar chest after fifty years.",
      "Stargazers drove far from city streetlights to spot the faint glow of the comet's dusty tail.",
      "Through thick stone walls, guards heard a faint tapping coming from the basement pipe."
    ]
  },
  {
    "id": "medium_68_fervent",
    "word": "Fervent",
    "pos": "adj.",
    "tier": "medium",
    "definition": "intensely passionate",
    "sentences": [
      "Even in pouring sleet, the team's fervent supporters packed the bleachers and chanted until the final whistle.",
      "A fervent advocate for urban literacy, Maya spent twenty summers organizing free mobile bookmobiles.",
      "In his diary, the young composer expressed a fervent wish to hear his symphony performed in Vienna."
    ]
  },
  {
    "id": "medium_69_fickle",
    "word": "Fickle",
    "pos": "adj.",
    "tier": "medium",
    "definition": "changing often; unreliable",
    "sentences": [
      "Mountain weather is notoriously fickle, shifting from warm sunshine to freezing hail within twenty minutes.",
      "Because consumer fashion tastes are notoriously fickle, boutique buyers order small seasonal batches.",
      "Pop critics warned bands not to rely on fickle social-media trends for lasting touring careers."
    ]
  },
  {
    "id": "medium_70_foretell",
    "word": "Foretell",
    "pos": "v.",
    "tier": "medium",
    "definition": "to predict the future",
    "sentences": [
      "Ancient astronomers tracked lunar eclipses carefully, learning to foretell alignments years in advance.",
      "No single economic indicator can reliably foretell the exact month a housing boom will cool.",
      "Darkening green clouds and sudden barometric drops often foretell severe prairie hailstorms."
    ]
  },
  {
    "id": "medium_71_fortuitous",
    "word": "Fortuitous",
    "pos": "adj.",
    "tier": "medium",
    "definition": "happening by lucky chance",
    "sentences": [
      "A fortuitous flight delay put the two rival researchers at the same airport gate, sparking a brilliant collaboration.",
      "While digging a garden trench, workers made a fortuitous discovery of intact Roman mosaic tiles.",
      "Rain arriving just before the fire reached the orchard proved a fortuitous stroke of luck for growers."
    ]
  },
  {
    "id": "medium_72_frugal",
    "word": "Frugal",
    "pos": "adj.",
    "tier": "medium",
    "definition": "thrifty; careful with money",
    "sentences": [
      "By repairing broken appliances and cooking staple meals at home, the frugal couple paid off their mortgage years early.",
      "Because frugal travelers want their budgets to stretch further, they often book off-season train passes and pack light carry-ons.",
      "Though now wealthy, the founder kept frugal office habits, printing drafts on the backs of scrap paper."
    ]
  },
  {
    "id": "medium_73_fruitless",
    "word": "Fruitless",
    "pos": "adj.",
    "tier": "medium",
    "definition": "unsuccessful",
    "sentences": [
      "After six fruitless weeks scouring the flooded canyon with sonar, rescue divers suspended the search for the sunken bell.",
      "Argument over who broke the beaker proved fruitless once everyone saw the cracked shelf bracket.",
      "Months of fruitless negotiations convinced the two museums to drop the joint loan agreement."
    ]
  },
  {
    "id": "medium_74_futile",
    "word": "Futile",
    "pos": "adj.",
    "tier": "medium",
    "definition": "pointless; without result",
    "sentences": [
      "Bailing water from the rowboat with a paper cup proved utterly futile as waves spilled over the bow.",
      "Security experts warned that banning a single meme page is futile once files spread across encrypted mirrors.",
      "Realizing further persuasion was futile, the mediator adjourned the deadlocked session until Monday."
    ]
  },
  {
    "id": "medium_75_grapple",
    "word": "Grapple",
    "pos": "v.",
    "tier": "medium",
    "definition": "to struggle to solve or deal with",
    "sentences": [
      "Coastal mayors must grapple with rising king tides while maintaining vital harbor roads and sewage lines.",
      "Throughout the novel's second half, the protagonist continues to grapple with guilt over her sister's departure.",
      "Even advanced climate models still grapple with predicting how microscopic cloud droplets reflect sunlight."
    ]
  },
  {
    "id": "medium_76_gratuitous",
    "word": "Gratuitous",
    "pos": "adj.",
    "tier": "medium",
    "definition": "unnecessary; unjustified",
    "sentences": [
      "Film reviewers complained that the unnecessary car explosion felt like gratuitous spectacle in a quiet family drama.",
      "Editors cut the columnist's gratuitous insult, keeping only his substantive critique of the tax bill.",
      "Adding blinking neon borders to the tax form seemed like a gratuitous distraction rather than helpful design."
    ]
  },
  {
    "id": "medium_77_gregarious",
    "word": "Gregarious",
    "pos": "adj.",
    "tier": "medium",
    "definition": "sociable",
    "sentences": [
      "By nature a gregarious host, Uncle Luis turned every Sunday supper into a twenty-person neighborhood gathering.",
      "Unlike solitary snow leopards, dolphins are intensely gregarious mammals that hunt and travel in vocal pods.",
      "Her gregarious energy made her the ideal ambassador to welcome nervous incoming transfer students."
    ]
  },
  {
    "id": "medium_78_haphazard",
    "word": "Haphazard",
    "pos": "adj.",
    "tier": "medium",
    "definition": "lacking a plan",
    "sentences": [
      "Tools were piled in such haphazard heaps across the shed that finding a screwdriver took half an hour.",
      "Critics noted that the city's haphazard early zoning placed noisy steel mills directly beside elementary schools.",
      "Rather than rely on haphazard guessing, the chemist tested each solvent concentration in strict numerical order."
    ]
  },
  {
    "id": "medium_79_hasty",
    "word": "Hasty",
    "pos": "adj.",
    "tier": "medium",
    "definition": "done quickly",
    "sentences": [
      "A hasty glance at the departure board caused travelers to board the wrong regional train.",
      "Board members cautioned against making a hasty hiring decision before checking every candidate's references.",
      "Even a hasty sketch on a cafe napkin captured the bridge's dramatic suspension arch."
    ]
  },
  {
    "id": "medium_80_homogeneous",
    "word": "Homogeneous",
    "pos": "adj.",
    "tier": "medium",
    "definition": "uniform; of the same kind",
    "sentences": [
      "Industrial bakers sift flour twice so the dry blend stays completely homogeneous before water is added.",
      "Unlike coastal port cities rich in varied dialects, the isolated mountain hamlet was culturally homogeneous.",
      "Monoculture pine plantations create a homogeneous canopy that supports far fewer bird species than mixed forests."
    ]
  },
  {
    "id": "medium_81_imitate",
    "word": "Imitate",
    "pos": "v.",
    "tier": "medium",
    "definition": "to follow as a model; to copy",
    "sentences": [
      "Lyrebirds in Australian forests can accurately imitate camera shutters, chainsaws, and neighboring songbirds.",
      "Apprentice violin makers spend years trying to imitate the varnish luster of eighteenth-century Cremona masters.",
      "Engine designers studied kingfisher beaks to imitate their splashless plunge on high-speed train noses."
    ]
  },
  {
    "id": "medium_82_immature",
    "word": "Immature",
    "pos": "adj.",
    "tier": "medium",
    "definition": "not fully developed",
    "sentences": [
      "Picking peaches while still green and immature yields hard, sour fruit that never sweetens indoors.",
      "Pediatricians explained that a toddler's immature immune system reacts more strongly to minor seasonal viruses.",
      "Reviewers noted that the young director's debut showed brilliant visuals alongside politically immature dialogue."
    ]
  },
  {
    "id": "medium_83_impartial",
    "word": "Impartial",
    "pos": "adj.",
    "tier": "medium",
    "definition": "fair; unbiased",
    "sentences": [
      "Because the arbitrator had no financial ties to either contractor, both parties trusted her as an impartial judge.",
      "Public science agencies rely on impartial peer panels to grade grant proposals strictly on research merit.",
      "Journalism ethics require news reporters to offer impartial coverage rather than cheerleading for one candidate."
    ]
  },
  {
    "id": "medium_84_impending",
    "word": "Impending",
    "pos": "adj.",
    "tier": "medium",
    "definition": "about to happen; looming",
    "sentences": [
      "Boarded shop windows and empty grocery aisles signaled the coastal town's preparation for the impending hurricane.",
      "Rather than panic over the impending audit, the accountant organized every quarterly ledger calmly.",
      "Silent birds and suddenly still air often warn hikers of an impending afternoon thunderstorm."
    ]
  },
  {
    "id": "medium_85_imperceptible",
    "word": "Imperceptible",
    "pos": "adj.",
    "tier": "medium",
    "definition": "too slight to notice",
    "sentences": [
      "Continental tectonic plates drift at an almost imperceptible pace, roughly matching how fast fingernails grow.",
      "To an untrained listener, the half-millisecond delay in audio sync remained completely imperceptible.",
      "Gradual fading of the fresco's blue pigment appeared imperceptible year to year, yet striking across a century."
    ]
  },
  {
    "id": "medium_86_impertinent",
    "word": "Impertinent",
    "pos": "adj.",
    "tier": "medium",
    "definition": "disrespectfully bold; or irrelevant to the matter at hand",
    "sentences": [
      "Witnesses gasped when the young heckler shouted an impertinent remark interrupting the judge's closing statement.",
      "Counsel objected that questions about the witness's childhood hobbies were entirely impertinent to the patent dispute.",
      "Even after being reminded to follow protocol, the junior envoy sent an impertinent note questioning the chair's authority."
    ]
  },
  {
    "id": "medium_87_implication",
    "word": "Implication",
    "pos": "n.",
    "tier": "medium",
    "definition": "something suggested but not stated",
    "sentences": [
      "Though the memo never named the supplier directly, its clear implication was that delayed shipments caused the recall.",
      "Astronomers immediately grasped the profound implication of liquid-water plumes erupting from Saturn's icy moon.",
      "By rejecting every compromise clause, the committee left viewers with the unmistakable implication that talks had collapsed."
    ]
  },
  {
    "id": "medium_88_inadequate",
    "word": "Inadequate",
    "pos": "adj.",
    "tier": "medium",
    "definition": "not good enough",
    "sentences": [
      "Thin summer sleeping bags proved woefully inadequate once nighttime temperatures plunged below freezing at high camp.",
      "Inspectors warned that the stadium's narrow side stairs provided inadequate exit capacity for sellout crowds.",
      "Without reliable broadband lines, rural clinics found remote video consultations inadequate for urgent diagnostics."
    ]
  },
  {
    "id": "medium_89_inadvertent",
    "word": "Inadvertent",
    "pos": "adj.",
    "tier": "medium",
    "definition": "unintentional",
    "sentences": [
      "By hitting 'Reply All' instead of 'Forward,' the manager made an inadvertent disclosure of private salary notes.",
      "Hikers can cause inadvertent damage to desert soil crusts simply by stepping inches off the rocky trail.",
      "Checking serial numbers twice prevents inadvertent shipping swaps at the fulfillment warehouse."
    ]
  },
  {
    "id": "medium_90_inconsequential",
    "word": "Inconsequential",
    "pos": "adj.",
    "tier": "medium",
    "definition": "unimportant",
    "sentences": [
      "Changing the button shade from navy to slate proved inconsequential, leaving user signup rates completely unchanged.",
      "Compared with the missing brake inspection logs, a typo in the cover letter's date was wholly inconsequential.",
      "Movie buffs argued for hours over inconsequential continuity details like a character's shifting coffee mug."
    ]
  },
  {
    "id": "medium_91_inconspicuous",
    "word": "Inconspicuous",
    "pos": "adj.",
    "tier": "medium",
    "definition": "not easily noticed; blending into the surroundings",
    "sentences": [
      "Wildlife photographers draped mottled burlap over their tripod to remain inconspicuous beside the heron's nest.",
      "Painted matte gray to match brick mortar, the security sensor looked remarkably inconspicuous above the archway.",
      "Despite leading a billion-dollar laboratory, Dr. Chen wore an inconspicuous fleece vest and rode a folding bike."
    ]
  },
  {
    "id": "medium_92_incremental",
    "word": "Incremental",
    "pos": "adj.",
    "tier": "medium",
    "definition": "increasing in small steps",
    "sentences": [
      "Rather than redesigning the entire engine at once, engineers achieved better mileage through dozens of incremental tweaks.",
      "Putting aside incremental savings of five dollars per week quietly built a sturdy emergency fund over three years.",
      "City planners favored incremental zoning pilots over sweeping overnight overhauls."
    ]
  },
  {
    "id": "medium_93_individualistic",
    "word": "Individualistic",
    "pos": "adj.",
    "tier": "medium",
    "definition": "independent; acting on one's own",
    "sentences": [
      "While bees operate as a tightly coordinated superorganism, solitary wasps follow an intensely individualistic lifecycle.",
      "Historians contrasted cooperative village barn-raisings with the frontier's fiercely individualistic ethos.",
      "Every ceramicist in the collective kept a distinct, individualistic glaze signature rather than adopting one studio look."
    ]
  },
  {
    "id": "medium_94_inevitable",
    "word": "Inevitable",
    "pos": "adj.",
    "tier": "medium",
    "definition": "unavoidable",
    "sentences": [
      "With storm tides cresting three feet above the seawall, flooding across low harbor streets became inevitable.",
      "Once smartphones bundled crisp cameras, a sharp decline in pocket point-and-shoot sales seemed inevitable.",
      "Economists noted that some seasonal price fluctuation is an inevitable feature of fresh berry harvests."
    ]
  },
  {
    "id": "medium_95_inexplicable",
    "word": "Inexplicable",
    "pos": "adj.",
    "tier": "medium",
    "definition": "unable to be explained",
    "sentences": [
      "Even after dismantling every circuit board, mechanics found the sudden engine restart completely inexplicable.",
      "Historians were baffled by the prosperous trading post's inexplicable abandonment despite overflowing granaries.",
      "For decades, astronomers viewed the star's erratic dimming pattern as an inexplicable cosmic riddle."
    ]
  },
  {
    "id": "medium_96_infallible",
    "word": "Infallible",
    "pos": "adj.",
    "tier": "medium",
    "definition": "incapable of being wrong",
    "sentences": [
      "Even veteran forensic archivists acknowledge that no handwriting expert is infallible when comparing hurried signatures.",
      "Computer scientists stressed that predictive weather software, however sophisticated, is never an infallible oracle.",
      "Once trusted as an infallible navigation beacon, the old compass drifted three degrees near iron-rich cliffs."
    ]
  },
  {
    "id": "medium_97_innocuous",
    "word": "Innocuous",
    "pos": "adj.",
    "tier": "medium",
    "definition": "not harmful or offensive",
    "sentences": [
      "What sounded like an innocuous scheduling question turned out to conceal a major disagreement over clinic funding.",
      "Though the garden snake looked menacing when coiled, biologists assured campers that the nonvenomous reptile was completely innocuous.",
      "Reviewers combed through every line of code to make sure no innocuous formatting update broke mobile checkout."
    ]
  },
  {
    "id": "medium_98_insidious",
    "word": "Insidious",
    "pos": "adj.",
    "tier": "medium",
    "definition": "harmful in a slow, hidden way",
    "sentences": [
      "Unlike sudden storms, rising soil salinity poses an insidious threat that slowly sterilizes irrigated farmland over decades.",
      "Marine engineers monitored the bridge cables for insidious internal rust invisible beneath fresh coats of gray paint.",
      "Public health researchers warned about the insidious spread of misleading health tips disguised as personal recipes."
    ]
  },
  {
    "id": "medium_99_interject",
    "word": "Interject",
    "pos": "v.",
    "tier": "medium",
    "definition": "to insert suddenly between other things",
    "sentences": [
      "Whenever the debate drifted off topic, the moderator would politely interject a reminder about the two-minute clock.",
      "During the tense budget hearing, a quiet engineer asked to interject one verified figure that changed the vote.",
      "Rather than interrupt her classmate mid-thought, Lin waited for a pause before trying to interject an example."
    ]
  },
  {
    "id": "medium_100_invariable",
    "word": "Invariable",
    "pos": "adj.",
    "tier": "medium",
    "definition": "never changing",
    "sentences": [
      "Across forty winters of tidal logs, one pattern remained invariable: harbor ice always formed first beside the stone pier.",
      "The conductor maintained an invariable morning routine, tuning every cello twenty minutes before rehearsal began.",
      "Physicists rely on the invariable speed of light in a vacuum as a cornerstone for cosmic distance measurements."
    ]
  },
  {
    "id": "medium_101_juxtapose",
    "word": "Juxtapose",
    "pos": "v.",
    "tier": "medium",
    "definition": "to place side by side for contrast",
    "sentences": [
      "The photojournalist chose to juxtapose gleaming downtown skyscrapers beside shuttered canal warehouses to highlight uneven growth.",
      "Literary critics noted how the poet likes to juxtapose solemn elegies with playful childhood nursery rhymes.",
      "Curators hung bright pop-art lithographs across from dark medieval woodcuts to juxtapose contrasting views of craftsmanship."
    ]
  },
  {
    "id": "medium_102_latent",
    "word": "Latent",
    "pos": "adj.",
    "tier": "medium",
    "definition": "dormant; present but inactive",
    "sentences": [
      "Desert wildflower seeds can lie latent beneath baked clay for ten dry years before blooming after one heavy downpour.",
      "Diagnostic tests revealed a latent hardware flaw in the battery controller that only surfaced in subzero altitudes.",
      "The apprenticeship workshop aimed to awaken latent spatial talent in teens who had never drafted blueprints before."
    ]
  },
  {
    "id": "medium_103_lethargic",
    "word": "Lethargic",
    "pos": "adj.",
    "tier": "medium",
    "definition": "sluggish; lacking energy",
    "sentences": [
      "After hiking twelve steep miles in midday humidity, even the energetic border collie grew lethargic and sprawled in the shade.",
      "Stale classroom air with high carbon dioxide levels can make alert students feel inexplicably lethargic by afternoon.",
      "Following winter hibernation, cold-blooded lizards remain lethargic until morning sunlight warms their scales."
    ]
  },
  {
    "id": "medium_104_lucid",
    "word": "Lucid",
    "pos": "adj.",
    "tier": "medium",
    "definition": "clear and easy to understand",
    "sentences": [
      "Even readers with no physics training followed the astronomer's lucid explanation of gravitational lensing.",
      "Rather than bury readers in legal jargon, the housing guide offered lucid diagrams showing tenant rights step by step.",
      "Critics praised the essay for its lucid prose, which untangled century-old tax statutes in four crisp pages."
    ]
  },
  {
    "id": "medium_105_lucrative",
    "word": "Lucrative",
    "pos": "adj.",
    "tier": "medium",
    "definition": "profitable",
    "sentences": [
      "Selling heirloom saffron bulbs abroad became a far more lucrative enterprise for village growers than cultivating wheat.",
      "She turned down a lucrative corporate consulting contract in order to run a small public watershed institute.",
      "Once specialty coffee roasting caught on locally, repairing commercial espresso boilers proved surprisingly lucrative."
    ]
  },
  {
    "id": "medium_106_manifest",
    "word": "Manifest",
    "pos": "adj.",
    "tier": "medium",
    "definition": "clear and obvious",
    "sentences": [
      "Exhaustion was manifest in the marathoner's heavy stride as she climbed the final hill.",
      "With cracked mortar visible from the street, the warehouse's need for structural repair became manifest to every inspector.",
      "Generosity was manifest in every detail of the neighborhood picnic, from handwritten welcome cards to extra picnic blankets."
    ],
    "secondaryDefinition": "to reveal or display clearly (verb)"
  },
  {
    "id": "medium_107_measured",
    "word": "Measured",
    "pos": "adj.",
    "tier": "medium",
    "definition": "careful, controlled, and deliberate",
    "secondaryDefinition": "determined by measurement (measured data)",
    "sentences": [
      "Rather than lash out at his critics, the museum director offered a calm, measured response backed by archival dates.",
      "Economists praised the central bank's measured pace of rate adjustments, avoiding sudden shocks to small lenders.",
      "In a steady, measured tone, the flight captain briefed passengers on the brief weather detour."
    ]
  },
  {
    "id": "medium_108_mediate",
    "word": "Mediate",
    "pos": "v.",
    "tier": "medium",
    "definition": "to influence or help settle",
    "sentences": [
      "A neutral maritime arbitrator flew in to mediate the wage deadlock between dockworkers and port operators.",
      "Hormonal signals help mediate how seedlings adjust root depth when topsoil dries out.",
      "Peer counselors trained in conflict resolution stepped in to mediate the dispute over shared rehearsal space."
    ]
  },
  {
    "id": "medium_109_misconstrue",
    "word": "Misconstrue",
    "pos": "v.",
    "tier": "medium",
    "definition": "to interpret wrongly",
    "sentences": [
      "Because text messages lack vocal inflection, readers often misconstrue dry jokes as sharp criticism.",
      "Legal scholars cautioned journalists not to misconstrue a procedural dismissal as a ruling on innocence.",
      "Without historical context, visitors might easily misconstrue the modest stone marker as an ordinary garden bench."
    ]
  },
  {
    "id": "medium_110_moderation",
    "word": "Moderation",
    "pos": "n.",
    "tier": "medium",
    "definition": "restraint; avoidance of excess",
    "sentences": [
      "Agronomists emphasized applying nitrogen fertilizer in moderation so excess runoff would not choke nearby trout streams.",
      "Even healthy dark chocolate is best enjoyed in moderation rather than by the pound.",
      "Throughout the heated zoning hearings, the veteran councilwoman spoke with quiet moderation, urging neighbors to listen."
    ]
  },
  {
    "id": "medium_111_monetize",
    "word": "Monetize",
    "pos": "v.",
    "tier": "medium",
    "definition": "to turn into profit",
    "sentences": [
      "Instead of locking articles behind paywalls, the culinary newsletter chose to monetize its archive through printed cookbooks.",
      "Independent podcasters often monetize free weekly episodes with brief, listener-supported sponsorships.",
      "County parks hesitated to monetize scenic trails with entry tolls lest families on tight budgets stay home."
    ]
  },
  {
    "id": "medium_112_multifaceted",
    "word": "Multifaceted",
    "pos": "adj.",
    "tier": "medium",
    "definition": "having many aspects",
    "sentences": [
      "Reducing urban heat islands requires a multifaceted plan combining street trees, reflective roofs, and shaded bus stops.",
      "Biographers portrayed her as a multifaceted figure—part concert cellist, part patent attorney, and part amateur beekeeper.",
      "Because soil erosion is a multifaceted problem, agronomists paired windbreaks with contour plowing and cover crops."
    ]
  },
  {
    "id": "medium_113_negate",
    "word": "Negate",
    "pos": "v.",
    "tier": "medium",
    "definition": "to cancel out; to nullify",
    "sentences": [
      "Leaving heavy patio doors propped open all afternoon will completely negate the savings from high-efficiency insulation.",
      "One falsified lab notebook was enough to negate three years of promising data from the clinical trial.",
      "Steep import tariffs threatened to negate the cost advantages gained from streamlining factory assembly."
    ]
  },
  {
    "id": "medium_114_nominal",
    "word": "Nominal",
    "pos": "adj.",
    "tier": "medium",
    "definition": "in name only; very small",
    "sentences": [
      "Although listed as nominal owner on the historic deed, the retired founder handed all daily decisions to her grandson.",
      "To discourage litter while keeping parks accessible, organizers charged a nominal fee of fifty cents per reusable cup.",
      "Inspectors noted only a nominal drop in water pressure during peak morning demand, well within safe margins."
    ]
  },
  {
    "id": "medium_115_obscure",
    "word": "Obscure",
    "pos": "adj.",
    "tier": "medium",
    "definition": "hidden; not well known",
    "sentences": [
      "Nestled in an obscure alpine valley miles from any highway, the timber chapel appeared on almost no tourist maps.",
      "Dense technical acronyms made the regulatory memo so obscure that even veteran compliance officers struggled to follow it.",
      "Archivists resurrected an obscure nineteenth-century treatise on botanical dyeing that had sat unread for generations."
    ]
  },
  {
    "id": "medium_116_obsolete",
    "word": "Obsolete",
    "pos": "adj.",
    "tier": "medium",
    "definition": "outdated; no longer used",
    "sentences": [
      "High-speed fiber lines and cloud storage rendered floppy disks utterly obsolete within a single generation.",
      "Updating municipal fire codes made several obsolete wooden-shingle specifications illegal for new downtown roofs.",
      "Although digital thermostats made dial gauges largely obsolete, vintage watchmakers still prize mechanical precision."
    ]
  },
  {
    "id": "medium_117_opaque",
    "word": "Opaque",
    "pos": "adj.",
    "tier": "medium",
    "definition": "unclear; not transparent",
    "sentences": [
      "Photographers store undeveloped film inside opaque black canisters because even a sliver of light ruins the negative.",
      "Shareholders complained that the conglomerate's opaque accounting footnotes hid how much debt each subsidiary held.",
      "Thick frost etched across the greenhouse panes turned the normally clear glass completely opaque."
    ]
  },
  {
    "id": "medium_118_optimal",
    "word": "Optimal",
    "pos": "adj.",
    "tier": "medium",
    "definition": "best possible",
    "sentences": [
      "Greenhouse growers maintain temperatures between sixty-eight and seventy-two degrees for optimal tomato pollination.",
      "By testing twelve wing angles in the wind tunnel, engineers pinpointed the optimal pitch for quiet wind-turbine blades.",
      "Early spring, before canopy leaves fully unfurl, provides optimal sunlight for woodland wildflowers."
    ]
  },
  {
    "id": "medium_119_ornamental",
    "word": "Ornamental",
    "pos": "adj.",
    "tier": "medium",
    "definition": "mainly decorative",
    "sentences": [
      "The wrought-iron scrolls along the balcony are purely ornamental, carrying none of the roof's structural weight.",
      "Unlike fruit-bearing apple trees, ornamental crabapples are planted along avenues mainly for their fragrant pink blossoms.",
      "Watchmakers tucked delicate ornamental engravings beneath the dial plate where only repair technicians would spot them."
    ]
  },
  {
    "id": "medium_120_ostentatious",
    "word": "Ostentatious",
    "pos": "adj.",
    "tier": "medium",
    "definition": "showy; designed to impress",
    "sentences": [
      "In sharp contrast to his neighbor's quiet cedar cottage, the developer built an ostentatious mansion rimmed with marble pillars.",
      "Rather than make an ostentatious show of wealth with gold-trimmed luggage, the heiress traveled with a scuffed canvas pack.",
      "Critics dismissed the gilded lobby chandeliers as ostentatious excess suited more to a palace than a community clinic."
    ]
  },
  {
    "id": "medium_121_overt",
    "word": "Overt",
    "pos": "adj.",
    "tier": "medium",
    "definition": "done openly, without concealment",
    "sentences": [
      "Though no overt criticism appeared in the minutes, board members quietly voted down every item on the chair's agenda.",
      "Signing the petition on camera was an overt act of support that left no doubt about the mayor's stance.",
      "Rather than mount an overt boycott, shoppers gradually shifted their grocery orders to the cooperative down the block."
    ]
  },
  {
    "id": "medium_122_pensive",
    "word": "Pensive",
    "pos": "adj.",
    "tier": "medium",
    "definition": "deep in thought",
    "sentences": [
      "Resting her chin on her hand beside the rain-streaked window, Nadia grew unusually pensive as departure day approached.",
      "After reading the letter twice without speaking, the normally brisk editor lingered in pensive silence.",
      "The cello prelude shifts from joyful dances into a pensive adagio that invites quiet reflection."
    ]
  },
  {
    "id": "medium_123_peripheral",
    "word": "Peripheral",
    "pos": "adj.",
    "tier": "medium",
    "definition": "on the edges; not central",
    "sentences": [
      "Because the subcommittee focused on bus routes, lighting design remained a peripheral topic saved for the final five minutes.",
      "Wide-angle bike mirrors help cyclists spot approaching vans in their peripheral vision without turning completely around.",
      "While early studies dismissed gut microbes as peripheral to mood, modern neurologists treat them as central players."
    ]
  },
  {
    "id": "medium_124_perpetual",
    "word": "Perpetual",
    "pos": "adj.",
    "tier": "medium",
    "definition": "never ending",
    "sentences": [
      "Near the equator, high mountain cloud forests stay bathed in almost perpetual mist year-round.",
      "Patent examiners automatically reject blueprints claiming to build a perpetual motion machine that runs without energy input.",
      "Construction delays trapped the corner intersection behind perpetual orange cones for four straight summers."
    ]
  },
  {
    "id": "medium_125_pertinent",
    "word": "Pertinent",
    "pos": "adj.",
    "tier": "medium",
    "definition": "relevant",
    "sentences": [
      "To keep the committee hearing on schedule, the chair asked witnesses to share only facts pertinent to dam safety.",
      "The mechanic skipped cosmetic scratches and focused on pertinent wear along the front brake rotors.",
      "Citing three pertinent court precedents from 1998, the attorney convinced the panel to admit the archival ledger."
    ]
  },
  {
    "id": "medium_126_poignant",
    "word": "Poignant",
    "pos": "adj.",
    "tier": "medium",
    "definition": "deeply moving",
    "sentences": [
      "Cleaning out her grandfather's attic desk yielded a poignant discovery: thirty unsent postcards addressed to his childhood home.",
      "Critics praised the film's poignant final scene, in which two estranged brothers quietly mend a wooden boat together.",
      "Even hardened reporters fell silent during the firefighter's poignant tribute to her retired rescue dog."
    ]
  },
  {
    "id": "medium_127_precarious",
    "word": "Precarious",
    "pos": "adj.",
    "tier": "medium",
    "definition": "unstable; risky",
    "sentences": [
      "Waves steadily undercut the sandstone cliff, leaving the historic lighthouse perched in a precarious position above the surf.",
      "Without emergency savings, families earning irregular freelance wages live in a precarious financial balance.",
      "Climbers moved one boot at a time across the precarious loose-shale ridge overlooking the canyon."
    ]
  },
  {
    "id": "medium_128_precipitation",
    "word": "Precipitation",
    "pos": "n.",
    "tier": "medium",
    "definition": "rain, snow, or other falling moisture",
    "sentences": [
      "Meteorologists warned that freezing precipitation overnight—sleeting first before turning to heavy snow—would glaze bridges by dawn.",
      "Because coastal mountain peaks intercept moist ocean air, windward slopes receive triple the annual precipitation of inland plains.",
      "Dry-farmed grapevines send roots deep into clay to survive summers with zero measurable precipitation."
    ]
  },
  {
    "id": "medium_129_precursor",
    "word": "Precursor",
    "pos": "n.",
    "tier": "medium",
    "definition": "something that comes before",
    "sentences": [
      "Invented in the 1840s, the mechanical telegraph ticker served as an early precursor to modern financial news feeds.",
      "Geologists tracked swarms of minor tremors as a potential precursor to pressure building inside the dormant volcano.",
      "Hand-illuminated medieval herbals were an essential precursor to standardized botanical field guides."
    ]
  },
  {
    "id": "medium_130_predominant",
    "word": "Predominant",
    "pos": "adj.",
    "tier": "medium",
    "definition": "most common or strongest",
    "sentences": [
      "While scattered maples add autumn crimson, tall Douglas fir remains the predominant tree species across the rainforest.",
      "In the nineteenth century, steam locomotives became the predominant mode of long-distance overland freight.",
      "Survey responses showed that affordable childcare—not commute time—was the predominant concern among working parents."
    ]
  },
  {
    "id": "medium_131_premeditated",
    "word": "Premeditated",
    "pos": "adj.",
    "tier": "medium",
    "definition": "planned beforehand",
    "sentences": [
      "Receipts for bolt cutters purchased three days earlier proved the museum heist was a premeditated plan rather than impulse.",
      "Detectives distinguish between a sudden street scuffle and a carefully premeditated fraud scheme.",
      "Her calm rebuttal during the press conference seemed spontaneous, though aides later revealed it was entirely premeditated."
    ]
  },
  {
    "id": "medium_132_prevail",
    "word": "Prevail",
    "pos": "v.",
    "tier": "medium",
    "definition": "to succeed; to win out",
    "sentences": [
      "Despite freezing headwinds and steep switchbacks, the relay runners refused to quit and saw determination prevail.",
      "Legal scholars argued that constitutional privacy protections should prevail over outdated warrantless surveillance rules.",
      "Calm engineering data helped reason prevail during a zoning meeting that began in shouting."
    ]
  },
  {
    "id": "medium_133_proclaim",
    "word": "Proclaim",
    "pos": "v.",
    "tier": "medium",
    "definition": "to announce publicly",
    "sentences": [
      "Every July, town bells ring across the square to proclaim the start of the week-long maritime festival.",
      "Bold red banners along the museum facade proclaim the opening of the ancient textiles retrospective.",
      "Early supporters rushed to proclaim the battery breakthrough a miracle before independent testers confirmed cycle life."
    ]
  },
  {
    "id": "medium_134_proficient",
    "word": "Proficient",
    "pos": "adj.",
    "tier": "medium",
    "definition": "skilled; good at something",
    "sentences": [
      "After two winters apprenticing beside the master potter, Amir became proficient at throwing tall porcelain vases cleanly.",
      "Clinic translators must be proficient in medical terminology across both Spanish and English before solo shifts.",
      "Practicing scales daily helped young cellists grow proficient in shifting smoothly into high positions."
    ]
  },
  {
    "id": "medium_135_profusion",
    "word": "Profusion",
    "pos": "n.",
    "tier": "medium",
    "definition": "an abundance",
    "sentences": [
      "After record March rains, desert hillsides erupted in a dazzling profusion of purple lupine and golden poppies.",
      "Walkers marveled at the botanical garden's summer profusion of fragrant heritage roses lining every arbor.",
      "The baker's sunlit window displayed a generous profusion of braided loaves, tartlets, and warm cinnamon rolls."
    ]
  },
  {
    "id": "medium_136_prolific",
    "word": "Prolific",
    "pos": "adj.",
    "tier": "medium",
    "definition": "producing abundantly",
    "sentences": [
      "Remarkably prolific throughout her eighty years, the novelist published forty-two mysteries alongside six essay collections.",
      "Warm compost and afternoon mist turned the modest backyard plot into a remarkably prolific zucchini patch.",
      "No other twentieth-century patent clerk matched the prolific inventor's output of two hundred registered circuits."
    ]
  },
  {
    "id": "medium_137_prominent",
    "word": "Prominent",
    "pos": "adj.",
    "tier": "medium",
    "definition": "important or famous",
    "sentences": [
      "Standing at the center of the harbor plaza, the bronze astrolabe forms a prominent landmark visible from every ferry dock.",
      "Three prominent oceanographers co-signed the open letter urging tighter limits on deep-sea mining.",
      "Noticeable mineral veins trace a prominent white band diagonally across the dark slate cliff."
    ]
  },
  {
    "id": "medium_138_proponent",
    "word": "Proponent",
    "pos": "n.",
    "tier": "medium",
    "definition": "a supporter of a theory or cause",
    "sentences": [
      "As a vocal proponent of protected bike networks, the city planner rode her commuter bicycle through rain and sleet.",
      "Even before solar prices fell, the physicist was an early proponent of rooftop microgrids for remote villages.",
      "Unlike skeptics who feared slower commutes, every small-business proponent testified that pedestrian plazas boosted foot traffic."
    ]
  },
  {
    "id": "medium_139_provoke",
    "word": "Provoke",
    "pos": "v.",
    "tier": "medium",
    "definition": "to stir up a reaction",
    "sentences": [
      "Dropping unannounced toll hikes on Monday morning was bound to provoke fierce complaints from bridge commuters.",
      "Satirical cartoonists often exaggerate minor follies to provoke lively public conversation about civic priorities.",
      "Hikers were reminded never to feed or corner wild marmots lest sudden movements provoke defensive bites."
    ]
  },
  {
    "id": "medium_140_proxy",
    "word": "Proxy",
    "pos": "n.",
    "tier": "medium",
    "definition": "a substitute or stand-in",
    "sentences": [
      "Unable to attend the shareholders' vote in Chicago, Clara appointed her sister to cast a ballot by proxy.",
      "Because direct thermometer records only span two centuries, paleoclimatologists rely on tree-ring width as a proxy for past rainfall.",
      "A satellite brightness index served as a reliable proxy for nighttime electricity access across rural provinces."
    ]
  },
  {
    "id": "medium_141_prudent",
    "word": "Prudent",
    "pos": "adj.",
    "tier": "medium",
    "definition": "cautious and wise",
    "sentences": [
      "Before crossing the swollen glacier stream, the prudent mountaineer waited for dawn cold to slow the snowmelt.",
      "Financial counselors advised retirees to keep a prudent cash reserve rather than invest everything in volatile startups.",
      "Testing the new vaccine batch on a small volunteer group first was a prudent safeguard before wider distribution."
    ]
  },
  {
    "id": "medium_142_quarrel",
    "word": "Quarrel",
    "pos": "n.",
    "tier": "medium",
    "definition": "an argument",
    "sentences": [
      "A brief quarrel over whose turn it was to steer the canoe ended in laughter once both cousins spotted an eagle.",
      "Inspectors stepped in to settle the boundary quarrel between two neighboring apple orchards without costly lawsuits.",
      "Historians traced the lifelong quarrel between the two composers back to an uncredited theater arrangement."
    ]
  },
  {
    "id": "medium_143_rebellion",
    "word": "Rebellion",
    "pos": "n.",
    "tier": "medium",
    "definition": "open resistance to authority",
    "sentences": [
      "Unfair grain taxes sparked a widespread farmer rebellion that closed provincial toll gates for three weeks.",
      "Teenagers dyeing their coats neon green began as quiet stylistic rebellion against strict boarding-school blazers.",
      "Historians examined letters showing how food shortages fueled the 1789 municipal rebellion."
    ]
  },
  {
    "id": "medium_144_rebut",
    "word": "Rebut",
    "pos": "v.",
    "tier": "medium",
    "definition": "to argue against; to prove wrong",
    "sentences": [
      "Armed with audited shipping manifests, the economist rose to rebut the claim that port delays had doubled prices.",
      "In the closing round, debaters have ninety seconds to rebut their opponent's strongest statistical evidence.",
      "Fresh sediment cores helped geologists rebut the theory that the lake dried out before human settlement."
    ]
  },
  {
    "id": "medium_145_rectify",
    "word": "Rectify",
    "pos": "v.",
    "tier": "medium",
    "definition": "to correct or fix",
    "sentences": [
      "As soon as auditors spotted the rounding mistake in payroll, administrators issued bonus checks to rectify the underpayment.",
      "Installing shaded streetlamps along the crosswalk was an overdue step to rectify years of nighttime visibility complaints.",
      "Software engineers stayed past midnight to rectify the timezone bug affecting international ticket bookings."
    ]
  },
  {
    "id": "medium_146_redundant",
    "word": "Redundant",
    "pos": "adj.",
    "tier": "medium",
    "definition": "unnecessary; no longer needed",
    "sentences": [
      "With automatic cloud backups saving every keystroke, keeping a second manual flash-drive copy on the same desk felt redundant.",
      "Editors cut the paragraph's final line because repeating the birth date three times was clearly redundant.",
      "Aviation designers include redundant hydraulic pumps not as clutter, but as crucial safeguards if a primary pump fails."
    ]
  },
  {
    "id": "medium_147_regulate",
    "word": "Regulate",
    "pos": "v.",
    "tier": "medium",
    "definition": "to control",
    "sentences": [
      "Tiny adjustable brass valves inside the radiator regulate steam flow to keep apartment bedrooms evenly warm.",
      "State fish and wildlife boards regulate seasonal crab trapping to prevent coastal populations from collapsing.",
      "Hormones released by the pancreas help regulate blood glucose levels hours after every meal."
    ]
  },
  {
    "id": "medium_148_replenish",
    "word": "Replenish",
    "pos": "v.",
    "tier": "medium",
    "definition": "to fill up again",
    "sentences": [
      "Winter snowpack melting gently into porous basalt helps replenish valley wells depleted by August irrigation.",
      "During ultra-marathons, volunteers staff aid stations every five miles so runners can replenish lost fluids and electrolytes.",
      "After holiday shoppers cleared display tables, bakers worked before sunrise to replenish shelves with sourdough loaves."
    ]
  },
  {
    "id": "medium_149_replicate",
    "word": "Replicate",
    "pos": "v.",
    "tier": "medium",
    "definition": "to repeat or copy exactly",
    "sentences": [
      "Before accepting the startling battery breakthrough, independent chemists raced to replicate the test in their own labs.",
      "Skilled furniture restorers can replicate missing eighteenth-century chair carvings so seamlessly that repairs vanish.",
      "Computer models attempt to replicate swirling ocean eddies to forecast hurricane intensification accurately."
    ]
  },
  {
    "id": "medium_150_repress",
    "word": "Repress",
    "pos": "v.",
    "tier": "medium",
    "definition": "to hold back; to restrain",
    "sentences": [
      "Trying to repress a yawn during the three-hour budget briefing, the intern quietly sipped cold espresso.",
      "Authoritarian censors attempted to repress independent pamphlets, yet underground presses kept printing overnight.",
      "Psychologists noted that encouraging athletes to repress pre-race nervousness often intensifies stage fright."
    ]
  },
  {
    "id": "medium_151_resilient",
    "word": "Resilient",
    "pos": "adj.",
    "tier": "medium",
    "definition": "able to recover; tough",
    "sentences": [
      "Deep taproots make prairie grasses remarkably resilient, allowing fields to sprout vigorously even after severe wildfire.",
      "Small coastal towns with diverse fishing and tourism cooperatives proved more resilient after the factory closed.",
      "Engineered from flexible woven polymers, the resilient bumper springs back cleanly after minor parking scrapes."
    ]
  },
  {
    "id": "medium_152_resolute",
    "word": "Resolute",
    "pos": "adj.",
    "tier": "medium",
    "definition": "firm and determined",
    "sentences": [
      "Despite icy sleet battering the trail, the resolute mountain rescue crew pressed forward until every hiker reached shelter.",
      "Critics tried to rattle the whistleblower, yet she remained resolute during six hours of cross-examination.",
      "With a resolute nod, the conductor raised her baton and steadied the nervous youth orchestra."
    ]
  },
  {
    "id": "medium_153_retaliate",
    "word": "Retaliate",
    "pos": "v.",
    "tier": "medium",
    "definition": "to respond to harm with harm",
    "sentences": [
      "Trade economists warned that raising steel import duties might prompt neighboring partners to retaliate with tariffs on soybeans.",
      "Rather than retaliate against harsh reviews with angry posts, the playwright thanked critics for thoughtful feedback.",
      "Strict league penalties deter hockey players from trying to retaliate after hard body checks."
    ]
  },
  {
    "id": "medium_154_rousing",
    "word": "Rousing",
    "pos": "adj.",
    "tier": "medium",
    "definition": "exciting; stirring",
    "sentences": [
      "The brass band's rousing halftime march brought even quiet alumni to their feet clapping in rhythm.",
      "Finishing with a rousing call for community volunteers, the librarian sparked eighty new tutor signups on the spot.",
      "Theatergoers rewarded the cast's energetic finale with a rousing five-minute standing ovation."
    ]
  },
  {
    "id": "medium_155_rudimentary",
    "word": "Rudimentary",
    "pos": "adj.",
    "tier": "medium",
    "definition": "basic; undeveloped",
    "sentences": [
      "With only a rudimentary grasp of conversational Italian, Marco still managed to order train tickets and espresso.",
      "Early nineteenth-century thermometers were rudimentary glass tubes compared with today's laser sensors.",
      "First-week carpentry apprentices practice rudimentary dovetail joints on scrap pine before touching walnut."
    ]
  },
  {
    "id": "medium_156_spurious",
    "word": "Spurious",
    "pos": "adj.",
    "tier": "medium",
    "definition": "false; not genuine",
    "sentences": [
      "Forensic chemists exposed the supposed Renaissance painting as a spurious forgery using nineteenth-century synthetic blue paint.",
      "Statisticians warned that rising ice-cream sales and sunburns show a spurious correlation driven solely by summer heat.",
      "Archivists removed three spurious letters attributed to the poet once watermark dating exposed them as fakes."
    ]
  },
  {
    "id": "medium_157_stagnant",
    "word": "Stagnant",
    "pos": "adj.",
    "tier": "medium",
    "definition": "not moving or developing",
    "sentences": [
      "Because summer mosquitoes breed rapidly in stagnant backyard puddles, inspectors urged residents to empty clogged gutters.",
      "After five years of stagnant neighborhood retail sales, the new streetcar line revived foot traffic.",
      "Without fresh wind circulation, stagnant indoor air traps cooking odors and humidity."
    ]
  },
  {
    "id": "medium_158_strenuous",
    "word": "Strenuous",
    "pos": "adj.",
    "tier": "medium",
    "definition": "requiring great effort",
    "sentences": [
      "Hauling fifty-pound packs up four thousand vertical feet of granite stairs made for a strenuous morning climb.",
      "Physical therapists cautioned recovering knees against strenuous sprints during the first six weeks after surgery.",
      "Despite strenuous objections from shipping lobbyists, the harbor council passed strict ballast-water filters."
    ]
  },
  {
    "id": "medium_159_subversive",
    "word": "Subversive",
    "pos": "adj.",
    "tier": "medium",
    "definition": "tending to undermine authority",
    "sentences": [
      "Disguised as innocent nursery rhymes, the underground broadsheets hid sharply subversive jabs at the governor's tax decree.",
      "Strict school censors banned the satirical comic book, fearing its subversive humor encouraged students to question curfews.",
      "Modernist sculptors introduced subversive wire forms that deliberately mocked stuffy bronze war monuments."
    ]
  },
  {
    "id": "medium_160_succumb",
    "word": "Succumb",
    "pos": "v.",
    "tier": "medium",
    "definition": "to surrender",
    "sentences": [
      "Unless sprayed with copper fungicide early, vulnerable heirloom tomato vines quickly succumb to late summer blight.",
      "Even disciplined dieters sometimes succumb to the warm aroma drifting past an artisan bakery at dawn.",
      "Without emergency drainage pumps, coastal boardwalks would soon succumb to rising autumn king tides."
    ]
  },
  {
    "id": "medium_161_superficial",
    "word": "Superficial",
    "pos": "adj.",
    "tier": "medium",
    "definition": "shallow; lacking depth",
    "sentences": [
      "Though the fender scratch looked alarming, mechanics assured the driver the damage was purely superficial and left the frame intact.",
      "Reviewers faulted the documentary for offering only a superficial tour of complex water laws without interviewing farmers.",
      "Beneath a superficial resemblance in leaf shape, the two desert shrubs belong to completely unrelated plant families."
    ]
  },
  {
    "id": "medium_162_supplement",
    "word": "Supplement",
    "pos": "n.",
    "tier": "medium",
    "definition": "an addition that completes or enhances",
    "sentences": [
      "Veterinarians recommended adding a daily calcium supplement to the rescue tortoise's leafy diet.",
      "Each Sunday newspaper printed a glossy gardening supplement packed with pruning calendars and seed catalogs.",
      "For visual learners, interactive three-dimensional models provide an invaluable supplement to written anatomy chapters."
    ],
    "secondaryDefinition": "supplemental (adj.); to add to or fortify (verb)"
  },
  {
    "id": "medium_163_supposition",
    "word": "Supposition",
    "pos": "n.",
    "tier": "medium",
    "definition": "an unproven assumption",
    "sentences": [
      "Until deep-sea submersibles filmed hydrothermal vents, life thriving without sunlight remained pure scientific supposition.",
      "Detective Alvarez refused to arrest anyone based solely on supposition without fingerprints or timestamped footage.",
      "Economists tested the popular supposition that lower bridge tolls always increase downtown parking shortages."
    ]
  },
  {
    "id": "medium_164_synopsis",
    "word": "Synopsis",
    "pos": "n.",
    "tier": "medium",
    "definition": "a summary or outline",
    "sentences": [
      "Before reading the eight-hundred-page history, students scanned the two-page synopsis tucked inside the front flap.",
      "Screenwriters pitch producers with a crisp one-paragraph synopsis highlighting the hero's central conflict.",
      "Every grant application begins with a clear synopsis summarizing research goals for non-specialist reviewers."
    ]
  },
  {
    "id": "medium_165_tangential",
    "word": "Tangential",
    "pos": "adj.",
    "tier": "medium",
    "definition": "only slightly related",
    "sentences": [
      "Rather than answer the budget question directly, the spokesperson wandered into tangential stories about parking meters.",
      "Footnotes cover tangential architectural trivia so readers who care only about the treaty can keep reading smoothly.",
      "Though the speaker's childhood anecdote felt slightly tangential, it warmed the audience before the technical lecture."
    ]
  },
  {
    "id": "medium_166_tedious",
    "word": "Tedious",
    "pos": "adj.",
    "tier": "medium",
    "definition": "boring",
    "sentences": [
      "Manually retyping six thousand handwritten index cards into a spreadsheet proved a slow and tedious summer task.",
      "Automated scanners freed archivists from the tedious chore of stamping serial numbers on every microfilm reel.",
      "Even dedicated film buffs found the unedited four-hour committee recording painfully tedious."
    ]
  },
  {
    "id": "medium_167_temper",
    "word": "Temper",
    "pos": "v.",
    "tier": "medium",
    "definition": "to moderate or soften",
    "secondaryDefinition": "a person's mood or tendency toward anger (noun)",
    "sentences": [
      "Seasoned investors try to temper initial excitement over bold sales claims by reading audited cash-flow statements.",
      "Adding a squeeze of bright lemon juice helps temper the heavy richness of braised butter beans.",
      "Breezes off the cool ocean bay temper scorching inland summer afternoons across the valley."
    ]
  },
  {
    "id": "medium_168_tenacious",
    "word": "Tenacious",
    "pos": "adj.",
    "tier": "medium",
    "definition": "persistent; holding firm",
    "sentences": [
      "Anchored in narrow granite crevices, tenacious alpine pines survive gales that snap lower valley oaks.",
      "Through three rejected grant drafts, the tenacious young chemist kept refining her catalyst until reviewers approved funding.",
      "Reporters praised the bulldog defense for its tenacious pursuit of every loose basketball on the court."
    ]
  },
  {
    "id": "medium_169_tentative",
    "word": "Tentative",
    "pos": "adj.",
    "tier": "medium",
    "definition": "uncertain; not final",
    "sentences": [
      "Because autumn ferry schedules remain tentative until Coast Guard inspections finish, travelers booked refundable tickets.",
      "The toddler took two tentative steps across the rug before glancing back at her father's outstretched hands.",
      "Scientists stressed that their early link between ocean currents and snowfall was still a tentative hypothesis."
    ]
  },
  {
    "id": "medium_170_trivial",
    "word": "Trivial",
    "pos": "adj.",
    "tier": "medium",
    "definition": "of little importance",
    "sentences": [
      "Compared with rebuilding collapsed river bridges, repainting faded curb numbers was a trivial maintenance item.",
      "Neighborhood partners wasted an entire hour debating trivial stationery colors while the lease deadline ticked down.",
      "Software testers fixed a trivial spelling glitch in the confirmation receipt right after patching the payment error."
    ]
  },
  {
    "id": "medium_171_truncate",
    "word": "Truncate",
    "pos": "v.",
    "tier": "medium",
    "definition": "to shorten by cutting",
    "sentences": [
      "Late winter blizzards forced organizers to truncate the five-stage alpine cycling race to three coastal loops.",
      "To fit headline boxes cleanly on mobile screens, news apps often truncate long article titles with ellipses.",
      "Budget shortfalls threatened to truncate the promising longitudinal nutrition study two years early."
    ]
  },
  {
    "id": "medium_172_unequivocal",
    "word": "Unequivocal",
    "pos": "adj.",
    "tier": "medium",
    "definition": "clear; leaving no doubt",
    "sentences": [
      "Lab toxicology tests delivered an unequivocal verdict: zero heavy metals appeared in any town well sample.",
      "With a clear, unequivocal 'no,' the conservation board rejected drilling beneath the protected wetland.",
      "Signed delivery logs provided unequivocal proof that the rare manuscript arrived intact before noon."
    ]
  },
  {
    "id": "medium_173_unobtrusive",
    "word": "Unobtrusive",
    "pos": "adj.",
    "tier": "medium",
    "definition": "quietly modest; not drawing unwanted attention",
    "sentences": [
      "Theater ushers wore dark, unobtrusive vests and carried dim penlights so latecomers would not distract actors.",
      "Sleek under-cabinet speakers delivered crisp room audio while remaining completely unobtrusive against walnut paneling.",
      "Skilled documentary sound recordists stay unobtrusive in corners so subjects speak naturally."
    ]
  },
  {
    "id": "medium_174_unpretentious",
    "word": "Unpretentious",
    "pos": "adj.",
    "tier": "medium",
    "definition": "modest; without show",
    "sentences": [
      "Despite earning three Michelin stars, the chef served comforting stews in an unpretentious diner with paper napkins.",
      "Readers warmed to the physicist's unpretentious memoir, written in plain humor free of academic boasting.",
      "Behind its unpretentious corrugated tin roof, the roadside stand sold the freshest peaches in the county."
    ]
  },
  {
    "id": "medium_175_vacillate",
    "word": "Vacillate",
    "pos": "v.",
    "tier": "medium",
    "definition": "to waver between choices",
    "sentences": [
      "With forecast models split on snowfall totals, school superintendents continued to vacillate between opening late or closing all day.",
      "Investors grow nervous when company leadership appears to vacillate weekly between cost cuts and bold expansion.",
      "Unable to pick a major, first-year students often vacillate between economics and environmental science during registration."
    ]
  },
  {
    "id": "medium_176_vague",
    "word": "Vague",
    "pos": "adj.",
    "tier": "medium",
    "definition": "not clear",
    "sentences": [
      "Because the witness could offer only a vague description—'someone wearing a dark coat'—detectives checked security cameras.",
      "Ambitious but vague promises to 'improve customer happiness' failed without concrete targets or repair deadlines.",
      "Through morning fog, travelers caught only a vague outline of jagged peaks above the pine line."
    ]
  },
  {
    "id": "medium_177_versatile",
    "word": "Versatile",
    "pos": "adj.",
    "tier": "medium",
    "definition": "adaptable to many uses",
    "sentences": [
      "A sharp cast-iron skillet is one of the most versatile tools in camp cooking, handling everything from cornbread to seared trout.",
      "Equally comfortable singing baroque aria or folk blues, the versatile vocalist anchored every festival night.",
      "Modular bamboo shelving provides a versatile display system that converts effortlessly from bookshelves to plant stands."
    ]
  },
  {
    "id": "medium_178_waive",
    "word": "Waive",
    "pos": "v.",
    "tier": "medium",
    "definition": "to give up a right or claim",
    "sentences": [
      "During National Library Week, municipal branches agreed to waive all overdue book fines for returning readers.",
      "To speed emergency flood repairs, county commissioners voted to waive the usual thirty-day permit waiting period.",
      "By signing the settlement release, both firms chose to waive future claims over the expired software patent."
    ]
  },
  {
    "id": "medium_179_wane",
    "word": "Wane",
    "pos": "v.",
    "tier": "medium",
    "definition": "to gradually decrease",
    "sentences": [
      "As crisp October mornings arrived, enthusiasm for outdoor ice-cream cones began to wane across the boardwalk.",
      "Astronomers watched the full moon slowly wane night after night until only a thin silver crescent remained.",
      "Once newer smartphones added night-mode lenses, sales of bulky external flash attachments started to wane."
    ]
  },
  {
    "id": "medium_180_wary",
    "word": "Wary",
    "pos": "adj.",
    "tier": "medium",
    "definition": "cautious about danger",
    "sentences": [
      "Wild deer near busy highways grow wary of headlights and freeze at the slightest metallic click.",
      "Having been burned by hidden fees in earlier contracts, small-business owners read every new lease clause with a wary eye.",
      "Mountain guides stay wary of warm midday sun loosening heavy spring snow slabs overhead."
    ]
  },
  {
    "id": "medium_181_zealous",
    "word": "Zealous",
    "pos": "adj.",
    "tier": "medium",
    "definition": "full of eager enthusiasm",
    "sentences": [
      "A group of zealous birders stood shivering on the breakwater at 4:30 a.m. hoping to glimpse a rare snowy owl.",
      "While neighbors admired the volunteer's zealous dedication to composting, some found her daily bin audits overly intense.",
      "Fans showed zealous loyalty to the minor-league club, painting banners through rainstorms."
    ]
  },
  {
    "id": "hard_1_alacrity",
    "word": "Alacrity",
    "pos": "n.",
    "tier": "hard",
    "definition": "cheerful eagerness; speed",
    "sentences": [
      "When volunteers were asked to help test the new telescope dome at midnight, the astronomy interns accepted with unmistakable alacrity.",
      "Moved by the urgent storm bulletin, neighboring firefighters responded with remarkable alacrity, arriving fully geared in twelve minutes.",
      "Unlike hesitant commuters, the energetic rescue dog bounded onto the ferry ramp with cheerful alacrity."
    ]
  },
  {
    "id": "hard_2_arcane",
    "word": "Arcane",
    "pos": "adj.",
    "tier": "hard",
    "definition": "known only to a few; mysterious",
    "sentences": [
      "Written in medieval guild shorthand, the alchemy ledger remained arcane even to experienced Latin paleographers.",
      "Cricket's complex infield scoring conventions often strike first-time American spectators as delightfully arcane.",
      "Decades of arcane tax-code exceptions forced small bakery owners to hire specialized accountants."
    ]
  },
  {
    "id": "hard_3_ascetic",
    "word": "Ascetic",
    "pos": "adj.",
    "tier": "hard",
    "definition": "living with strict self-discipline",
    "sentences": [
      "Living in an unheated stone cabin with one wool blanket and simple lentil meals, the philosopher followed a strictly ascetic routine.",
      "Visitors contrasted the abbey's austere, ascetic dining hall with the ornate gold-leaf cathedrals of nearby capitals.",
      "Before championship bouts, wrestlers adopt an ascetic training camp free of sweets, late nights, or distractions."
    ]
  },
  {
    "id": "hard_4_dearth",
    "word": "Dearth",
    "pos": "n.",
    "tier": "hard",
    "definition": "a scarcity",
    "sentences": [
      "Three consecutive dry winters left valley orchards facing a critical dearth of snowmelt for summer irrigation.",
      "Historians noted a frustrating dearth of firsthand diaries written by nineteenth-century lighthouse keepers.",
      "Because few high schools offered Latin locally, universities noticed a growing dearth of applicants prepared for classical philology."
    ]
  },
  {
    "id": "hard_5_defunct",
    "word": "Defunct",
    "pos": "adj.",
    "tier": "hard",
    "definition": "no longer existing or functioning",
    "sentences": [
      "Urban planners converted the defunct nineteenth-century rail viaduct—abandoned since freight lines closed in 1978—into an elevated park.",
      "Tech archivists rescued rare font cartridges built for a defunct computer company that shuttered decades ago.",
      "Weeds pushed through cracked asphalt outside the defunct drive-in theater whose marquee had gone dark."
    ]
  },
  {
    "id": "hard_6_desultory",
    "word": "Desultory",
    "pos": "adj.",
    "tier": "hard",
    "definition": "lacking a plan or purpose; halfhearted",
    "sentences": [
      "Too exhausted by heat to practice full plays, the team drifted through a desultory round of casual passing drills.",
      "After an energetic opening chapter, the travelogue devolved into desultory diary jottings about missed trains and lukewarm soup.",
      "Glancing lazily out the window, the bored clerk made desultory checkmarks down half of the inventory sheet."
    ]
  },
  {
    "id": "hard_7_disparage",
    "word": "Disparage",
    "pos": "v.",
    "tier": "hard",
    "definition": "to criticize or belittle",
    "sentences": [
      "Rather than disparage rival bakers' sourdough loaves, Sofia praised their crust and focused on perfecting her own rye.",
      "Literary snobs used to disparage detective paperbacks as trivial pulp until scholars revealed their sharp social commentary.",
      "Reviewers noted that the candidate did not need to disparage his opponent's background when policy numbers spoke clearly."
    ]
  },
  {
    "id": "hard_8_ebullient",
    "word": "Ebullient",
    "pos": "adj.",
    "tier": "hard",
    "definition": "overflowing with enthusiasm",
    "sentences": [
      "Leaping off the podium and hugging every cellist, the conductor radiated ebullient joy after the premiere's encore.",
      "Letters written during her first spring in Paris capture the young painter's ebullient spirit and boundless curiosity.",
      "Even after an eight-hour bus ride, the ebullient camp counselors greeted arriving campers with songs and confetti."
    ]
  },
  {
    "id": "hard_9_engender",
    "word": "Engender",
    "pos": "v.",
    "tier": "hard",
    "definition": "to cause or produce",
    "sentences": [
      "Transparent public dashboards detailing repair spending helped engender civic trust between residents and transit officials.",
      "Secret backroom zoning exemptions tend to engender cynicism among neighborhood associations.",
      "Shared summer field research can engender lifelong friendships among marine biology undergraduates."
    ]
  },
  {
    "id": "hard_10_ennui",
    "word": "Ennui",
    "pos": "n.",
    "tier": "hard",
    "definition": "boredom; listlessness",
    "sentences": [
      "Rainbound for ten straight days in the quiet resort village, restless teenagers succumbed to heavy afternoon ennui.",
      "To escape the numbing ennui of repetitive assembly-line stamping, the mechanic began sketching glider wings at lunch.",
      "Novels of late-nineteenth-century drawing rooms often portray characters drifting through aristocratic ennui."
    ]
  },
  {
    "id": "hard_11_esoteric",
    "word": "Esoteric",
    "pos": "adj.",
    "tier": "hard",
    "definition": "understood by only a few",
    "sentences": [
      "While general readers struggled with the monograph's esoteric topology proofs, five fellow mathematicians praised its elegance.",
      "Rarely performed outside conservatory halls, the twelfth-century choral piece appeals largely to esoteric tastes.",
      "Software manuals packed with esoteric compiler acronyms confuse everyday office users seeking simple instructions."
    ]
  },
  {
    "id": "hard_12_facile",
    "word": "Facile",
    "pos": "adj.",
    "tier": "hard",
    "definition": "superficial; overly simple",
    "sentences": [
      "Historians criticized the documentary for offering a facile explanation—blaming the entire economic crash on a single greedy banker.",
      "Refusing to settle for facile slogans about 'working harder,' the study examined housing costs and childcare schedules.",
      "With a facile wave of his hand, the pundit dismissed decades of hydrological engineering as simple plumbing."
    ]
  },
  {
    "id": "hard_13_fastidious",
    "word": "Fastidious",
    "pos": "adj.",
    "tier": "hard",
    "definition": "very picky about details",
    "sentences": [
      "Known for her fastidious attention to detail, the master watchmaker spent hours calibrating microscopic gear teeth.",
      "The microbiologist maintained fastidious sterilization protocols to prevent contamination of the viral culture.",
      "A fastidious editor will scrutinize not merely spelling and grammar, but cadence, pacing, and tonal consistency."
    ]
  },
  {
    "id": "hard_14_forfeit",
    "word": "Forfeit",
    "pos": "v.",
    "tier": "hard",
    "definition": "to give up or lose",
    "sentences": [
      "Arriving thirty minutes past kickoff forced the visiting soccer squad to forfeit the regional tournament match.",
      "Travelers who cancel nonrefundable rail passes within two hours of departure automatically forfeit the ticket fare.",
      "Rather than forfeit her right to inspect the land, the conservationist declined the early buyout check."
    ]
  },
  {
    "id": "hard_15_garrulous",
    "word": "Garrulous",
    "pos": "adj.",
    "tier": "hard",
    "definition": "excessively talkative",
    "sentences": [
      "Even a brief errand to buy stamps stretched to forty minutes whenever the garrulous shopkeeper launched into family stories.",
      "Normally quiet in morning staff briefings, the chemist grew delightfully garrulous over dinner whenever old lab mishaps came up.",
      "The garrulous tour guide kept chatting nonstop through every gallery, leaving visitors barely a moment for quiet reflection."
    ]
  },
  {
    "id": "hard_16_harbinger",
    "word": "Harbinger",
    "pos": "n.",
    "tier": "hard",
    "definition": "a sign of what is to come",
    "sentences": [
      "Spotting the first returning barn swallows skimming over thawed ponds is greeted by farmers as a welcome harbinger of spring.",
      "Economists viewed rising cardboard-box factory orders as an early harbinger of stronger holiday retail shipping.",
      "Sudden silence among forest songbirds can act as an eerie harbinger of an approaching hawk or storm."
    ]
  },
  {
    "id": "hard_17_iconoclast",
    "word": "Iconoclast",
    "pos": "n.",
    "tier": "hard",
    "definition": "one who attacks established beliefs",
    "sentences": [
      "The modernist architect was hailed as an iconoclast who dismantled century-old dogmas of classical ornamentation.",
      "In the conservative world of academic economics, she was an outspoken iconoclast who challenged market efficiency.",
      "Galileo proved to be an iconoclast whose astronomical observations unsettled traditional geocentric worldviews."
    ]
  },
  {
    "id": "hard_18_ineffable",
    "word": "Ineffable",
    "pos": "adj.",
    "tier": "hard",
    "definition": "too great to be put into words",
    "sentences": [
      "Standing atop the alpine precipice as dawn broke, the traveler experienced a sense of ineffable wonder.",
      "The survivor described an ineffable sorrow that words could scarcely articulate.",
      "Mystics of that ancient tradition believed the divine essence was fundamentally ineffable and beyond human language."
    ]
  },
  {
    "id": "hard_19_inscrutable",
    "word": "Inscrutable",
    "pos": "adj.",
    "tier": "hard",
    "definition": "impossible to understand",
    "sentences": [
      "Maintaining an inscrutable poker face, the chess champion revealed neither triumph nor alarm when her opponent attacked.",
      "Decoded only in fragments, the bronze tablet's inscrutable symbols still leave epigraphers guessing at the ritual's purpose.",
      "Though teammates read her calm stare as inscrutable, the captain was quietly calculating wind drift for the final shot."
    ]
  },
  {
    "id": "hard_20_insipid",
    "word": "Insipid",
    "pos": "adj.",
    "tier": "hard",
    "definition": "dull; lacking flavor or interest",
    "sentences": [
      "After tasting vibrant street-market curries all week, travelers found the hotel's overboiled pasta distressingly insipid.",
      "Film critics panned the sequel's insipid dialogue, noting that every line sounded copied from greeting cards.",
      "Even sparkling cinematography could not rescue a plot built around bland, insipid villains."
    ]
  },
  {
    "id": "hard_21_insurmountable",
    "word": "Insurmountable",
    "pos": "adj.",
    "tier": "hard",
    "definition": "impossible to overcome",
    "sentences": [
      "With forty miles of sheer glacier crevasses blocking the pass before dusk, the rescue team faced an almost insurmountable barrier.",
      "Doubling tutoring grants turned what looked like an insurmountable literacy gap into steady annual gains.",
      "For an independent baker, competing against global conglomerates once seemed like an insurmountable financial hurdle."
    ]
  },
  {
    "id": "hard_22_laconic",
    "word": "Laconic",
    "pos": "adj.",
    "tier": "hard",
    "definition": "using very few words",
    "sentences": [
      "Known for his laconic temperament, the sheriff replied to the reporter's barrage of questions with a simple nod.",
      "The Spartan general sent a laconic message containing only a single monosyllabic word: 'If.'",
      "Her laconic email style was initially mistaken for rudeness, though colleagues soon realized it was merely efficiency."
    ]
  },
  {
    "id": "hard_23_loquacious",
    "word": "Loquacious",
    "pos": "adj.",
    "tier": "hard",
    "definition": "talkative",
    "sentences": [
      "Paired across the dinner table, the shy archivist listened patiently while his loquacious cousin recounted three decades of travel.",
      "Caffeine turned the usually reserved librarian into a surprisingly loquacious host, eager to recommend mystery novels.",
      "In contrast to her taciturn grandfather, seven-year-old Tessa remained famously loquacious from breakfast until bedtime."
    ]
  },
  {
    "id": "hard_24_magnanimous",
    "word": "Magnanimous",
    "pos": "adj.",
    "tier": "hard",
    "definition": "generous and forgiving",
    "sentences": [
      "In a magnanimous gesture after winning the close championship, the captain invited the defeated goalie to share the stage tribute.",
      "Rather than hold a grudge over the harsh review, the magnanimous novelist publicly praised her critic's later essay.",
      "Donating prize royalties to fund fellowships for younger rivals marked a strikingly magnanimous career milestone."
    ]
  },
  {
    "id": "hard_25_mercurial",
    "word": "Mercurial",
    "pos": "adj.",
    "tier": "hard",
    "definition": "unpredictably changeable",
    "sentences": [
      "The director's mercurial temperament kept the film crew perpetually on edge, unsure whether praise or fury awaited them.",
      "Investors grew wary of the cryptocurrency's mercurial price swings, which wiped out gains overnight.",
      "Spring weather in the Scottish Highlands is notoriously mercurial, swinging from balmy sunshine to hail within minutes."
    ]
  },
  {
    "id": "hard_26_misanthropic",
    "word": "Misanthropic",
    "pos": "adj.",
    "tier": "hard",
    "definition": "disliking humankind",
    "sentences": [
      "Building high thorn hedges and refusing every neighbor's greeting earned the hermit an unfair reputation as a misanthropic recluse.",
      "Beneath the satirist's darkly misanthropic jokes about human vanity lay genuine despair over wasted talent.",
      "Unlike cheerful civic comedies, the bleak play portrayed a misanthropic landlord who resented every tenant."
    ]
  },
  {
    "id": "hard_27_multifarious",
    "word": "Multifarious",
    "pos": "adj.",
    "tier": "hard",
    "definition": "many and varied",
    "sentences": [
      "Ranging from medieval astrolabes to vintage neon signs, the museum's multifarious collection reflects five curators' wild curiosity.",
      "Coral reefs shelter a multifarious array of sea slugs, cleaner shrimp, and neon parrotfish within a single acre.",
      "Running a small-town newspaper demands multifarious skills—reporting fires, selling ads, and repairing jammed presses."
    ]
  },
  {
    "id": "hard_28_munificent",
    "word": "Munificent",
    "pos": "adj.",
    "tier": "hard",
    "definition": "very generous",
    "sentences": [
      "Thanks to a munificent endowment from an anonymous alumna, every conservatory student now receives free cello repairs.",
      "Visitors marveled at the merchant's munificent generosity, funding clean wells across twelve drought-stricken villages.",
      "Compared with modest corporate pledges, the foundation's ten-million-dollar scholarship gift was astonishingly munificent."
    ]
  },
  {
    "id": "hard_29_nebulous",
    "word": "Nebulous",
    "pos": "adj.",
    "tier": "hard",
    "definition": "vague; unclear",
    "sentences": [
      "Investors pressed the founder for exact shipping dates instead of nebulous visions about 'reimagining urban motion.'",
      "Before clear aerial surveys arrived, nineteenth-century charts depicted the inland marsh with only nebulous dotted outlines.",
      "Students asked for concrete grading rubrics rather than nebulous advice to 'write with stronger voice.'"
    ]
  },
  {
    "id": "hard_30_notional",
    "word": "Notional",
    "pos": "adj.",
    "tier": "hard",
    "definition": "theoretical; existing only as an idea",
    "sentences": [
      "At this early sketch stage, the Mars greenhouse remains purely notional, with no metal struts yet machined.",
      "Economists built a notional budget scenario assuming zero shipping delays to test baseline warehouse capacity.",
      "Before pouring real concrete, architects walk clients through notional spatial layouts in virtual reality."
    ]
  },
  {
    "id": "hard_31_obdurate",
    "word": "Obdurate",
    "pos": "adj.",
    "tier": "hard",
    "definition": "stubborn",
    "sentences": [
      "Despite hours of compassionate pleading from family and mentors, the young rebel remained obdurate in his defiance.",
      "The landlord proved obdurate, refusing to negotiate a lease extension even as tenants faced displacement.",
      "Historians condemned the monarch's obdurate resistance to modest parliamentary reforms."
    ]
  },
  {
    "id": "hard_32_obsequious",
    "word": "Obsequious",
    "pos": "adj.",
    "tier": "hard",
    "definition": "overly eager to please",
    "sentences": [
      "Laughing loudly at even the director's weakest puns, the obsequious assistant agreed with every memo before reading page two.",
      "Novelists often contrast independent-minded elders with obsequious courtiers eager to flatter whoever holds the purse.",
      "Rather than hire obsequious yes-men, the engineering chief welcomed blunt peers willing to flag design flaws."
    ]
  },
  {
    "id": "hard_33_obviate",
    "word": "Obviate",
    "pos": "v.",
    "tier": "hard",
    "definition": "to make unnecessary",
    "sentences": [
      "Adding automatic rainwater cisterns to every rooftop would obviate the need to haul irrigation tanks up steep terraces.",
      "Clear color-coded tram signs at arrival gates obviate confusing announcements over muffled loudspeakers.",
      "Pre-assembled steel bridge spans did much to obviate months of disruptive riverbank scaffolding."
    ]
  },
  {
    "id": "hard_34_ostensible",
    "word": "Ostensible",
    "pos": "adj.",
    "tier": "hard",
    "definition": "apparent, but not necessarily true",
    "sentences": [
      "Although the ostensible reason for closing the library wing was carpet cleaning, insiders knew roof leaks had ruined two bays.",
      "Critics noted that the treaty's ostensible goal was tariff relief, even while its hidden clauses shifted maritime borders.",
      "Despite his ostensible enthusiasm for camping, Leo checked into a warm inn the moment drizzle began."
    ]
  },
  {
    "id": "hard_35_parsimonious",
    "word": "Parsimonious",
    "pos": "adj.",
    "tier": "hard",
    "definition": "extremely stingy",
    "sentences": [
      "The parsimonious executive refused to approve even basic ergonomic office chairs for his hardworking programming staff.",
      "Despite his immense wealth, the miser lived a parsimonious existence in an unheated flat.",
      "Critics charged that the municipal administration was overly parsimonious when funding public libraries and parks."
    ]
  },
  {
    "id": "hard_36_paucity",
    "word": "Paucity",
    "pos": "n.",
    "tier": "hard",
    "definition": "a scarcity; a lack",
    "sentences": [
      "Biologists struggled to track nocturnal owls due to a frustrating paucity of clear sightings across dense hemlock woods.",
      "A paucity of surviving timber ships makes studying seventeenth-century Baltic hull joinery unusually difficult.",
      "Because of a regional paucity of pediatric specialists, rural clinics introduced twice-weekly telemedicine consultations."
    ]
  },
  {
    "id": "hard_37_pedantic",
    "word": "Pedantic",
    "pos": "adj.",
    "tier": "hard",
    "definition": "overly concerned with minor rules or details",
    "sentences": [
      "Rather than engage the essay's bold thesis on urban transit, the pedantic reviewer spent three pages scolding comma placement.",
      "Students grew weary of the pedantic lecturer who penalized missing hyphen spacing more harshly than flawed physics proofs.",
      "Precise legal drafting demands care, yet overly pedantic footnotes can obscure basic consumer rights."
    ]
  },
  {
    "id": "hard_38_pejorative",
    "word": "Pejorative",
    "pos": "adj.",
    "tier": "hard",
    "definition": "expressing disapproval",
    "sentences": [
      "Though originally a proud nickname among dockbuilders, 'tinker' eventually took on a pejorative tone suggesting sloppy repair work.",
      "Editors flagged the columnist's pejorative label for rural commuters, replacing it with neutral demographic terms.",
      "Historians traced how a descriptive guild term shifted into a pejorative slur during eighteenth-century trade wars."
    ]
  },
  {
    "id": "hard_39_pellucid",
    "word": "Pellucid",
    "pos": "adj.",
    "tier": "hard",
    "definition": "transparently clear",
    "sentences": [
      "Looking down through thirty feet of pellucid glacier meltwater, divers could count individual pebbles along the lakebed.",
      "Readers treasured the essayist's pellucid style, where intricate astronomical math unfolded with effortless clarity.",
      "Against a pellucid autumn sky devoid of haze, distant snowcapped volcanoes stood out in razor focus."
    ]
  },
  {
    "id": "hard_40_perfunctory",
    "word": "Perfunctory",
    "pos": "adj.",
    "tier": "hard",
    "definition": "done routinely, without care",
    "sentences": [
      "Instead of checking every brake caliper closely, the rushed mechanic gave the truck a perfunctory thirty-second glance.",
      "Audience members sensed the tired pianist's perfunctory bow lacked the warmth of her earlier concerts.",
      "Inspectors fined the plant after proving its nightly safety checklist had become a perfunctory box-ticking ritual."
    ]
  },
  {
    "id": "hard_41_pernicious",
    "word": "Pernicious",
    "pos": "adj.",
    "tier": "hard",
    "definition": "harmful in a gradual, subtle way",
    "sentences": [
      "Public health studies exposed the pernicious effect of chronic low-level lead dust accumulating quietly in older classrooms.",
      "Far more dangerous than loud disputes, whispered rumors exerted a pernicious influence on neighborhood solidarity.",
      "Ecologists warned that invasive reed beds slowly cause pernicious oxygen drops beneath calm marsh waters."
    ]
  },
  {
    "id": "hard_42_perspicacious",
    "word": "Perspicacious",
    "pos": "adj.",
    "tier": "hard",
    "definition": "having keen insight",
    "sentences": [
      "Spotting a subtle mismatch in shipping weights everyone else ignored, the perspicacious auditor uncovered the smuggling ring.",
      "Book reviews praised the perspicacious young historian for linking wheat futures directly to nineteenth-century rail strikes.",
      "With perspicacious timing, the coach shifted to a zone press moments before the rival point guard tired."
    ]
  },
  {
    "id": "hard_43_prefigure",
    "word": "Prefigure",
    "pos": "v.",
    "tier": "hard",
    "definition": "to hint at beforehand",
    "sentences": [
      "Critics noted how the painter's brooding 1912 charcoal sketches seemed to prefigure the stark angular murals of her later career.",
      "Quiet neighborhood tool libraries built in the 1970s helped prefigure today's widespread sharing economy.",
      "Early brass calculating wheels did much to prefigure the programmable logic circuits of the twentieth century."
    ]
  },
  {
    "id": "hard_44_prodigal",
    "word": "Prodigal",
    "pos": "adj.",
    "tier": "hard",
    "definition": "wastefully extravagant",
    "sentences": [
      "Throwing lavish week-long banquets with imported ice sculptures, the prodigal heir drained his family estate within five years.",
      "Astronomers joke that giant blue stars live prodigal lives, burning through hydrogen fuel millions of times faster than our sun.",
      "After decades of prodigal water use across desert lawns, cities began rewarding xeriscape gardens."
    ]
  },
  {
    "id": "hard_45_protracted",
    "word": "Protracted",
    "pos": "adj.",
    "tier": "hard",
    "definition": "drawn out over time",
    "sentences": [
      "What engineers expected to be a two-week bridge resurfacing stretched into a protracted eight-month detour ordeal.",
      "Exhausted by protracted copyright lawsuits dragging across six appeals, both studios settled out of court.",
      "A protracted winter freeze kept northern shipping locks icebound well into late April."
    ]
  },
  {
    "id": "hard_46_quixotic",
    "word": "Quixotic",
    "pos": "adj.",
    "tier": "hard",
    "definition": "idealistic but impractical",
    "sentences": [
      "Launching a third-party candidacy without campaign funding or party infrastructure was widely seen as a quixotic venture.",
      "Her quixotic quest to eradicate all bureaucratic red tape within six months quickly crashed against institutional reality.",
      "Though admired for their romantic idealism, the travelers' quixotic expedition through the Arctic without sled dogs was doomed."
    ]
  },
  {
    "id": "hard_47_recalcitrant",
    "word": "Recalcitrant",
    "pos": "adj.",
    "tier": "hard",
    "definition": "stubbornly uncooperative",
    "sentences": [
      "Even after two formal warnings and fines, the recalcitrant factory owner refused to install smoke scrubbers.",
      "Veterans joked that persuading the recalcitrant harbor mule onto the loading ramp took more patience than steering a schooner.",
      "Mediators finally won concessions from the recalcitrant delegate after showing how delays hurt his own district."
    ]
  },
  {
    "id": "hard_48_recant",
    "word": "Recant",
    "pos": "v.",
    "tier": "hard",
    "definition": "to publicly withdraw a belief",
    "sentences": [
      "Facing overwhelming telescope measurements that confirmed elliptical orbits, the aging astronomer chose to recant his earlier circular model.",
      "Under sharp questioning in open court, the frightened witness offered to recant his fabricated alibi.",
      "Pressured by censors, the pamphlet's author refused to recant his defense of free municipal presses."
    ]
  },
  {
    "id": "hard_49_redress",
    "word": "Redress",
    "pos": "v.",
    "tier": "hard",
    "definition": "to set right",
    "sentences": [
      "By funding free neighborhood flood barriers, the city took concrete action to redress decades of neglected drainage maintenance.",
      "Courts ordered the employer to pay back wages in order to redress systemic overtime undercounting.",
      "Oral history projects aim to redress historical omissions by recording voices omitted from official archives."
    ]
  },
  {
    "id": "hard_50_renunciation",
    "word": "Renunciation",
    "pos": "n.",
    "tier": "hard",
    "definition": "the rejection of something",
    "sentences": [
      "Her public renunciation of luxury royalties stunned the press, as she signed every future copyright over to rural schools.",
      "Monastic vows require a deliberate renunciation of personal property in favor of shared community labor.",
      "Signatories hailed the treaty's mutual renunciation of deep-sea nuclear testing as a diplomatic milestone."
    ]
  },
  {
    "id": "hard_51_repudiate",
    "word": "Repudiate",
    "pos": "v.",
    "tier": "hard",
    "definition": "to reject or refuse to accept",
    "sentences": [
      "Once leaked lab notes exposed falsified charts, the university moved swiftly to repudiate the flawed study.",
      "In her resignation letter, the diplomat felt compelled to repudiate the ambassador's unauthorized border pledge.",
      "Modern nutritional guidelines firmly repudiate the 1980s myth that all dietary fats should be eliminated."
    ]
  },
  {
    "id": "hard_52_reticent",
    "word": "Reticent",
    "pos": "adj.",
    "tier": "hard",
    "definition": "reserved; reluctant to speak",
    "sentences": [
      "Though quick to cheer teammates from the dugout, the pitching ace grew noticeably reticent when reporters crowded around his locker.",
      "Shaken by years of gossip, villagers were initially reticent about sharing wartime memories with outside researchers.",
      "Even his closest lab partners found the brilliant cryptographer reticent regarding his childhood years abroad."
    ]
  },
  {
    "id": "hard_53_sanguine",
    "word": "Sanguine",
    "pos": "adj.",
    "tier": "hard",
    "definition": "optimistic",
    "sentences": [
      "Despite early polling deficits, the campaign manager remained sanguine regarding the candidate's chances on election day.",
      "Her sanguine disposition in the face of medical setbacks gave tremendous comfort to her anxious family.",
      "While some economists forecasted a harsh recession, the central bank governor offered a far more sanguine outlook."
    ]
  },
  {
    "id": "hard_54_stymie",
    "word": "Stymie",
    "pos": "v.",
    "tier": "hard",
    "definition": "to prevent or greatly hinder",
    "sentences": [
      "Frozen soil and missing crane permits combined to stymie foundation crews trying to pour concrete before November.",
      "Strict cryptographic keys help stymie automated thieves attempting to intercept banking traffic.",
      "A single missing signature on an interstate easement threatened to stymie the regional bike trail for another year."
    ]
  },
  {
    "id": "hard_55_subsume",
    "word": "Subsume",
    "pos": "v.",
    "tier": "hard",
    "definition": "to include within something larger",
    "sentences": [
      "Under the restructured university charter, the new School of Earth Systems will subsume geology, meteorology, and oceanography.",
      "Physicists sought a single thermodynamic framework elegant enough to subsume both steam engines and black-hole radiation.",
      "Rather than subsume small neighborhood festivals under one corporate banner, arts councils funded each independently."
    ]
  },
  {
    "id": "hard_56_supersede",
    "word": "Supersede",
    "pos": "v.",
    "tier": "hard",
    "definition": "to take the place of",
    "sentences": [
      "Digital sea charts updated hourly by satellite soon came to supersede folded paper maps on commercial bridge consoles.",
      "Section 14 of the revised municipal code explicitly states that current safety rules supersede all 1954 wiring permits.",
      "Silent electric buses began to supersede noisy diesel coaches across downtown routes."
    ]
  },
  {
    "id": "hard_57_surmise",
    "word": "Surmise",
    "pos": "v.",
    "tier": "hard",
    "definition": "to guess without firm evidence",
    "sentences": [
      "Finding warm ashes inside the stove and half-chopped kindling on the porch, hikers could only surmise that the ranger had stepped out moments earlier.",
      "Without surviving blueprints, archaeologists must surmise how Roman crane crews lifted marble capitals sixty feet.",
      "From the muffled cheers echoing down the corridor, interns were able to surmise that the space probe had landed safely."
    ]
  },
  {
    "id": "hard_58_sycophant",
    "word": "Sycophant",
    "pos": "n.",
    "tier": "hard",
    "definition": "a flatterer who seeks favor",
    "sentences": [
      "Every court has at least one fawning sycophant ready to applaud bad poetry just to stay on the guest list.",
      "Recognizing an opportunistic sycophant when he saw one, the mayor ignored flattery and asked blunt engineers for honest criticism.",
      "Rather than surround himself with any flattering sycophant, the editor promoted writers who challenged his drafts."
    ]
  },
  {
    "id": "hard_59_taciturn",
    "word": "Taciturn",
    "pos": "adj.",
    "tier": "hard",
    "definition": "habitually silent",
    "sentences": [
      "The taciturn lighthouse keeper rarely spoke more than three sentences during his weekly supply runs into port.",
      "In stark contrast to his garrulous sister, Julian was naturally taciturn and preferred contemplative solitude.",
      "The author's taciturn demeanor in public interviews stood in contrast to the exuberant richness of his prose."
    ]
  },
  {
    "id": "hard_60_venerate",
    "word": "Venerate",
    "pos": "v.",
    "tier": "hard",
    "definition": "to regard with deep respect",
    "sentences": [
      "In many indigenous societies, communities deeply venerate their elders for preserving generational wisdom and oral histories.",
      "Music lovers travel from around the world to venerate the historic church where Bach composed his greatest cantatas.",
      "Biographers noted that Lincoln came to venerate the principles articulated in the Declaration of Independence."
    ]
  },
  {
    "id": "hard_61_verisimilitude",
    "word": "Verisimilitude",
    "pos": "n.",
    "tier": "hard",
    "definition": "the appearance of being true",
    "sentences": [
      "Stitching authentic horsehair upholstery and hand-forged nails gave the period film set astonishing historical verisimilitude.",
      "Critics admired the courtroom novel's verisimilitude, noting that its procedural dialogue rang true to experienced trial lawyers.",
      "Using genuine coastal fog recordings added eerie verisimilitude to the radio play's lighthouse scene."
    ]
  },
  {
    "id": "hard_62_veritable",
    "word": "Veritable",
    "pos": "adj.",
    "tier": "hard",
    "definition": "real; genuine (used for emphasis)",
    "sentences": [
      "When spring snowmelt hit warm cedar bark, the botanical garden became a veritable kaleidoscope of blooming wild orchids.",
      "Stocked with rare Arabic astrolabes and early Portuguese portolan charts, the basement room held a veritable treasure trove for historians.",
      "After forty quiet years of obscurity, the baker's corner shop suddenly faced a veritable stampede of weekend pastry hunters."
    ]
  }
];

export const VOCAB_MAP: Record<string, VocabWord> = Object.fromEntries(
  VOCAB_LIST.map((word) => [word.id, word])
);
