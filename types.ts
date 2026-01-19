
export interface MembershipPlan {
  name: string;
  price: string;
  duration: string;
  features: string[];
  popular?: boolean;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  membershipChoice: string;
  message: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}
