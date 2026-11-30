/**
 * The twelve FAQ entries. One list feeds the /faq page, the top five on the
 * homepage, and the FAQPage JSON-LD, so the schema can never drift from the
 * visible answers.
 *
 * No prices in any answer. Question 8 ends in the audit and the quote.
 * Question 7's timing is Matt's to confirm before launch (brief, open item 4).
 */

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: "What does Simpl actually do?",
    a: "We build and run one private system for your company. It finds accounts with a reason to buy now, and it handles the repeat work your team does by hand.",
  },
  {
    q: "Is this software or a service?",
    a: "Both. You get the system, and a team that builds it, loads it and keeps it right. You never configure anything.",
  },
  {
    q: "Do we have to change our CRM or our other tools?",
    a: "No. We connect to what you run. If you have no CRM, we set one up inside your system.",
  },
  {
    q: "Where does the information come from?",
    a: "Public records: inspections, permits, property sales, public contracts and budgets, plus the systems you connect. Every reason to call opens its source.",
  },
  {
    q: "How do you know the contact is the right person?",
    a: "A name only shows when two independent sources agree. Otherwise we show the company and tell you we could not prove the person.",
  },
  {
    q: "What industries do you work with?",
    a: "B2B service companies that sell to buildings and facilities: elevator, low-voltage and IT, life safety, concrete scanning, senior living suppliers. Your trade's data is built during setup.",
  },
  {
    q: "How long until it's working?",
    a: "If your trade's data already exists, your team can be in it the first week. A new trade takes a few weeks of research first.",
  },
  {
    q: "What does it cost?",
    a: "It depends on which offer and how many workflows. The free audit ends with a one-page plan and a quote. Flat fee, no credits, no caps.",
  },
  {
    q: "What are the terms?",
    a: "Three months, then month to month.",
  },
  {
    q: "Will a competitor in my area get the same data?",
    a: "Public records are public, and we do not sell territory lockouts. Your own accounts, notes and lists are private to you, always.",
  },
  {
    q: "Is our data safe?",
    a: "Each company gets its own service and its own database. Sign-in is by emailed code. We never mix one company's data with another's.",
  },
  {
    q: "Do you use AI?",
    a: "Yes, where it reads and drafts faster than a person. A person checks anything that goes to your customer, and nothing shows without a source.",
  },
];

/** The homepage shows these five, in this order. */
export const FAQ_TOP = [0, 2, 3, 7, 9].map((i) => FAQS[i]);

export function faqLd(items: Faq[] = FAQS) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
