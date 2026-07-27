import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { FAQS } from '../data/dummyData';

export default function HelpScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Help & Support</Text>
      <FlatList
        data={FAQS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.question}>Q: {item.question}</Text>
            <Text style={styles.answer}>A: {item.answer}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  item: { marginBottom: 16 },
  question: { fontSize: 15, fontWeight: '600', marginBottom: 4 },
  answer: { fontSize: 14 },
});
