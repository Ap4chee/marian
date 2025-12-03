/**
 * Typy dla API students
 */

// Pojedynczy student z API GET api/students
export interface Student {
  id: number;
  name: string;
}

// Dane z result dla students_list
export interface StudentsListResult {
  count: number;
  array: Student[];
}

// Pełna odpowiedź z API (wrapper)
export interface ApiResponse<T> {
  status: string;
  result?: T;
  error?: string;
}

// Odpowiedź z API students_list
export type StudentsListResponse = ApiResponse<StudentsListResult>;
