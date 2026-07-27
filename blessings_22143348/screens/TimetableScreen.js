import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { TIMETABLE } from '../data/dummyData';

export default function TimetableScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Timetable</Text>
      <FlatList
        data={TIMETABLE}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.day}>
              {item.day} · {item.time}
            </Text>
            <Text style={styles.meta}>
              {item.course} — {item.venue}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  item: { marginBottom: 14 },
  day: { fontSize: 15, fontWeight: '600' },
  meta: { fontSize: 13, color: '#666' },
});
