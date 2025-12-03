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

/**
 * Typy dla API activity
 */

// Pojedyncze wydarzenie (zajęcia)
export interface Event {
  id: number;
  weekday: number; // 0 - niezaplanowane, 1 - poniedziałek, ..., 7 - niedziela
  start_time: string; // hh:mm
  length: string; // hh:mm
  break_length: string; // hh:mm
  end_time: string; // hh:mm
  room_id: number;
  room: string;
}

// Rocznik przypisany do aktywności
export interface StudentGroup {
  id: number;
  name: string;
  group: number;
}

// Pojedyncza aktywność
export interface Activity {
  id: number;
  subject_id: number;
  subject: string;
  event_array: Event[];
  students_count: number;
  students_array: StudentGroup[];
}

// Dane z result dla activity_list_for_students
export interface ActivityListResult {
  count: number;
  array: Activity[];
}

// Odpowiedź z API activity_list_for_students
export type ActivityListResponse = ApiResponse<ActivityListResult>;
