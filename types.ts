export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  location: string;
  subtitle: string;
  content: string[];
  imageUrl?: string;
  icon?: string;
}

export interface FaqItem {
  question: string;
  answer: string | string[];
  type?: 'list' | 'text';
}

export interface AboutSection {
  title?: string;
  content: string[];
}