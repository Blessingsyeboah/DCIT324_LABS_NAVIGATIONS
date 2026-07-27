import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Campus Connect</Text>
      <Text style={styles.text}>
        A simple app to help students stay on top of announcements, courses, timetables, and campus news.
      </Text>
      <Text style={styles.credit}>Built by: Kwame Owusu</Text>
      <Text style={styles.credit}>Student ID: 10945231</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  text: { fontSize: 15, marginBottom: 20 },
  credit: { fontSize: 14, marginBottom: 4 },
});
