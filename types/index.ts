export type StudentType = 'Premium' | 'Visitante';

export interface Student {
  id: string;
  name: string;
  email: string;
  type: StudentType;
  registrationDate: string;
}

export interface Evaluation {
  id: string;
  studentId: string;
  subject: string;
  score: number;
  date: string;
  term: number; // 1, 2, or 3 for trimester
}

export interface Class {
  id: string;
  name: string;
  description: string;
  date: string;
  materials: string[]; // URLs or IDs
}

export interface Material {
  id: string;
  title: string;
  type: 'PDF' | 'Video' | 'Link' | 'Outro';
  url: string;
  uploadDate: string;
}
