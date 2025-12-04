import axios from 'axios';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useStudent } from '@/contexts/StudentContext';
import { Student, StudentsListResult } from '@/types/api';

const API_BASE = 'https://express-js-on-vercel-eight-liard.vercel.app/api';

export default function HomeScreen() {
  const { selectedStudentId, selectedStudentName, setSelectedStudent } = useStudent();
  
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Pobieranie listy roczników
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        setError(null);

        // Endpoint students_list nie wymaga parametru id
        const response = await axios.get(`${API_BASE}?method=students_list`);

        console.log('📋 Odpowiedź students_list:', response.data);

        if (response.data.status === 'ok' && response.data.result) {
          const result: StudentsListResult = response.data.result;
          // Filtruj tylko roczniki z nazwą
          const validStudents = result.array.filter(
            (student) => student.name && student.name.trim() !== ''
          );
          console.log(`✅ Załadowano ${validStudents.length} roczników`);
          setStudents(validStudents);
        } else {
          throw new Error('Nieprawidłowa odpowiedź API');
        }
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Nieznany błąd';
        setError(errorMsg);
        console.error('❌ Błąd pobierania roczników:', errorMsg);
        if (axios.isAxiosError(err) && err.response) {
          console.error('Status:', err.response.status);
          console.error('Dane:', err.response.data);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  // Filtrowane roczniki na podstawie wyszukiwania
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#092b0bff', dark: '#6198a8ff' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Wybierz Rocznik</ThemedText>
      </ThemedView>

      {/* Wybrany rocznik */}
      {selectedStudentId && (
        <ThemedView style={styles.selectedBox}>
          <ThemedText type="defaultSemiBold" style={{ color: '#4a9eff' }}>
            ✓ Wybrany rocznik: {selectedStudentName}
          </ThemedText>
          <ThemedText style={{ color: '#ccc' }}>
            ID: {selectedStudentId}
          </ThemedText>
        </ThemedView>
      )}

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Wyszukaj swojego rocznika</ThemedText>
        
        {loading && <ThemedText>Ładowanie roczników...</ThemedText>}
        {error && <ThemedText style={{ color: 'red' }}>Błąd: {error}</ThemedText>}
        
        {!loading && !error && (
          <>
            <TextInput
              style={styles.searchInput}
              placeholder="Wpisz nazwę rocznika..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#999"
            />
            
            <ThemedText type="defaultSemiBold" style={{ marginVertical: 8 }}>
              Znaleziono: {filteredStudents.length} roczników
            </ThemedText>
            
            <ScrollView style={styles.studentsList}>
              {filteredStudents.map((student) => (
                <TouchableOpacity
                  key={student.id}
                  style={[
                    styles.studentItem,
                    selectedStudentId === student.id && styles.studentItemSelected
                  ]}
                  onPress={() => {
                    setSelectedStudent(student.id, student.name);
                  }}
                >
                  <ThemedText style={selectedStudentId === student.id ? styles.selectedText : {}}>
                    {student.name}
                  </ThemedText>
                  <ThemedText style={[styles.studentId, selectedStudentId === student.id && styles.selectedText]}>
                    ID: {student.id}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        )}
      </ThemedView>


    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  searchInput: {
    height: 40,
    borderWidth: 1,
    borderColor: '#692d2dff',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#290e0eff',
    marginVertical: 8,
  },
  studentItem: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#471515ff',
    borderRadius: 8,
    marginVertical: 4,
    backgroundColor: '#502121ff',
  },
  studentItemSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#192d3bff',
    borderWidth: 2,
  },
  studentId: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  selectedText: {
    color: '#007AFF',
    fontWeight: '600',
  },
  selectedBox: {
    padding: 12,
    backgroundColor: '#121c24ff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4a9eff',
    marginVertical: 8,
  },
  studentsList: {
    maxHeight: 400,
  },
});
