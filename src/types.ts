export type BookTier = 'FREE' | 'VIP';

export type BookLanguage = 'en' | 'so' | 'ar';

export type NavPage =
  | 'home'
  | 'library'
  | 'free'
  | 'vip'
  | 'about'
  | 'contact'
  | 'admin';

export interface BookChapter {
  title: string;
  paragraphs: string[];
}

export interface LocalizedBookEdition {
  title: string;
  subtitle: string;
  desc: string;
  chapters: BookChapter[];
}

export interface CoverPalette {
  bg: string;
  accent: string;
  ink: string;
  muted: string;
  motif:
    | 'rubelhizb'
    | 'mihrab'
    | 'crescent'
    | 'mashrabiya'
    | 'dome'
    | 'compass'
    | 'arch'
    | 'wave'
    | 'grid'
    | 'sun'
    | 'prism'
    | 'botanical'
    | 'orbit';
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  tier: BookTier;
  desc: string;
  editionNumber: string;
  readingTime: string;
  languages: BookLanguage[];
  coverImage?: string;
  coverPalette: CoverPalette;
  chapters: BookChapter[];
  translations?: Record<BookLanguage, LocalizedBookEdition>;
}

export interface UserSession {
  name: string;
  email: string;
  role: 'user' | 'admin';
  isVip: boolean;
}

export interface PaymentSubmission {
  id: string;
  user: string;
  email: string;
  ref: string;
  amount: string;
  status: 'pending' | 'approved';
  submittedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface ToastState {
  message: string;
  isError: boolean;
  visible: boolean;
}
