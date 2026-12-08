import { createFileRoute } from "@tanstack/react-router";
import { pageSeo } from "@/lib/seo";
import { InternshipLanding } from "@/components/internships/InternshipLanding";
import { FAQS } from "@/components/internships/internshipContent";

export const Route = createFileRoute("/internships/")({
  head: () => {
    const title = "12-Week Pharma Internship Programme · Arzon Global, Hyderabad";
    const desc =
      "A 12-week applied programme built from 164 entry-level job descriptions. Practise on synthetic cases with mentor review. Fees published, no loans, no job guarantee. Chat on WhatsApp.";
    const seo = pageSeo({
      path: "/internships",
      title,
      description: desc,
      image: "/og/internships.jpg",
    });
    return {
      meta: [{ title }, ...seo.meta],
      links: seo.links,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOccupationalProgram",
            name: "Arzon Global 12-Week Applied Internship Programme",
            provider: {
              "@type": "EducationalOrganization",
              name: "Arzon Global",
              url: "https://arzoncareers.in",
            },
            timeToComplete: "P12W",
            programPrerequisites: "B.Pharm, Pharm.D, M.Pharm, B.Sc/M.Sc Life Sciences or Allied Health",
            occupationalCategory: "Pharmacovigilance, Clinical Data Management, Medical Coding, Regulatory Affairs",
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  component: InternshipLanding,
});
