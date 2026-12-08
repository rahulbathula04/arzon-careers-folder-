import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, X, MessageCircle, ArrowRight, ShieldCheck } from "lucide-react";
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
      {/* 1. Hero */}
      <section className="int-hero2">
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
        <div className="int-wrap">
          <div className="int-callout">
            <strong>No job guarantee.</strong> No institute controls how many freshers a company hires. We
            control whether you can do the work when it's handed to you: cases processed, narratives written,
            mock interviews done. That is what you pay for.
          </div>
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

      {/* 2. Try it free + roles */}
      <section className="int-section int-section--white">
        <div className="int-wrap">
          <span className="int-eyebrow">Before you spend ₹1</span>
          <h2 className="int-h2" style={{ marginTop: "0.75rem" }}>
            Find out if you can do the job. Free.
          </h2>
          <p className="int-sub">The programme mirrors real job descriptions, so we can test you on the real tasks.</p>
          <div className="int-grid int-grid--2">
            <div className="int-card">
              <h3 className="int-h3">40-question Drug Safety diagnostic</h3>
              <p>
                Scenario questions on case validity, event coding, reporting clocks and narratives. 75% is the pass
                bar. You get an instant scorecard showing where you lost marks.
              </p>
              <Link to="/career-assessment" className="arzon-button-secondary">
                Take the free diagnostic
              </Link>
            </div>
            <div className="int-card">
              <h3 className="int-h3">Sample case</h3>
              <p>
                Work through one synthetic safety case the way a junior associate does: check whether it is valid,
                code the event, work out the reporting clock. Synthetic data only, no real patient records. Ask us on
                WhatsApp for the sample.
              </p>
              <WaButton
                refCode="INT-SAMPLE"
                source="int_sample_case"
                message="Hi, I'd like to try the sample case. Please share the link and the program details."
                className="arzon-button-secondary"
              >
                Ask for the sample case
              </WaButton>
            </div>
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


      {/* 3. 12 weeks */}
      <section className="int-section int-section--white">
        <div className="int-wrap">
          <h2 className="int-h2">Eight weeks of practice. Four weeks of proof.</h2>
          <p className="int-sub">
            Shown for Pharmacovigilance. The other roles follow the same 8 + 4 shape with their own deliverables.
          </p>
          <div className="int-table-wrap">
            <table className="int-table int-table--stack">
              <thead>
                <tr>
                  <th scope="col">Weeks</th>
                  <th scope="col">Focus</th>
                  <th scope="col">What you do</th>
                  <th scope="col">What you hand in</th>
                </tr>
              </thead>
              <tbody>
                {TWELVE_WEEKS.map((w) => (
                  <tr key={w.weeks}>
                    <td data-label="Week">{w.weeks}</td>
                    <td data-label="Focus">{w.focus}</td>
                    <td data-label="What you do">{w.doing}</td>
                    <td data-label="What you hand in">{w.handIn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="int-small" style={{ marginTop: "1rem" }}>
            Weeks 1 to 8 are the core job-description practice. Weeks 9 to 12 are the applied capstone. Foundation
            learners work through the labs at their own pace. Recruiter and 1-on-1 learners add live mentor sessions
            and mentor review of their work.
          </p>
          <div className="int-actions">
            <WaButton refCode="INT-MID" source="int_mid" />
          </div>
        </div>
      </section>


      <section className="int-section int-section--white">
        <div className="int-wrap">
          <h2 className="int-h2 int-reveal">From our own events and records</h2>
          <p className="int-sub">Photographs and documents from Arzon. Nothing here is stock or staged as a student.</p>
          <div className="int-gallery">
            <figure className="int-shot int-reveal">
              <img src={`${IMG}/event-malla-reddy.webp`} alt="Arzon Global team with faculty at a university conference" loading="lazy" decoding="async" />
              <figcaption>University conference appearance</figcaption>
            </figure>
            <figure className="int-shot int-reveal">
              <img src={`${IMG}/event-malla-reddy-session.webp`} alt="Conference session with Arzon Global speakers" loading="lazy" decoding="async" />
              <figcaption>Conference session</figcaption>
            </figure>
            <figure className="int-shot int-shot--doc int-reveal">
              <img src={`${IMG}/sample-certificate.webp`} alt="Sample Arzon internship certificate with QR verification" loading="lazy" decoding="async" />
              <figcaption>Sample internship certificate, verifiable at /verify</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 4. Proof of work + mentors */}
      <section className="int-section">
        <div className="int-wrap">
          <h2 className="int-h2">Look at the work before you enrol.</h2>
          <p className="int-sub">Three things you can open right now.</p>
          <div className="int-grid int-grid--3">
            <div className="int-card">
              <h3 className="int-h3">A sample certificate</h3>
              <p>
                See what you receive and how an employer checks it. Issued by an {PROOF.iso.number} QMS-certified
                organisation. Anyone can verify it by QR code and unique ID.
              </p>
              <Link to="/verify" className="arzon-button-secondary">
                Open /verify
              </Link>
            </div>
            <div className="int-card">
              <h3 className="int-h3">The free diagnostic</h3>
              <p>Forty questions drawn from the same job-description tasks the programme trains.</p>
              <Link to="/career-assessment" className="arzon-button-secondary">
                Take the diagnostic
              </Link>
            </div>
            <div className="int-card">
              <h3 className="int-h3">A synthetic case, walked through</h3>
              <p>
                See one practice case from intake to narrative, with the checks made at each step. Synthetic data,
                not real patients.
              </p>
              <WaButton
                refCode="INT-WALKTHROUGH"
                source="int_walkthrough"
                message="Hi, please share the synthetic case walkthrough and the program details."
                className="arzon-button-secondary"
              >
                Ask for the walkthrough
              </WaButton>
            </div>
          </div>
          <p className="int-small" style={{ marginTop: "1rem" }}>
            We do not show student project cards until we have real ones, shown with the student's written
            permission.
          </p>

          <h2 className="int-h2" style={{ marginTop: "2.5rem" }}>
            Who reviews your work
          </h2>
          <p className="int-sub">
            Your cases are reviewed by people with pharma training, not an auto-grader. On the Recruiter and 1-on-1
            tracks; Foundation is self-paced.
          </p>
          <div className="int-grid int-grid--3">
            <figure className="int-mentor">
              <img src="/images/mentor-kumail.jpg" alt="Mohamed Kumail Abbas, Pharmacovigilance mentor" loading="lazy" decoding="async" width={320} height={320} />
              <figcaption>
                <b>Mohamed Kumail Abbas</b>
                <span>M.Pharm. Pharmacovigilance mentor.</span>
              </figcaption>
            </figure>
          </div>
          <p className="int-small" style={{ marginTop: "1rem" }}>
            Mentors for Clinical Data Management, Medical Coding and Regulatory Affairs are being finalised. Ask us on
            WhatsApp who will review your work before you enrol.
          </p>
        </div>
      </section>

      {/* 5. For / not for + fees */}
      <section className="int-section int-section--white">
        <div className="int-wrap">
          <h2 className="int-h2">A programme that isn't for everyone.</h2>
          <div className="int-grid int-grid--2">
            <div className="int-card">
              <h3 className="int-h3">This is for you if</h3>
              <ul className="int-list">
                {FOR_YOU.map((t) => (
                  <li key={t} className="is-yes">
                    <Check className="h-4 w-4" aria-hidden />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="int-card">
              <h3 className="int-h3">This is not for you if</h3>
              <ul className="int-list">
                {NOT_FOR_YOU.map((t) => (
                  <li key={t} className="is-no">
                    <X className="h-4 w-4" aria-hidden />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="int-section int-section--blue" id="fees">
        <div className="int-wrap">
          <h2 className="int-h2">Three tracks. One price each. Nothing added later.</h2>
          <p className="int-sub">
            Next cohort starts {cohort.startsLabel}. All-inclusive. No loans, no EMI, no income-share agreement.
          </p>
          <div className="int-grid int-grid--3">
            {FEE_TIERS.map((tier) => (
              <div key={tier.id} className={`int-card ${tier.id === "recruiter" ? "int-card--featured" : ""}`}>
                <h3 className="int-h3">{tier.name}</h3>
                <div className="int-price">{tier.price}</div>
                <p>Best if: {tier.bestIf}</p>
                <ul className="int-list">
                  {tier.features.map((f) => (
                    <li key={f.label} className={f.included ? "is-yes" : "is-no"}>
                      {f.included ? <Check className="h-4 w-4" aria-hidden /> : <X className="h-4 w-4" aria-hidden />}
                      <span>{f.label}</span>
                    </li>
                  ))}
                </ul>
                <WaButton
                  refCode={tier.ref}
                  source={`int_tier_${tier.id}`}
                  className="arzon-button-primary"
                >
                  Ask about this track on WhatsApp
                </WaButton>
              </div>
            ))}
          </div>
          <div className="int-callout">
            <strong>Fees are non-refundable once your enrolment is confirmed.</strong> That is why the diagnostic
            and sample case are free. Read the{" "}
            <Link to="/refund" className="int-link">
              full refund policy
            </Link>
            . No track includes a job guarantee.
          </div>
        </div>
      </section>

      {/* 6. Reviews + public record */}
      <section className="int-section int-section--white">
        <div className="int-wrap">
          <h2 className="int-h2">What past learners say, and where to check it.</h2>
          <p className="int-sub">Third-party ratings are shown separately from feedback we collected ourselves.</p>

          <h3 className="int-h3" style={{ marginTop: "1.5rem" }}>
            Third-party ratings
          </h3>
          <div className="int-table-wrap">
            <table className="int-table">
              <thead>
                <tr>
                  <th scope="col">Platform</th>
                  <th scope="col">Rating</th>
                  <th scope="col">Count</th>
                  <th scope="col">Link</th>
                </tr>
              </thead>
              <tbody>
                {EXTERNAL_RATINGS.map((r) => (
                  <tr key={r.platform}>
                    <td>{r.platform}</td>
                    <td>{r.rating}★</td>
                    <td>{r.reviewCount}</td>
                    <td>
                      <a className="int-link" href={r.sourceUrl} target="_blank" rel="noreferrer noopener">
                        View on {r.platform.split(" ")[0]}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="int-small" style={{ marginTop: "0.5rem" }}>
            Counts as recorded in our review registry. Open each link for the live figure.
          </p>

          {THIRD_PARTY_REVIEWS.length > 0 ? (
            <div className="int-grid int-grid--3">
              {THIRD_PARTY_REVIEWS.map((r) => (
                <figure key={r.id} className="int-card int-quote">
                  <blockquote>{r.body}</blockquote>
                  <figcaption>
                    {r.author}
                    {r.degree ? `, ${r.degree}` : ""} · {r.sourceLabel} ·{" "}
                    <a className="int-link" href={r.sourceUrl} target="_blank" rel="noreferrer noopener">
                      Source
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : null}

          <h3 className="int-h3" style={{ marginTop: "2rem" }}>
            Feedback collected by Arzon
          </h3>
          <p className="int-small">
            Published by Arzon from its career workshop. This is first-party feedback, not an independent review.
          </p>
          <div className="int-grid int-grid--3">
            {FIRST_PARTY_REVIEWS.map((r) => (
              <figure key={r.id} className="int-card int-quote">
                <blockquote>{r.body}</blockquote>
                <figcaption>
                  {r.author}
                  {r.degree ? `, ${r.degree}` : ""} · {r.sourceLabel}
                </figcaption>
              </figure>
            ))}
          </div>
          <p style={{ marginTop: "1rem" }}>
            <Link to="/reviews" className="int-link">
              Read all sourced reviews
            </Link>
          </p>
        </div>
      </section>

      <section className="int-section">
        <div className="int-wrap">
          <h2 className="int-h2">Check us before you trust us.</h2>
          <p className="int-sub">Every item links to its source.</p>
          <div className="int-table-wrap">
            <table className="int-table">
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">What it is</th>
                  <th scope="col">Check it</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Certificates</td>
                  <td>
                    Issued by an {PROOF.iso.number} QMS-certified organisation. Verify any certificate by QR code and
                    unique ID.
                  </td>
                  <td>
                    <Link to="/verify" className="int-link">
                      /verify
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>Our centre</td>
                  <td>
                    1st floor, S Chandra Reddy Towers, 100 Feet Rd, Ayyappa Society, VIP Hills, Jaihind Enclave,
                    Madhapur, Hyderabad 500081. Visit before you decide.
                  </td>
                  <td>
                    <a className="int-link" href={ADDRESS.mapsUrl} target="_blank" rel="noreferrer noopener">
                      Google Maps
                    </a>
                  </td>
                </tr>
                <tr>
                  <td>Registration</td>
                  <td>Registered as an MSME under Udyam with the Government of India.</td>
                  <td>
                    <a className="int-link" href={PROOF.msme.verifyUrl} target="_blank" rel="noreferrer noopener">
                      Udyam portal
                    </a>
                  </td>
                </tr>
                <tr>
                  <td>Public launch</td>
                  <td>TASK officials attended our Hyderabad launch on {PROOF.inaugurationDate}.</td>
                  <td>
                    <a className="int-link" href={LINKS.mediaETV.watch} target="_blank" rel="noreferrer noopener">
                      ETV Telangana
                    </a>
                    {" · "}
                    <a
                      className="int-link"
                      href={LINKS.mediaInauguration.watch}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      HYBIZ TV
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="int-section int-section--white">
        <div className="int-wrap">
          <h2 className="int-h2">Ten questions, answered plainly.</h2>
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

      {/* 8. Final */}
      <section className="int-section int-final">
        <div className="int-wrap">
          <h2 className="int-h2">Still deciding? Ask us anything.</h2>
          <p className="int-sub">
            Fees, the {cohort.startsLabel} cohort, which role fits your degree. A real person answers on WhatsApp.
          </p>
          <div className="int-actions">
            <WaButton refCode="INT-FINAL" source="int_final" />
          </div>
          <p className="int-small" style={{ marginTop: "0.75rem" }}>
            <ShieldCheck className="inline h-4 w-4" aria-hidden /> Chat from your phone, or message{" "}
            {COUNSELLOR_PHONE_DISPLAY} from WhatsApp on your computer.
          </p>
          <p className="int-small" style={{ marginTop: "0.5rem" }}>
            Arzon Global, 1st floor, S Chandra Reddy Towers, 100 Feet Rd, Ayyappa Society, VIP Hills, Jaihind
            Enclave, Madhapur, Hyderabad 500081.{" "}
            <a
              href={ADDRESS.mapsUrl}
              target="_blank"
              rel="noreferrer noopener"
              style={{ color: "inherit", textDecoration: "underline" }}
            >
              Open in Google Maps
            </a>
          </p>
          <CallbackFallback source="int_final" />
        </div>
      </section>
    </div>
  );
}
