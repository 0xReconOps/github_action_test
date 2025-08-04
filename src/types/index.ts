export interface TestimonialType {
  id: number;
  name: string;
  role: string;
  content: string;
  image: string;
}

export interface EventType {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
}

export interface PartnerType {
  id: number;
  name: string;
  logo: string;
  description: string;
}

export interface ValueType {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface BenefitType {
  id: number;
  title: string;
  description: string;
  icon: string;
}