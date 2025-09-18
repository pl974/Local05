export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  price: {
    amount: string;
    unit: string;
  };
  category: 'coworking' | 'fablab' | 'impression' | 'serigraphie';
  featured?: boolean;
}

export interface PricingTier {
  id: string;
  name: string;
  price: {
    amount: string;
    period: string;
  };
  features: string[];
  popular?: boolean;
  cta: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  image?: string;
  tags: string[];
  category: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  service: string;
  message: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface Stat {
  number: string;
  label: string;
}

export interface AnimationVariant {
  hidden: {
    opacity: number;
    y?: number;
    x?: number;
    scale?: number;
  };
  visible: {
    opacity: number;
    y?: number;
    x?: number;
    scale?: number;
    transition?: {
      duration?: number;
      delay?: number;
      ease?: string;
    };
  };
}