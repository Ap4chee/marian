import { StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';
import { useFetchDataGet } from '@/hooks/useFetchDataPost';
import { ActivityListResult } from '@/types/api';

const WEEKDAYS = ['Niezaplanowane', 'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];

export default function TabTwoScreen() {
  // Używamy body zamiast params - GET z JSON body
  const { data, loading, error, rawResponse } = useFetchDataGet<ActivityListResult>(
    'http://moria.umcs.lublin.pl/api/activity_list_for_students',
    undefined, // params
    { id: 840 } // body - to zostanie wysłane jako JSON body w GET request
  );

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

      {/* Debug Info */}
      {rawResponse && (
        <ThemedView style={styles.debugSection}>
          <ThemedText type="defaultSemiBold" style={{ marginBottom: 8 }}>
            🔍 Debug Info:
          </ThemedText>
          <ThemedText style={styles.debugText}>
            Status: {rawResponse.status}
          </ThemedText>
          <ThemedText style={styles.debugText}>
            Response: {JSON.stringify(rawResponse.data).substring(0, 150)}...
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

      {data && (
        <ThemedView>
          <ThemedText type="subtitle" style={{ marginBottom: 12 }}>
            Liczba przedmiotów: {data.count}
          </ThemedText>

          {data.array?.map((activity) => (
            <ThemedView key={activity.id} style={styles.activityCard}>
              <ThemedText type="defaultSemiBold" style={styles.subjectName}>
                {activity.subject}
              </ThemedText>
              
              <ThemedText style={styles.activityInfo}>
                ID przedmiotu: {activity.subject_id}
              </ThemedText>
              
              {activity.event_array && activity.event_array.length > 0 ? (
                <>
                  <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
                    Terminy zajęć:
                  </ThemedText>
                  {activity.event_array.map((event) => (
                    <ThemedView key={event.id} style={styles.eventCard}>
                      <ThemedText style={styles.weekday}>
                        📅 {WEEKDAYS[event.weekday] || 'Nieznany'}
                      </ThemedText>
                      <ThemedText style={styles.eventTime}>
                        ⏰ {event.start_time} - {event.end_time}
                      </ThemedText>
                      <ThemedText style={styles.eventRoom}>
                        🏛️ Sala: {event.room || 'Nieokreślona'}
                      </ThemedText>
                    </ThemedView>
                  ))}
                </>
              ) : (
                <ThemedText style={styles.noEvents}>
                  Brak zaplanowanych zajęć
                </ThemedText>
              )}

              {activity.students_array && activity.students_array.length > 0 && (
                <>
                  <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
                    Grupy ({activity.students_count}):
                  </ThemedText>
                  {activity.students_array.map((student) => (
                    <ThemedText key={student.id} style={styles.studentGroup}>
                      • {student.name} (Grupa {student.group})
                    </ThemedText>
                  ))}
                </>
              )}
            </ThemedView>
          ))}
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
  debugSection: {
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  debugText: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: '#333',
    marginBottom: 2,
  },
  errorBox: {
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#ffe6e6',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ff4444',
  },
  activityCard: {
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#f9f9f9',
  },
  subjectName: {
    fontSize: 18,
    marginBottom: 8,
    color: '#007AFF',
  },
  activityInfo: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  sectionTitle: {
    marginTop: 12,
    marginBottom: 8,
    fontSize: 14,
  },
  eventCard: {
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
    backgroundColor: '#e8f4f8',
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  weekday: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  eventTime: {
    fontSize: 13,
    marginBottom: 2,
  },
  eventRoom: {
    fontSize: 13,
    color: '#555',
  },
  noEvents: {
    fontStyle: 'italic',
    color: '#999',
    marginTop: 8,
  },
  studentGroup: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
});
