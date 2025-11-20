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
 * Typy dla API activity_list_for_students
 */

// Pomocniczy typ dla obiektów z API (mogą być stringiem lub obiektem)
export interface ApiObject {
  id: number;
  name: string;
  shortcut?: string;
}

// Pojedyncze wydarzenie (zajęcia) w event_array
export interface ActivityEvent {
  id: number;
  weekday: number;
  start_time: string;
  end_time: string;
  length: string;
  break_length: string;
  room: string;
  room_id: number;
}

// Pojedyncza aktywność z event_array
export interface Activity {
  event_array: ActivityEvent[];
  [key: string]: any; // Dla innych pól które mogą być w odpowiedzi
}

// Dane z result dla activity_list_for_students
export interface ActivityListResult {
  count?: number;
  array: Activity[];
}

// Odpowiedź z API activity_list_for_students
export type ActivityListResponse = ApiResponse<ActivityListResult>;
