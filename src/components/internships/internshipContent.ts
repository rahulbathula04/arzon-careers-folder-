import {
  PRICE_ESSENTIAL,
  PRICE_CAREER,
  PRICE_ELITE,
  WA_ROLE_MESSAGES,
  type WaRoleKey,
} from "@/components/landing/constants";

/**
 * Copy for /internships. Prices, phone, cohort and proof links come from
 * constants.ts and reviews.ts; this file holds only the page's own wording.
 * Anything not yet confirmed by Arzon is shown as a neutral line, never as a
 * claim (see the "Still unverified" list in the copy doc).
 */

export interface InternshipRole {
  key: WaRoleKey;
  name: string;
  status: "open" | "enquire";
  tasks: string;
  produce: string;
  message: string;
  ref: string;
}

export const INTERNSHIP_ROLES: InternshipRole[] = [
  {
    key: "pv",
    name: "Pharmacovigilance",
    status: "open",
    tasks:
      "Check whether a case is valid. Code events in MedDRA. Decide the 7-day or 15-day reporting clock. Draft a CIOMS-I or MedWatch narrative.",
    produce: "25+ synthetic or de-identified cases, coded and narrated",
    message: WA_ROLE_MESSAGES.pv,
    ref: "INT-ROLE-PV",
  },
  {
    key: "cdm",
    name: "Clinical Data Management",
    status: "enquire",
    tasks: "Review eCRF entries. Raise and resolve discrepancy queries.",
    produce: "Discrepancy queries on simulated study data",
    message: WA_ROLE_MESSAGES.cdm,
    ref: "INT-ROLE-CDM",
  },
  {
    key: "mc",
    name: "Medical Coding",
    status: "enquire",
    tasks: "Assign ICD-10-CM and CPT codes from charts. Audit coding accuracy.",
    produce: "Audited chart encodings",
    message: WA_ROLE_MESSAGES.mc,
    ref: "INT-ROLE-MC",
  },
  {
    key: "ra",
    name: "Regulatory Affairs",
    status: "enquire",
    tasks: "Ask us for the task list for this role. We share it on enquiry.",
    produce: "Shared on enquiry",
    message: WA_ROLE_MESSAGES.ra,
    ref: "INT-ROLE-RA",
  },
];

export const TWELVE_WEEKS: Array<{ weeks: string; focus: string; doing: string; handIn: string }> = [
  {
    weeks: "1",
    focus: "Reading a case",
    doing:
      "Learn the four elements that make a case valid: identifiable patient, reporter, suspect drug and event. Check practice cases.",
    handIn: "A batch of cases triaged as valid or not, with reasons",
  },
  {
    weeks: "2",
    focus: "Coding events",
    doing: "Move through the MedDRA hierarchy and choose the right term for each reported event.",
    handIn: "Coded event list, reviewed",
  },
  {
    weeks: "3",
    focus: "Seriousness and assessment",
    doing: "Decide seriousness and expectedness from the case details.",
    handIn: "Assessment notes on practice cases",
  },
  {
    weeks: "4",
    focus: "Reporting clocks",
    doing: "Work out whether a case falls under the 7-day or 15-day expedited clock, and the due date.",
    handIn: "Clock sheet for a batch of cases",
  },
  {
    weeks: "5",
    focus: "Writing narratives",
    doing: "Write case narratives in CIOMS-I and MedWatch style.",
    handIn: "Narratives with line-by-line feedback",
  },
  {
    weeks: "6",
    focus: "End-to-end processing",
    doing: "Take cases from intake to completion in the Argus-style simulator.",
    handIn: "Completed simulator cases",
  },
  {
    weeks: "7",
    focus: "Quality and follow-up",
    doing: "Find errors in another case and draft follow-up queries.",
    handIn: "Error log with corrections",
  },
  {
    weeks: "8",
    focus: "Checkpoint",
    doing: "A timed case set scored against a rubric.",
    handIn: "Scorecard and gap list",
  },
  {
    weeks: "9-10",
    focus: "Capstone, part 1",
    doing: "Process a larger batch of synthetic or de-identified cases end to end.",
    handIn: "25+ cases",
  },
  {
    weeks: "11",
    focus: "Capstone, part 2",
    doing: "Polish your strongest narratives and assemble your work.",
    handIn: "Your portfolio of reviewed work",
  },
  {
    weeks: "12",
    focus: "Interview readiness",
    doing:
      "Mock interviews built on real case tasks. CV and LinkedIn review (Recruiter and 1-on-1 tracks).",
    handIn: "Interview feedback",
  },
];

export interface FeeTier {
  id: "foundation" | "recruiter" | "one_on_one";
  name: string;
  price: string;
  bestIf: string;
  ref: string;
  features: Array<{ label: string; included: boolean }>;
}

export const FEE_TIERS: FeeTier[] = [
  {
    id: "foundation",
    name: "Foundation",
    price: PRICE_ESSENTIAL,
    bestIf: "You learn well on your own",
    ref: "INT-TIER-FOUNDATION",
    features: [
      { label: "Self-paced core labs", included: true },
      { label: "Completion certificate with public /verify link", included: true },
      { label: "8 weeks of live mentor sessions", included: false },
      { label: "Live case walkthroughs", included: false },
      { label: "Mentor answers to your doubts", included: false },
      { label: "1:1 mock interviews and career support", included: false },
      { label: "Senior mentor paired 1:1", included: false },
      { label: "Priority interview preparation", included: false },
      { label: "ATS CV and LinkedIn rewrite", included: false },
    ],
  },
  {
    id: "recruiter",
    name: "Recruiter",
    price: PRICE_CAREER,
    bestIf: "You want live feedback and interview practice",
    ref: "INT-TIER-RECRUITER",
    features: [
      { label: "Self-paced core labs", included: true },
      { label: "Completion certificate with public /verify link", included: true },
      { label: "8 weeks of live mentor sessions", included: true },
      { label: "Live case walkthroughs", included: true },
      { label: "Mentor answers to your doubts", included: true },
      { label: "1:1 mock interviews and career support", included: true },
      { label: "Senior mentor paired 1:1", included: false },
      { label: "Priority interview preparation", included: false },
      { label: "ATS CV and LinkedIn rewrite", included: false },
    ],
  },
  {
    id: "one_on_one",
    name: "1-on-1",
    price: PRICE_ELITE,
    bestIf: "You want a senior mentor paired with you",
    ref: "INT-TIER-1ON1",
    features: [
      { label: "Self-paced core labs", included: true },
      { label: "Completion certificate with public /verify link", included: true },
      { label: "8 weeks of live mentor sessions", included: true },
      { label: "Live case walkthroughs", included: true },
      { label: "Mentor answers to your doubts", included: true },
      { label: "1:1 mock interviews and career support", included: true },
      { label: "Senior mentor paired 1:1", included: true },
      { label: "Priority interview preparation", included: true },
      { label: "ATS CV and LinkedIn rewrite", included: true },
    ],
  },
];

export const FOR_YOU = [
  "You are in your final year, or recently graduated, in B.Pharm, Pharm.D, M.Pharm, or B.Sc or M.Sc in Life Sciences or Allied Health",
  "You want to learn by doing cases, not by watching lectures",
  "You're happy to be corrected on your work",
  "You'd rather test yourself free before paying",
];

export const NOT_FOR_YOU = [
  "You want a job guarantee or a placement promise",
  "You want a theory-only certificate for your CV",
  "You need a loan, EMI or income-share agreement to pay",
  "You can't commit the time the cases need",
  "You're looking for a hospital or clinical pharmacy role",
];

export const FAQS: Array<{ q: string; a: string }> = [
  {
    q: "Do you guarantee a job?",
    a: "No. No institute controls how many freshers a company hires. We promise the work: cases processed, narratives written, mock interviews, and a certificate anyone can verify. If anyone promises you a placement, ask to see it in writing.",
  },
  {
    q: "What does it cost, and is anything extra?",
    a: `${PRICE_ESSENTIAL}, ${PRICE_CAREER} or ${PRICE_ELITE}, all-inclusive. No loans, no EMI, no income-share agreement. Ask us on WhatsApp if you want the fee breakdown before you decide.`,
  },
  {
    q: "How many hours a week does it take?",
    a: "Weekly hours and live-session timings depend on your track and cohort. Ask us on WhatsApp for the exact schedule before you enrol. Foundation is self-paced inside the 12 weeks. Recruiter and 1-on-1 add live mentor sessions across weeks 1 to 8.",
  },
  {
    q: "Do I practise on real Argus or Medidata software?",
    a: "No. You practise on Arzon's Argus-style case simulator and EDC discrepancy simulation, using synthetic or de-identified cases. The workflow and your judgement transfer. Employers train new hires on their own licensed systems.",
  },
  {
    q: "How does certificate verification work, and what does it prove?",
    a: "Every certificate has a QR code and a unique ID. Anyone, including an employer, can check it at /verify. It is issued by an ISO 9001:2015 QMS-certified organisation. That certification covers Arzon's quality system, not you personally, and we do not claim any employer recognises the certificate.",
  },
  {
    q: "What is the refund policy?",
    a: "Fees are non-refundable once your enrolment is confirmed. Take the free diagnostic and sample case first, and ask us anything on WhatsApp before you pay. The full policy is on the refund page.",
  },
  {
    q: "Who can join?",
    a: "Final-year students and graduates in B.Pharm, Pharm.D, M.Pharm, and B.Sc or M.Sc in Life Sciences or Allied Health. Ask us on WhatsApp if your degree is different.",
  },
  {
    q: "How hard is it for a fresher to get hired in this field?",
    a: "Hiring depends on each company's headcount and timing, which we don't control, so we don't publish placement percentages. What we can show is the method: 164 job descriptions, the tasks they list, and a free test of whether you can do them.",
  },
  {
    q: 'What does "JD-based" mean?',
    a: "We read 164 real entry-level job descriptions and listed the tasks they ask for. Each week of the programme trains one of those tasks.",
  },
  {
    q: "Which track should I pick?",
    a: "Foundation if you learn well on your own. Recruiter if you want live feedback and interview practice. 1-on-1 if you want a senior mentor working with you directly. Not sure? Ask us on WhatsApp.",
  },
];
