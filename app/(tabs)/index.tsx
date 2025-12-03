import axios from 'axios';
import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ActivityListResult } from '@/types/api';
import { Link } from 'expo-router';

export default function HomeScreen() {
  const [activities, setActivities] = useState<ActivityListResult | null>(null);
  const [activitiesLoading, setActivitiesLoading] = useState<boolean>(true);
  const [activitiesError, setActivitiesError] = useState<string | null>(null);

  // Pobieranie danych - próba różnych nazw parametrów
  useEffect(() => {
    const fetchActivities = async () => {
      try {
        setActivitiesLoading(true);
        setActivitiesError(null);

        const id = 840;

        // Próba 1: student_id zamiast id
        console.log('=== Próba 1: student_id ===');
        try {
          const response1 = await axios({
            method: 'GET',
            url: 'http://moria.umcs.lublin.pl/api/activity_list_for_students',
            data: JSON.stringify({ student_id: id }),
            headers: {
              'Content-Type': 'application/json',
              'User-Agent': 'PostmanRuntime/7.49.0',
            },
          });

          console.log('Odpowiedź (student_id):', response1.data);
          
          if (response1.data.status !== 'error') {
            setActivities(response1.data);
            return;
          }
        } catch (err1) {
          console.log('❌ student_id:', err1.message);
        }

        // Próba 2: students_id
        console.log('=== Próba 2: students_id ===');
        try {
          const response2 = await axios({
            method: 'GET',
            url: 'http://moria.umcs.lublin.pl/api/activity_list_for_students',
            data: JSON.stringify({ students_id: id }),
            headers: {
              'Content-Type': 'application/json',
              'User-Agent': 'PostmanRuntime/7.49.0',
            },
          });

          console.log('Odpowiedź (students_id):', response2.data);
          
          if (response2.data.status !== 'error') {
            setActivities(response2.data);
            return;
          }
        } catch (err2) {
          console.log('❌ students_id:', err2.message);
        }

        // Próba 3: student_group_id
        console.log('=== Próba 3: student_group_id ===');
        try {
          const response3 = await axios({
            method: 'GET',
            url: 'http://moria.umcs.lublin.pl/api/activity_list_for_students',
            data: JSON.stringify({ student_group_id: id }),
            headers: {
              'Content-Type': 'application/json',
              'User-Agent': 'PostmanRuntime/7.49.0',
            },
          });

          console.log('Odpowiedź (student_group_id):', response3.data);
          
          if (response3.data.status !== 'error') {
            setActivities(response3.data);
            return;
          }
        } catch (err3) {
          console.log('❌ student_group_id:', err3.message);
        }

        // Próba 4: group_id
        console.log('=== Próba 4: group_id ===');
        try {
          const response4 = await axios({
            method: 'GET',
            url: 'http://moria.umcs.lublin.pl/api/activity_list_for_students',
            data: JSON.stringify({ group_id: id }),
            headers: {
              'Content-Type': 'application/json',
              'User-Agent': 'PostmanRuntime/7.49.0',
            },
          });

          console.log('Odpowiedź (group_id):', response4.data);
          
          if (response4.data.status !== 'error') {
            setActivities(response4.data);
            return;
          }
        } catch (err4) {
          console.log('❌ group_id:', err4.message);
        }

        // Próba 5: Bez parametrów (może API zwróci info co potrzebuje)
        console.log('=== Próba 5: Bez parametrów ===');
        try {
          const response5 = await axios({
            method: 'GET',
            url: 'http://moria.umcs.lublin.pl/api/activity_list_for_students',
            data: JSON.stringify({}),
            headers: {
              'Content-Type': 'application/json',
              'User-Agent': 'PostmanRuntime/7.49.0',
            },
          });

          console.log('Odpowiedź (pusty body):', response5.data);
          
          if (response5.data.status !== 'error') {
            setActivities(response5.data);
            return;
          }
        } catch (err5) {
          console.log('❌ Pusty body:', err5.message);
        }

        throw new Error('Żadna nazwa parametru nie zadziałała');

      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Nieznany błąd';
        setActivitiesError(errorMsg);
        console.error('❌ Wszystkie próby zawiodły - sprawdź dokumentację API');
      } finally {
        setActivitiesLoading(false);
      }
    };

    fetchActivities();
  }, []);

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
        <ThemedText type="title">Welcome!</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 1: Try it</ThemedText>
        <ThemedText>
          Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
          Press{' '}
          <ThemedText type="defaultSemiBold">
            {Platform.select({
              ios: 'cmd + d',
              android: 'cmd + m',
              web: 'F12',
            })}
          </ThemedText>{' '}
          to open developer tools.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <Link href="/modal">
          <Link.Trigger>
            <ThemedText type="subtitle">Step 2: Explore</ThemedText>
          </Link.Trigger>
          <Link.Preview />
          <Link.Menu>
            <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
            <Link.MenuAction
              title="Share"
              icon="square.and.arrow.up"
              onPress={() => alert('Share pressed')}
            />
            <Link.Menu title="More" icon="ellipsis">
              <Link.MenuAction
                title="Delete"
                icon="trash"
                destructive
                onPress={() => alert('Delete pressed')}
              />
            </Link.Menu>
          </Link.Menu>
        </Link>

        <ThemedText>
          {`Tap the Explore tab to learn more about what's included in this starter app.`}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
        <ThemedText>
          {`When you're ready, run `}
          <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
          <ThemedText type="defaultSemiBold">app</ThemedText> directory. This will move the current{' '}
          <ThemedText type="defaultSemiBold">app</ThemedText> to{' '}
          <ThemedText type="defaultSemiBold">app-example</ThemedText>.
        </ThemedText>
      </ThemedView>

      {/* ZAKOMENTOWANE - TEST Z ID 840 */}
      {/* <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Wyszukaj swojego rocznika</ThemedText>
        
        {loading && <ThemedText>Ładowanie danych...</ThemedText>}
        {error && <ThemedText style={{ color: 'red' }}>Błąd: {error}</ThemedText>}
        
        {data && (
          <>
            <TextInput
              style={styles.searchInput}
              placeholder="Wpisz nazwę rocznika..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#999"
            />
            
            {selectedStudentId && (
              <ThemedView style={styles.selectedBox}>
                <ThemedText type="defaultSemiBold" style={{ color: '#007AFF' }}>
                  ✓ Wybrany rocznik: {selectedStudentName}
                </ThemedText>
                <ThemedText style={{ color: '#020101ff' }}>
                  ID: {selectedStudentId}
                </ThemedText>
              </ThemedView>
            )}
            
            <ThemedText type="defaultSemiBold">
              Znaleziono: {data.array?.filter((student) => 
                student.name && 
                student.name.trim() !== '' &&
                student.name.toLowerCase().includes(searchQuery.toLowerCase())
              ).length || 0} roczników
            </ThemedText>
            
            {data.array
              ?.filter((student) => 
                student.name && 
                student.name.trim() !== '' &&
                student.name.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((student) => (
                <TouchableOpacity
                  key={student.id}
                  style={[
                    styles.studentItem,
                    selectedStudentId === student.id && styles.studentItemSelected
                  ]}
                  onPress={() => {
                    setSelectedStudentId(student.id);
                    setSelectedStudentName(student.name);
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
          </>
        )}
      </ThemedView> */}

      {/* Sekcja planu zajęć */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Plan zajęć - TEST (ID: 840)</ThemedText>
          
          {activitiesLoading && <ThemedText>Ładowanie planu zajęć...</ThemedText>}
          {activitiesError && <ThemedText style={{ color: 'red' }}>Błąd: {activitiesError}</ThemedText>}
          
          {activities && activities.array && activities.array.length > 0 ? (
            <>
              <ThemedText type="defaultSemiBold">
                Znaleziono grup zajęć: {activities.array.length}
              </ThemedText>
              {activities.array.map((activity, activityIndex) => (
                activity.event_array && activity.event_array.length > 0 ? (
                  activity.event_array.map((event) => {
                    const dayNames = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];
                    return (
                      <ThemedView key={`${activityIndex}-${event.id}`} style={styles.activityItem}>
                        <ThemedText type="defaultSemiBold" style={styles.activityName}>
                          Zajęcia #{event.id}
                        </ThemedText>
                        <ThemedText style={styles.activityDetail}>
                          📅 Dzień: {dayNames[event.weekday] || `Dzień ${event.weekday}`}
                        </ThemedText>
                        <ThemedText style={styles.activityDetail}>
                          ⏰ Godziny: {event.start_time} - {event.end_time}
                        </ThemedText>
                        <ThemedText style={styles.activityDetail}>
                          ⏱️ Czas trwania: {event.length}
                        </ThemedText>
                        <ThemedText style={styles.activityDetail}>
                          🚪 Sala: {event.room}
                        </ThemedText>
                      </ThemedView>
                    );
                  })
                ) : null
              ))}
            </>
          ) : (
            activities && <ThemedText>Brak zajęć dla wybranego rocznika</ThemedText>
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
    borderColor: '#007AFF',
    marginVertical: 8,
  },
  activityItem: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#2a4a5a',
    borderRadius: 10,
    marginVertical: 6,
    backgroundColor: '#1a2f3f',
  },
  activityName: {
    fontSize: 16,
    marginBottom: 8,
    color: '#4a9eff',
  },
  activityDetail: {
    fontSize: 14,
    marginVertical: 2,
    color: '#ccc',
  },
});
