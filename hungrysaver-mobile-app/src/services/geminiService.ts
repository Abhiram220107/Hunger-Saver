import { CHATBOT_FAQS, FAQItem } from '../config/chatbotData';

// System prompt grounding the assistant in Hungry Saver knowledge
const SYSTEM_PROMPT = `
You are the Hungry Saver AI Community Assistant, an empathetic, helpful, and knowledgeable guide for the Hungry Saver platform.
Hungry Saver operates across Andhra Pradesh and Tamil Nadu (cities like Vijayawada, Guntur, Visakhapatnam, Tirupati, Krishnan Koil, etc.).
We support 6 core initiatives:
1. Annamitra Seva: Surplus food recovery & feeding hungry families.
2. Vidya Jyothi: Sponsoring education, fees, books, notebooks, and uniforms for needy children.
3. Suraksha Setu: Safety and hygiene kits, emergency rations for vulnerable communities.
4. PunarAsha: Donating usable clothes, electronics, appliances, and furniture.
5. Raksha Jyothi: Emergency response for human medical crises and stray animal rescues.
6. Jyothi Nilayam: Habitat, repairs, and provisions for orphanages, elder homes, and animal shelters.

User Roles:
- Donors: Post donations, track status, claim community calls.
- Volunteers: City-filtered task pickups, verification of community calls on the ground.
- Community Members: Submit requests for assistance.
- Admins: Manage platform approvals and monitor city activity.

Keep responses concise, warm, actionable, and formatted nicely with bullet points where appropriate. If asked how to perform an action, guide them step-by-step using the mobile app tabs.
`;

export const askChatbot = async (query: string): Promise<string> => {
  const normalizedQuery = query.toLowerCase().trim();

  // Check if a direct FAQ match exists
  const exactMatch = CHATBOT_FAQS.find(faq => 
    normalizedQuery.includes(faq.question.toLowerCase()) || 
    faq.question.toLowerCase().includes(normalizedQuery)
  );

  if (exactMatch) {
    return exactMatch.answer;
  }

  // Keyword-based fallback search
  const keywords = normalizedQuery.split(' ').filter(w => w.length > 3);
  let bestFaq: FAQItem | null = null;
  let maxScore = 0;

  for (const faq of CHATBOT_FAQS) {
    let score = 0;
    const combined = (faq.question + ' ' + faq.answer + ' ' + (faq.category || '')).toLowerCase();
    for (const kw of keywords) {
      if (combined.includes(kw)) score++;
    }
    if (score > maxScore) {
      maxScore = score;
      bestFaq = faq;
    }
  }

  if (bestFaq && maxScore >= 1) {
    return bestFaq.answer;
  }

  // Default fallback response
  return "Hungry Saver is here to help! You can donate across our 6 initiatives (Food, Education, Safety, Clothes & Furniture, Medical/Animal Rescue, and Shelters), request community support, or volunteer in your city. How can I assist you today?";
};
