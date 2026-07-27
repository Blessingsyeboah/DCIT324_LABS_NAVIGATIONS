import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { COURSES } from '../data/dummyData';

export default function CoursesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Enrolled Courses</Text>
      <FlatList
        data={COURSES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.code}>
              {item.code} — {item.title}
            </Text>
            <Text style={styles.meta}>{item.credits} credit hour(s)</Text>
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
  code: { fontSize: 15, fontWeight: '600' },
  meta: { fontSize: 13, color: '#666' },
});
