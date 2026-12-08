import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, MessageCircle, ArrowRight, ShieldCheck, BadgeCheck, MapPin, Building2, Tv } from "lucide-react";
import "@/styles/internships.css";
import { WhatsAppLink } from "@/components/common/WhatsAppLink";
import {
  ADDRESS,
  COUNSELLOR_PHONE_DISPLAY,
  INTERNSHIP_WA_MESSAGE,
  LINKS,
  NEXT_COHORT,
  PROOF,
  waMessageWithRef,
} from "@/components/landing/constants";
import { EXTERNAL_RATINGS, REVIEWS } from "@/data/reviews";
import { CallbackFallback } from "./CallbackFallback";
import { FAQS, FEE_TIERS, FOR_YOU, INTERNSHIP_ROLES, NOT_FOR_YOU, TWELVE_WEEKS } from "./internshipContent";

/** WhatsApp button used across the page. The sentence is fixed; Ref marks the placement. */
function WaButton({
  refCode,
  source,
  children = "Chat on WhatsApp",
  message = INTERNSHIP_WA_MESSAGE,
  className = "arzon-button-primary",
  hero = false,
}: {
  refCode: string;
  source: string;
  children?: string;
  message?: string;
  className?: string;
  hero?: boolean;
}) {
  return (
    <WhatsAppLink
      message={waMessageWithRef(message, refCode)}
      source={source}
      logLead={false}
      className={className}
      {...(hero ? { "data-hero-wa": "true", "data-cta": "primary" } : {})}
    >
      <MessageCircle className="h-4 w-4" aria-hidden />
      {children}
    </WhatsAppLink>
  );
}

const THIRD_PARTY_REVIEWS = REVIEWS.filter(
  (r) =>
    r.source === "Google Business Profile" &&
    (r.domain === "Pharmacovigilance" || r.domain === "Medical Coding" || r.domain === "Clinical Research"),
).slice(0, 3);

const FIRST_PARTY_REVIEWS = REVIEWS.filter((r) => r.sourceKind === "first-party").slice(0, 3);


const IMG = "/images/internships";


/** Illustrative product screen: the five checks of a practice case. No outcomes shown. */
function CaseWorkspace() {
  const rows: Array<[string, string, string[]]> = [
    ["1", "Is the case valid?", ["Patient", "Reporter", "Suspect drug", "Event"]],
    ["2", "Code the event", ["MedDRA hierarchy", "Preferred term"]],
    ["3", "Seriousness and causality", ["Criteria", "Expectedness"]],
    ["4", "Reporting clock", ["7-day", "15-day"]],
    ["5", "Write the narrative", ["CIOMS-I", "MedWatch"]],
  ];
  return (
    <div className="int-win" role="img" aria-label="Illustration of the practice case workspace with five checks">
      <div className="int-win__bar">
        <span /><span /><span />
        <b>Practice case · synthetic data</b>
      </div>
      <ol className="int-win__list">
        {rows.map(([n, t, chips]) => (
          <li key={n}>
            <span className="int-win__n">{n}</span>
            <div>
              <div className="int-win__t">{t}</div>
              <div className="int-win__chips">
                {chips.map((c) => (<em key={c}>{c}</em>))}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="int-win__foot">Illustrative screen. Synthetic data, no real patients.</div>
    </div>
  );
}

function WeekTrack() {
  return (
    <div className="int-track" aria-hidden>
      <div className="int-track__blocks">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className={i < 8 ? "is-practice" : "is-capstone"}>{i + 1}</span>
        ))}
      </div>
      <div className="int-track__legend"><span>Weeks 1-8 · Practice</span><span>Weeks 9-12 · Capstone</span></div>
    </div>
  );
}

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".int-reveal"));
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((e) => e.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

export function InternshipLanding() {
  const cohort = NEXT_COHORT;
  const [degree, setDegree] = useState<string | null>(null);
  const [roleKey, setRoleKey] = useState<string>(INTERNSHIP_ROLES[0].key);
  const activeRole = INTERNSHIP_ROLES.find((r) => r.key === roleKey) ?? INTERNSHIP_ROLES[0];
  const heroMessage = degree ? `${INTERNSHIP_WA_MESSAGE} I'm a ${degree} student.` : INTERNSHIP_WA_MESSAGE;
  useReveal();

  return (
    <div className="int-page">
      <nav className="int-localnav" aria-label="On this page">
        <div className="int-wrap int-localnav__row">
          <a href="#top" className="int-localnav__title">Internships</a>
          <div className="int-localnav__links">
            <a href="#what-you-get">What you get</a>
            <a href="#weeks">12 weeks</a>
            <a href="#fees">Fees</a>
            <a href="#faq">FAQ</a>
          </div>
          <WaButton refCode="INT-LOCALNAV" source="int_localnav" message={heroMessage} className="int-localnav__cta">
            Chat
          </WaButton>
        </div>
      </nav>
      {/* 1. Hero */}
      <section className="int-hero2" id="top">
        <div className="int-wrap int-hero2__grid">
          <div>
            <span className="int-brandchip">
              <img src="/brand/arzon-icon.webp" alt="" width={18} height={18} />
              Arzon Global · 12-week programme · Next cohort {cohort.startsLabel}
            </span>
            <h1 className="int-h1 int-h1--xl">
              An internship built from <em>what employers actually ask</em> freshers to do.
            </h1>
            <p className="int-lead">
              We read 164 entry-level job descriptions and built each week around a task they list. Eight weeks of
              case practice, then four weeks of applied capstone work. For B.Pharm, Pharm.D, M.Pharm and Life
              Sciences graduates.
            </p>
            <fieldset className="int-chips">
              <legend>I'm studying</legend>
              {["B.Pharm", "Pharm.D", "M.Pharm", "B.Sc / M.Sc Life Sciences", "Other"].map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`int-chip ${degree === d ? "is-on" : ""}`}
                  aria-pressed={degree === d}
                  onClick={() => setDegree(degree === d ? null : d)}
                >
                  {d}
                </button>
              ))}
            </fieldset>
            <div className="int-actions">
              <WaButton hero refCode="INT-HERO" source="int_hero" message={heroMessage} />
              <Link to="/career-assessment" className="arzon-button-secondary">
                Try the free 40-question Drug Safety test first
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <p className="int-note">
              Opens WhatsApp with your message ready. You can edit it before sending. The test gives an instant
              scorecard and needs no payment.
            </p>
            <ul className="int-trust">
              <li>Madhapur, Hyderabad centre</li>
              <li>MSME registered</li>
              <li>{PROOF.iso.number} certified organisation</li>
              <li>Fees published, no loans</li>
              <li>Certificates verifiable at /verify</li>
            </ul>
          </div>
          <CaseWorkspace />
        </div>
      </section>

      {/* Facts band: only numbers stated elsewhere on this page */}
      <section className="int-stats" aria-label="The programme in numbers">
        <div className="int-wrap int-stats__row">
          {[
            ["164", "entry-level job descriptions read"],
            ["12", "weeks: 8 practice + 4 capstone"],
            ["40", "question free diagnostic"],
            ["75%", "diagnostic pass mark"],
            [FEE_TIERS[0].price, "starting fee, all-inclusive"],
          ].map(([n, l]) => (
            <div key={l} className="int-stat int-reveal">
              <div className="int-stat__n">{n}</div>
              <div className="int-stat__l">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works: three product moments */}
      <section className="int-section">
        <div className="int-wrap">
          <span className="int-eyebrow">How it works</span>
          <h2 className="int-h2 int-h2--xl" style={{ marginTop: "0.75rem" }}>
            Test. Practise. Prove it.
          </h2>
          <div className="int-bento">
            <article className="int-tile int-reveal">
              <span className="int-tile__step">1 · Test</span>
              <h3 className="int-h3">Find your gaps in 40 questions</h3>
              <p>Scenario questions on case validity, coding, reporting clocks and narratives. Instant scorecard by topic.</p>
              <div className="int-mock int-mock--score" aria-hidden>
                {["Case validity", "Event coding", "Reporting clocks", "Narratives"].map((t) => (
                  <div key={t} className="int-mock__bar"><span>{t}</span><i /></div>
                ))}
                <small>Layout preview. Your scorecard shows your own marks.</small>
              </div>
              <Link to="/career-assessment" className="int-tile__link">Take the free diagnostic <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </article>
            <article className="int-tile int-tile--dark int-reveal">
              <span className="int-tile__step">2 · Practise</span>
              <h3 className="int-h3">Eight weeks on real tasks, four on a capstone</h3>
              <p>Each week is built around a task job descriptions list. Cases are reviewed by people with pharma training.</p>
              <WeekTrack />
              <a href="#fees" className="int-tile__link">See tracks and fees <ArrowRight className="h-4 w-4" aria-hidden /></a>
            </article>
            <article className="int-tile int-reveal">
              <span className="int-tile__step">3 · Prove</span>
              <h3 className="int-h3">A certificate anyone can verify</h3>
              <p>Employers check it by QR code and unique ID. No logins, no emails to us.</p>
              <img className="int-tile__img" src={`${IMG}/sample-certificate.webp`} alt="Sample Arzon internship certificate with QR code" loading="lazy" decoding="async" />
              <Link to="/verify" className="int-tile__link">Open /verify <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </article>
          </div>
        </div>
      </section>

      {/* What you get: a precise receipt */}
      <section className="int-section int-section--white" id="what-you-get">
        <div className="int-wrap">
          <span className="int-eyebrow">What you get</span>
          <h2 className="int-h2 int-h2--xl" style={{ marginTop: "0.75rem" }}>
            Exactly what is in the box. And what is not.
          </h2>
          <div className="int-receipt">
            <div className="int-receipt__col int-reveal">
              <h3 className="int-h3">In every track</h3>
              <ul className="int-ticks">
                <li><b>Free 40-question diagnostic</b> with an instant scorecard. 75% is the pass bar.</li>
                <li><b>12 weeks, one task per week.</b> Weeks 1-8 practice, weeks 9-12 capstone, built from 164 entry-level job descriptions.</li>
                <li><b>Role deliverables you can show:</b> {INTERNSHIP_ROLES[0].produce.toLowerCase()} for Pharmacovigilance; other roles listed below.</li>
                <li><b>Completion certificate</b> with a public /verify link, QR code and unique ID.</li>
                <li><b>Practice on Arzon's own simulators</b> (Argus-style case simulator, EDC discrepancy simulation).</li>
              </ul>
            </div>
            <div className="int-receipt__col int-reveal">
              <h3 className="int-h3">On Recruiter and 1-on-1</h3>
              <ul className="int-ticks">
                <li><b>8 weeks of live mentor sessions</b> and live case walkthroughs.</li>
                <li><b>Your cases reviewed</b> by people with pharma training. Mentor answers to your doubts.</li>
                <li><b>1:1 mock interviews</b> built on real case tasks, plus CV and LinkedIn review.</li>
              </ul>
              <p className="int-small">1-on-1 adds a senior mentor paired with you, priority interview preparation and an ATS CV and LinkedIn rewrite.</p>
            </div>
            <div className="int-receipt__col int-receipt__col--no int-reveal">
              <h3 className="int-h3">Not in the box</h3>
              <ul className="int-crosses">
                <li><b>No job guarantee</b> and no placement promise.</li>
                <li><b>No licensed Oracle Argus or Medidata RAVE.</b> You practise the workflow on our simulators.</li>
                <li><b>No loans, EMI or income-share.</b> One published fee per track.</li>
                <li><b>No theory-only certificate.</b> Every certificate sits on work you did.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="int-section">
        <div className="int-wrap">
          <h2 className="int-h2">Start with the job you want.</h2>
          <p className="int-sub">Each role has its own tasks and deliverables. Same 12-week shape.</p>
          <div className="int-tabs" role="tablist" aria-label="Choose a role">
            {INTERNSHIP_ROLES.map((role) => (
              <button
                key={role.key}
                type="button"
                role="tab"
                aria-selected={role.key === roleKey}
                className={`int-tab ${role.key === roleKey ? "is-on" : ""}`}
                onClick={() => setRoleKey(role.key)}
              >
                {role.name}
              </button>
            ))}
          </div>
          <div className="int-rolepanel" role="tabpanel">
            <div>
              <span className={`int-tag ${activeRole.status === "open" ? "int-tag--open" : ""}`}>
                {activeRole.status === "open" ? "Flagship track, open now" : "Enquire for details"}
              </span>
              <h3 className="int-h3 int-h3--xl">{activeRole.name}</h3>
            </div>
            <dl className="int-dl">
              <div>
                <dt>Day-1 tasks from job descriptions</dt>
                <dd>{activeRole.tasks}</dd>
              </div>
              <div>
                <dt>You produce</dt>
                <dd>{activeRole.produce}</dd>
              </div>
            </dl>
            <WaButton
              refCode={activeRole.ref}
              source={`int_role_${activeRole.key}`}
              message={degree ? `${activeRole.message} I'm a ${degree} student.` : activeRole.message}
            >
              {`Ask about ${activeRole.name}`}
            </WaButton>
          </div>
          <p className="int-small" style={{ marginTop: "1rem" }}>
            You practise on Arzon's Argus-style case simulator and EDC discrepancy simulation, not licensed Oracle
            Argus or Medidata RAVE. Employers train new hires on their own licensed systems. What transfers is the
            workflow and your judgement. Not sure which role fits your degree? Ask us on WhatsApp.
          </p>
        </div>
      </section>


      {/* 3. 12 weeks as a timeline */}
      <section className="int-section int-section--white" id="weeks">
        <div className="int-wrap">
          <div className="int-split__aside">
            <span className="int-eyebrow">The 12 weeks</span>
            <h2 className="int-h2 int-h2--xl" style={{ marginTop: "0.75rem" }}>
              One task a week. Something to hand in every time.
            </h2>
            <p className="int-sub">
              Shown for Pharmacovigilance. Other roles follow the same 8 + 4 shape with their own deliverables.
              Foundation is self-paced; Recruiter and 1-on-1 add live sessions and mentor review.
            </p>
            <div className="int-legend">
              <span><i className="is-practice" /> Weeks 1-8 · Practice</span>
              <span><i className="is-capstone" /> Weeks 9-12 · Capstone</span>
            </div>
            <div className="int-actions">
              <WaButton refCode="INT-MID" source="int_mid" message={heroMessage}>
                Get the full syllabus on WhatsApp
              </WaButton>
            </div>
          </div>
          <ol className="int-timeline">
            {TWELVE_WEEKS.map((w) => {
              const first = parseInt(w.weeks, 10);
              const capstone = first >= 9;
              return (
                <li key={w.weeks} className={`int-reveal ${capstone ? "is-capstone" : ""}`}>
                  <span className="int-timeline__wk">
                    <small>Week</small>
                    {w.weeks}
                  </span>
                  <div className="int-timeline__body">
                    <h3>{w.focus}</h3>
                    <p>{w.doing}</p>
                    <span className="int-handin">Hand in · {w.handIn}</span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 4. People and places */}
      <section className="int-section">
        <div className="int-wrap">
          <span className="int-eyebrow">People and places</span>
          <h2 className="int-h2 int-h2--xl" style={{ marginTop: "0.75rem" }}>
            Real people review your work. You can meet them.
          </h2>
          <div className="int-people">
            <article className="int-mentorcard int-reveal">
              <img src="/images/mentor-kumail.jpg" alt="Mohamed Kumail Abbas, Pharmacovigilance mentor" loading="lazy" decoding="async" width={320} height={320} />
              <div>
                <span className="int-tile__step">Pharmacovigilance mentor</span>
                <h3 className="int-h3 int-h3--xl">Mohamed Kumail Abbas</h3>
                <p>M.Pharm. Reviews your cases on the Recruiter and 1-on-1 tracks. Not an auto-grader.</p>
                <p className="int-small">
                  Mentors for Clinical Data Management, Medical Coding and Regulatory Affairs are being finalised. Ask
                  us who will review your work before you enrol.
                </p>
              </div>
            </article>
            <figure className="int-shot int-reveal">
              <img src={`${IMG}/event-malla-reddy.webp`} alt="Arzon Global team with faculty at a university conference" loading="lazy" decoding="async" />
              <figcaption>Arzon team at a university conference</figcaption>
            </figure>
            <figure className="int-shot int-reveal">
              <img src={`${IMG}/event-malla-reddy-session.webp`} alt="Conference session with Arzon Global speakers" loading="lazy" decoding="async" />
              <figcaption>Conference session</figcaption>
            </figure>
          </div>
          <p className="int-small" style={{ marginTop: "1rem" }}>
            Photographs from Arzon events. We don't show student project cards until we have real ones, shared with the
            student's written permission.
          </p>
        </div>
      </section>

      {/* 5. Fit check */}
      <section className="int-section int-section--white">
        <div className="int-wrap">
          <span className="int-eyebrow">Honest fit check</span>
          <h2 className="int-h2 int-h2--xl" style={{ marginTop: "0.75rem" }}>
            Built for some students. Not for everyone.
          </h2>
          <div className="int-fit">
            <div className="int-fit__col int-fit__col--yes int-reveal">
              <h3 className="int-h3">You'll do well here if</h3>
              <ul className="int-ticks">
                {FOR_YOU.map((t) => (<li key={t}>{t}</li>))}
              </ul>
            </div>
            <div className="int-fit__col int-reveal">
              <h3 className="int-h3">Skip us if</h3>
              <ul className="int-crosses">
                {NOT_FOR_YOU.map((t) => (<li key={t}>{t}</li>))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Fees */}
      <section className="int-section int-fees" id="fees">
        <div className="int-wrap">
          <div className="int-center">
            <span className="int-eyebrow">Fees</span>
            <h2 className="int-h2 int-h2--xl" style={{ marginTop: "0.75rem" }}>
              Three tracks. One price each. Nothing added later.
            </h2>
            <p className="int-sub" style={{ marginInline: "auto" }}>
              Next cohort starts {cohort.startsLabel}. All-inclusive. No loans, no EMI, no income-share agreement.
            </p>
          </div>
          <div className="int-plans">
            {FEE_TIERS.map((tier) => {
              const featured = tier.id === "recruiter";
              const idx = FEE_TIERS.indexOf(tier);
              const prev = idx > 0 ? FEE_TIERS[idx - 1] : null;
              const prevIncluded = new Set(prev ? prev.features.filter((f) => f.included).map((f) => f.label) : []);
              const adds = tier.features.filter((f) => f.included && !prevIncluded.has(f.label));
              return (
                <article key={tier.id} className={`int-plan int-reveal ${featured ? "is-featured" : ""}`}>
                  {featured ? <span className="int-plan__flag">Our recommendation for most students</span> : null}
                  <h3 className="int-plan__name">{tier.name}</h3>
                  <p className="int-plan__fit">{tier.bestIf}</p>
                  <div className="int-plan__price">
                    {tier.price}
                    <small>one-time, all-inclusive</small>
                  </div>
                  <WaButton
                    refCode={tier.ref}
                    source={`int_tier_${tier.id}`}
                    message={`Hi, I'm interested in the ${tier.name} track (${tier.price}) of your internship program. Please share the enrollment process.${degree ? ` I'm a ${degree} student.` : ""}`}
                    className={featured ? "arzon-button-primary" : "arzon-button-secondary"}
                  >
                    {`Ask about ${tier.name}`}
                  </WaButton>
                  {prev ? <p className="int-plan__plus">Everything in {prev.name}, plus:</p> : null}
                  <ul className="int-plan__list">
                    {adds.map((f) => (
                      <li key={f.label}><Check className="h-4 w-4" aria-hidden />{f.label}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
          <details className="int-compare">
            <summary>Compare every feature</summary>
            <div className="int-compare__wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Feature</th>
                    {FEE_TIERS.map((t) => (<th key={t.id} scope="col">{t.name}</th>))}
                  </tr>
                </thead>
                <tbody>
                  {FEE_TIERS[0].features.map((f, i) => (
                    <tr key={f.label}>
                      <th scope="row">{f.label}</th>
                      {FEE_TIERS.map((t) => (
                        <td key={t.id}>
                          {t.features[i].included ? <Check className="h-4 w-4" aria-label="Included" /> : <span className="int-dash" aria-label="Not included">–</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
          <div className="int-feenote">
            <strong>Fees are non-refundable once your enrolment is confirmed.</strong> That is why the diagnostic and
            sample case are free. Read the{" "}
            <Link to="/refund" className="int-link">full refund policy</Link>. No track includes a job guarantee.
          </div>
        </div>
      </section>

      {/* 7. Reviews */}
      <section className="int-section int-section--white">
        <div className="int-wrap">
          <span className="int-eyebrow">What learners say</span>
          <h2 className="int-h2 int-h2--xl" style={{ marginTop: "0.75rem" }}>
            Read them where they were posted.
          </h2>
          <p className="int-sub">Third-party ratings are kept separate from feedback we collected ourselves.</p>
          <div className="int-ratings">
            {EXTERNAL_RATINGS.map((r) => (
              <a key={r.platform} className="int-rating int-reveal" href={r.sourceUrl} target="_blank" rel="noreferrer noopener">
                <span className="int-rating__n">{r.rating}<em>★</em></span>
                <span className="int-rating__p">{r.platform}</span>
                <span className="int-rating__c">{r.reviewCount} reviews · open source ↗</span>
              </a>
            ))}
          </div>
          {THIRD_PARTY_REVIEWS.length > 0 ? (
            <div className="int-quotes">
              {THIRD_PARTY_REVIEWS.map((r) => (
                <figure key={r.id} className="int-quote2 int-reveal">
                  <blockquote>“{r.body}”</blockquote>
                  <figcaption>
                    <span className="int-avatar" aria-hidden>{r.author.charAt(0)}</span>
                    <span>
                      <b>{r.author}</b>
                      {r.degree ? `, ${r.degree}` : ""}
                      <small>
                        {r.sourceLabel} ·{" "}
                        <a className="int-link" href={r.sourceUrl} target="_blank" rel="noreferrer noopener">Source</a>
                      </small>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : null}
          <details className="int-firstparty">
            <summary>Feedback collected by Arzon (first-party, not independent)</summary>
            <div className="int-quotes">
              {FIRST_PARTY_REVIEWS.map((r) => (
                <figure key={r.id} className="int-quote2">
                  <blockquote>“{r.body}”</blockquote>
                  <figcaption>
                    <span className="int-avatar" aria-hidden>{r.author.charAt(0)}</span>
                    <span><b>{r.author}</b>{r.degree ? `, ${r.degree}` : ""}<small>{r.sourceLabel}</small></span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </details>
          <p style={{ marginTop: "1rem" }}>
            <Link to="/reviews" className="int-link">Read all sourced reviews</Link>
          </p>
        </div>
      </section>

      {/* 8. Check us */}
      <section className="int-section">
        <div className="int-wrap">
          <span className="int-eyebrow">Check us first</span>
          <h2 className="int-h2 int-h2--xl" style={{ marginTop: "0.75rem" }}>
            Don't take our word for it. Open these.
          </h2>
          <div className="int-checks">
            <Link to="/verify" className="int-check int-reveal">
              <BadgeCheck aria-hidden />
              <b>Verify a certificate</b>
              <span>QR code and unique ID. Issued by an {PROOF.iso.number} QMS-certified organisation.</span>
            </Link>
            <a href={ADDRESS.mapsUrl} target="_blank" rel="noreferrer noopener" className="int-check int-reveal">
              <MapPin aria-hidden />
              <b>Visit the Madhapur centre</b>
              <span>1st floor, S Chandra Reddy Towers, 100 Feet Rd, Madhapur, Hyderabad 500081.</span>
            </a>
            <a href={PROOF.msme.verifyUrl} target="_blank" rel="noreferrer noopener" className="int-check int-reveal">
              <Building2 aria-hidden />
              <b>MSME registration</b>
              <span>Registered under Udyam with the Government of India.</span>
            </a>
            <a href={LINKS.mediaETV.watch} target="_blank" rel="noreferrer noopener" className="int-check int-reveal">
              <Tv aria-hidden />
              <b>Our public launch</b>
              <span>TASK officials attended on {PROOF.inaugurationDate}. ETV Telangana coverage.</span>
            </a>
            <WaButton
              refCode="INT-SAMPLE"
              source="int_sample_case"
              message="Hi, I'd like to try the sample case. Please share the link and the program details."
              className="int-check int-check--wa int-reveal"
            >
              Try a synthetic sample case free
            </WaButton>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="int-section int-section--white" id="faq">
        <div className="int-wrap int-split">
          <div className="int-split__aside">
            <span className="int-eyebrow">FAQ</span>
            <h2 className="int-h2 int-h2--xl" style={{ marginTop: "0.75rem" }}>
              Ten questions, answered plainly.
            </h2>
            <p className="int-sub">Not here? A real person answers on WhatsApp.</p>
            <div className="int-actions">
              <WaButton refCode="INT-FAQ" source="int_faq" message={heroMessage} className="arzon-button-secondary">
                Ask your question
              </WaButton>
            </div>
          </div>
          <div className="int-faq">
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Final */}
      <section className="int-final">
        <div className="int-wrap int-final__grid">
          <div>
            <h2 className="int-final__h">Your next 12 weeks can start {cohort.startsLabel}.</h2>
            <p className="int-final__p">
              Fees, the cohort, which role fits your degree. Ask on WhatsApp and a real person replies.
            </p>
            <div className="int-actions">
              <WaButton refCode="INT-FINAL" source="int_final" message={heroMessage} />
              <Link to="/career-assessment" className="int-final__ghost">
                Or take the free diagnostic first <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <p className="int-final__small">
              <ShieldCheck className="inline h-4 w-4" aria-hidden /> On a computer? Message {COUNSELLOR_PHONE_DISPLAY}{" "}
              from WhatsApp Web.
            </p>
          </div>
          <div className="int-final__form">
            <CallbackFallback source="int_final" />
          </div>
        </div>
      </section>
    </div>
  );
}
