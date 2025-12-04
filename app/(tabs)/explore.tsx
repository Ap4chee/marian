import axios from 'axios';
import { useEffect, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';
import { useStudent } from '@/contexts/StudentContext';
import { ActivityListResult } from '@/types/api';

const WEEKDAYS = ['Niedziela', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota'];
const API_BASE = 'https://express-js-on-vercel-eight-liard.vercel.app/api';

export default function TabTwoScreen() {
  const { selectedStudentId, selectedStudentName } = useStudent();
  const [activities, setActivities] = useState<ActivityListResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState<number>(new Date().getDay()); // 0-6

  // Pobieranie planu zajęć gdy zmieni się wybrany rocznik
  useEffect(() => {
    if (!selectedStudentId) {
      setActivities(null);
      return;
    }

    const fetchActivities = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get(
          `${API_BASE}?method=activity_list_for_students&id=${selectedStudentId}`
        );

        if (response.data.status === 'ok' && response.data.result) {
          setActivities(response.data.result);
        } else {
          throw new Error('Nieprawidłowa odpowiedź API');
        }
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Nieznany błąd';
        setError(errorMsg);
        console.error('❌ Błąd pobierania planu zajęć:', errorMsg);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, [selectedStudentId]);

  // Filtruj zajęcia dla wybranego dnia
  const getDayActivities = () => {
    if (!activities || !activities.array) return [];
    
    const dayEvents: any[] = [];
    activities.array.forEach((activity) => {
      if (activity.event_array) {
        activity.event_array.forEach((event) => {
          if (event.weekday === selectedDay) {
            dayEvents.push({
              ...event,
              activity_name: activity.name || 'Bez nazwy',
            });
          }
        });
      }
    });
    
    // Sortuj po czasie rozpoczęcia
    return dayEvents.sort((a, b) => {
      const timeA = a.start_time || '00:00';
      const timeB = b.start_time || '00:00';
      return timeA.localeCompare(timeB);
    });
  };

  const dayActivities = getDayActivities();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          Plan Zajęć
        </ThemedText>
      </ThemedView>

      {/* Informacja o wybranym roczniku */}
      {!selectedStudentId ? (
        <ThemedView style={styles.infoBox}>
          <ThemedText style={{ fontSize: 16, textAlign: 'center' }}>
            📚 Wybierz rocznik w zakładce głównej, aby zobaczyć plan zajęć
          </ThemedText>
        </ThemedView>
      ) : (
        <ThemedView style={styles.selectedInfo}>
          <ThemedText type="defaultSemiBold" style={{ color: '#4a9eff' }}>
            📖 {selectedStudentName}
          </ThemedText>
          <ThemedText style={{ color: '#ccc', fontSize: 12 }}>
            ID: {selectedStudentId}
          </ThemedText>
        </ThemedView>
      )}

      {loading && <ThemedText>Ładowanie planu zajęć...</ThemedText>}
      {error && (
        <ThemedView style={styles.errorBox}>
          <ThemedText style={{ color: 'red', fontWeight: 'bold' }}>Błąd:</ThemedText>
          <ThemedText style={{ color: 'red' }}>{error}</ThemedText>
        </ThemedView>
      )}

      {selectedStudentId && activities && (
        <ThemedView>
          {/* Kalendarz - wybór dnia tygodnia */}
          <ThemedView style={styles.calendarContainer}>
            <ThemedText type="subtitle" style={{ marginBottom: 12 }}>
              Wybierz dzień tygodnia:
            </ThemedText>
            <View style={styles.daysRow}>
              {WEEKDAYS.map((day, index) => (
                index !== 0 && ( // Pomiń niedzielę (index 0)
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.dayButton,
                      selectedDay === index && styles.dayButtonSelected
                    ]}
                    onPress={() => setSelectedDay(index)}
                  >
                    <ThemedText style={[
                      styles.dayButtonText,
                      selectedDay === index && styles.dayButtonTextSelected
                    ]}>
                      {day.substring(0, 3)}
                    </ThemedText>
                  </TouchableOpacity>
                )
              ))}
            </View>
          </ThemedView>

          {/* Plan zajęć dla wybranego dnia */}
          <ThemedView style={styles.scheduleContainer}>
            <ThemedText type="subtitle" style={{ marginBottom: 12 }}>
              {WEEKDAYS[selectedDay]}
            </ThemedText>

            {dayActivities.length === 0 ? (
              <ThemedView style={styles.noClassesBox}>
                <ThemedText style={{ textAlign: 'center', fontSize: 16 }}>
                  🎉 Brak zajęć w tym dniu
                </ThemedText>
              </ThemedView>
            ) : (
              dayActivities.map((event, index) => (
                <ThemedView key={`${event.id}-${index}`} style={styles.classCard}>
                  <View style={styles.timeColumn}>
                    <ThemedText style={styles.timeText}>{event.start_time}</ThemedText>
                    <ThemedText style={styles.timeDivider}>—</ThemedText>
                    <ThemedText style={styles.timeText}>{event.end_time}</ThemedText>
                  </View>
                  
                  <View style={styles.classInfo}>
                    <ThemedText type="defaultSemiBold" style={styles.className}>
                      {event.activity_name}
                    </ThemedText>
                    <ThemedText style={styles.classRoom}>
                      🚪 Sala: {event.room || 'Nieokreślona'}
                    </ThemedText>
                    <ThemedText style={styles.classDuration}>
                      ⏱️ Czas trwania: {event.length || 'N/A'}
                    </ThemedText>
                  </View>
                </ThemedView>
              ))
            )}
          </ThemedView>

          <ThemedText style={{ marginTop: 16, color: '#888', fontSize: 12 }}>
            Znaleziono przedmiotów: {activities.count || 0}
          </ThemedText>
        </ThemedView>
      )}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  infoBox: {
    padding: 16,
    marginBottom: 16,
    backgroundColor: '#e8f4f8',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#4a9eff',
  },
  selectedInfo: {
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#121c24ff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4a9eff',
  },
  errorBox: {
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#ffe6e6',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ff4444',
  },
  calendarContainer: {
    marginBottom: 20,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  dayButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: '#2a2a2a',
    borderWidth: 1,
    borderColor: '#444',
    alignItems: 'center',
  },
  dayButtonSelected: {
    backgroundColor: '#4a9eff',
    borderColor: '#4a9eff',
  },
  dayButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ccc',
  },
  dayButtonTextSelected: {
    color: '#ffffff',
  },
  scheduleContainer: {
    marginBottom: 16,
  },
  noClassesBox: {
    padding: 24,
    backgroundColor: '#1a2a1a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#4a9eff',
  },
  classCard: {
    flexDirection: 'row',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: '#1a2f3f',
    borderWidth: 1,
    borderColor: '#2a4a5a',
  },
  timeColumn: {
    marginRight: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: 16,
    borderRightWidth: 2,
    borderRightColor: '#4a9eff',
  },
  timeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#4a9eff',
  },
  timeDivider: {
    fontSize: 12,
    color: '#666',
    marginVertical: 2,
  },
  classInfo: {
    flex: 1,
  },
  className: {
    fontSize: 16,
    marginBottom: 6,
    color: '#4a9eff',
  },
  classRoom: {
    fontSize: 13,
    color: '#ccc',
    marginBottom: 4,
  },
  classDuration: {
    fontSize: 13,
    color: '#888',
  },
});
