import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface StudentContextType {
  selectedStudentId: number | null;
  selectedStudentName: string | null;
  setSelectedStudent: (id: number, name: string) => Promise<void>;
  clearSelectedStudent: () => Promise<void>;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

const STORAGE_KEY = '@selected_student';

export function StudentProvider({ children }: { children: ReactNode }) {
  const [selectedStudentId, setSelectedStudentId] = useState<number | null>(null);
  const [selectedStudentName, setSelectedStudentName] = useState<string | null>(null);

  // Wczytaj zapisane dane przy starcie
  useEffect(() => {
    loadSelectedStudent();
  }, []);

  const loadSelectedStudent = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        const { id, name } = JSON.parse(saved);
        setSelectedStudentId(id);
        setSelectedStudentName(name);
      }
    } catch (error) {
      console.error('Błąd wczytywania wybranego rocznika:', error);
    }
  };

  const setSelectedStudent = async (id: number, name: string) => {
    try {
      setSelectedStudentId(id);
      setSelectedStudentName(name);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ id, name }));
    } catch (error) {
      console.error('Błąd zapisywania wybranego rocznika:', error);
    }
  };

  const clearSelectedStudent = async () => {
    try {
      setSelectedStudentId(null);
      setSelectedStudentName(null);
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Błąd usuwania wybranego rocznika:', error);
    }
  };

  return (
    <StudentContext.Provider
      value={{
        selectedStudentId,
        selectedStudentName,
        setSelectedStudent,
        clearSelectedStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudent() {
  const context = useContext(StudentContext);
  if (context === undefined) {
    throw new Error('useStudent must be used within a StudentProvider');
  }
  return context;
}
