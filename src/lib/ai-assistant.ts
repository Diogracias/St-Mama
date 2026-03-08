/**
 * ST. MAMA AI WEBSITE ASSISTANT - CORE BRAIN
 * 
 * Purpose: Provides navigational and business guidance for St. Mama Nig. Ltd.
 * Safety: Strictly forbids medical advice and hands off complex queries to human support.
 */

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    type?: 'standard' | 'safety_handoff' | 'handoff_links';
}

const SUPPORT_CHANNELS = {
    whatsapp: "+2348034229494",
    email: "Stmamanigltdhappy@gmail.com",
    phone: "08034229494",
    whatsappLink: "https://wa.me/2348034229494"
};

const SAFETY_KEYWORDS = [
    'dosage', 'dose', 'treat', 'cure', 'diagnosis', 'prescribe', 'prescription',
    'safe', 'side effect', 'allergy', 'pregnant', 'take how many', 'how to use',
    'body pain', 'headache', 'malaria', 'doctor', 'physician', 'instruction'
];

const NAVIGATION_KEYWORDS = {
    products: ['product', 'catalogue', 'list', 'medicine', 'drug', 'items'],
    distributor: ['distributor', 'partner', 'wholesale', 'become', 'apply', 'rc number', 'pcn'],
    contact: ['contact', 'address', 'office', 'branch', 'email', 'phone', 'location', 'onitsha'],
    about: ['about', 'company', 'story', 'history', 'who are you', 'mama nig']
};

export const processAIResponse = async (userMessage: string): Promise<Partial<Message>> => {
    const input = userMessage.toLowerCase();

    // 1. SAFETY CHECK (Medical Advice)
    if (SAFETY_KEYWORDS.some(k => input.includes(k))) {
        return {
            role: 'assistant',
            type: 'safety_handoff',
            content: "I apologize, but as a website assistant, I am not qualified to provide medical advice, dosage instructions, or treatment recommendations. For your safety, please consult a qualified healthcare professional or contact our pharmaceutical support team directly."
        };
    }

    // 2. DISTRIBUTOR GUIDANCE
    if (input.includes('distributor') || input.includes('apply') || input.includes('wholesale')) {
        return {
            role: 'assistant',
            content: "We are always looking for reliable partners! To become a distributor, you'll need a valid PCN license and CAC registration. You can apply directly through our [Distributor Application page](/distributor). Would you like me to guide you there?"
        };
    }

    // 3. PRODUCT NAVIGATION
    if (input.includes('product') || input.includes('catalogue') || input.includes('multi-vitamin')) {
        return {
            role: 'assistant',
            content: "We import a wide range of pharmaceuticals, including Multi-Vitamins, Veterinary, and General Medicines. You can browse our full [Product Catalogue here](/products). Is there a specific category you are interested in?"
        };
    }

    // 4. CONTACT / BRANCH INFO
    if (input.includes('office') || input.includes('branch') || input.includes('where') || input.includes('address')) {
        return {
            role: 'assistant',
            content: "Our head office is located at 22 Palmer Street Fegge, Onitsha, Anambra State. We distribute nationwide across all 36 states. You can find full branch details on our [Contact Page](/contact)."
        };
    }

    // 5. PRICING/INQUIRY
    if (input.includes('price') || input.includes('cost') || input.includes('buy')) {
        return {
            role: 'assistant',
            content: "For current pricing and wholesale inquiries, please use the 'Request Pricing' button on any product page or contact our sales team directly via WhatsApp. Pricing depends on order volume."
        };
    }

    // 6. GENERAL GREETING
    if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
        return {
            role: 'assistant',
            content: "Hello! I'm the St. Mama Assistant. I can help you find products, guide you through the distributor application, or provide company information. How can I help you today?"
        };
    }

    // 7. FALLBACK
    return {
        role: 'assistant',
        content: "I'm not quite sure I understand that. I can help with product information, distributor applications, or general company details. For anything else, would you like to speak with our human support team?",
        type: 'handoff_links'
    };
};

export const getHandoffMessage = (topic: string) => {
    const text = encodeURIComponent(`Hello St. Mama Support, I have a question regarding: ${topic}`);
    return `${SUPPORT_CHANNELS.whatsappLink}?text=${text}`;
};

export { SUPPORT_CHANNELS };
