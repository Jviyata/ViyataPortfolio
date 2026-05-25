export interface Project {
  id: string;
  title: string;
  imageUrl: string;
  imageAlt: string;
  tags: string[];
  description?: string;
  challenge?: string;
  solution?: string;
  outcome?: string;
  duration?: string;
  role?: string;
  tools?: string[];
  liveUrl?: string;
  gallery?: string[];
}

export interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
