export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceItem {
  key: string;
  title: string;
  description: string;
  includes: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  alt: string;
}

export interface SeasonalNote {
  title: string;
  content: string;
  author: string;
}
