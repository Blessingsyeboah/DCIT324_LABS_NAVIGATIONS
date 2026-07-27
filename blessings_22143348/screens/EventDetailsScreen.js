import React from 'react';
import { View, Text, Button, StyleSheet, ScrollView } from 'react-native';

export default function EventDetailsScreen({ route, navigation }) {
  const { event } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.date}>{event.date}</Text>
      <Text style={styles.description}>{event.description}</Text>
      <Button title="Back to Feed" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 6 },
  date: { fontSize: 13, color: '#666', marginBottom: 16 },
  description: { fontSize: 16, lineHeight: 22, marginBottom: 24 },
});
