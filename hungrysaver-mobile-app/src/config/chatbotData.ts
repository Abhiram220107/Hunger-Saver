export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category?: string;
}

export const CHATBOT_FAQS: FAQItem[] = [
  {
    id: 1,
    question: "What is Hungry Saver?",
    answer: "Hungry Saver connects surplus food, clothes, educational supplies, and emergency essentials with people in need across Andhra Pradesh and Tamil Nadu through verified community volunteers.",
    category: "General"
  },
  {
    id: 2,
    question: "How can I donate?",
    answer: "Go to the 'Donate' tab in your app, pick one of the 6 initiatives (e.g. Annamitra Seva for food), fill in details with pickup address, and submit. A nearby volunteer will be assigned for pickup.",
    category: "Donation"
  },
  {
    id: 3,
    question: "What items can I donate?",
    answer: "You can donate surplus cooked meals, packaged groceries, school fees/books/uniforms, safety/hygiene kits, wearable clothes, usable electronics, and shelter infrastructure supplies.",
    category: "Donation"
  },
  {
    id: 4,
    question: "How does food donation work?",
    answer: "Surplus food is submitted by donors with quantity and preparation time. Local volunteers get notified, accept the pickup, verify freshness, and deliver directly to needy families or shelters.",
    category: "Initiative"
  },
  {
    id: 5,
    question: "Who can become a volunteer?",
    answer: "Anyone who wants to serve their community can register as a volunteer. Once submitted, our Admin verifies your profile and activates your account.",
    category: "Volunteer"
  },
  {
    id: 6,
    question: "How do volunteers get the pickup address?",
    answer: "Once a volunteer accepts a pending task within their assigned city, full pickup address, contact number, and navigation shortcuts are unlocked.",
    category: "Volunteer"
  },
  {
    id: 7,
    question: "Is Hungry Saver only for food?",
    answer: "No! Hungry Saver has 6 initiatives: Annamitra Seva (Food), Vidya Jyothi (Education), Suraksha Setu (Emergency kits), PunarAsha (Rehab & Clothes), Raksha Jyothi (Crisis/Medical/Animal), and Jyothi Nilayam (Shelters).",
    category: "General"
  },
  {
    id: 8,
    question: "How are beneficiaries selected?",
    answer: "Beneficiaries are identified through community members, local NGOs, and verified on the ground by volunteers before donor fulfillment.",
    category: "Community"
  },
  {
    id: 9,
    question: "What is PunarAsha?",
    answer: "PunarAsha focuses on donating clothes, electronics, appliances, and usable furniture to help rehabilitation centers and families rebuild their lives.",
    category: "Initiative"
  },
  {
    id: 10,
    question: "What is Vidya Jyothi?",
    answer: "Vidya Jyothi supports education for underprivileged children through sponsorships for school fees, books, notebooks, stationery, and uniforms.",
    category: "Initiative"
  },
  {
    id: 11,
    question: "What is Suraksha Setu?",
    answer: "Suraksha Setu connects donors with vulnerable communities to provide safety kits, hygiene packs, and emergency dry rations during crisis situations.",
    category: "Initiative"
  },
  {
    id: 12,
    question: "What is Raksha Jyothi?",
    answer: "Raksha Jyothi provides immediate emergency assistance for urgent human medical treatments, accident crises, and injured stray animal rescues.",
    category: "Initiative"
  },
  {
    id: 13,
    question: "Is my donation safe?",
    answer: "Yes! Every step is tracked in real-time, verified by background-approved volunteers, and delivery proof photos with timestamps are uploaded upon completion.",
    category: "General"
  },
  {
    id: 14,
    question: "Can NGOs and community groups request support?",
    answer: "Yes. Community members, families, and NGOs can register as Community users and post requests under any of our 6 initiatives.",
    category: "Community"
  },
  {
    id: 15,
    question: "How can I track my impact?",
    answer: "Both Donors and Volunteers have an 'Impact Hub' tab in their dashboard showing total meals saved, families helped, active badges, and complete delivery history.",
    category: "General"
  }
];
