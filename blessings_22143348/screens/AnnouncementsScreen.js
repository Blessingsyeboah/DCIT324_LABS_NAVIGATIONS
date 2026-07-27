import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { ANNOUNCEMENTS } from '../data/dummyData';

export default function AnnouncementsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Announcements</Text>
      <FlatList
        data={ANNOUNCEMENTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemDate}>{item.date}</Text>
            <Text style={styles.itemText}>{item.text}</Text>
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
  itemTitle: { fontSize: 16, fontWeight: '600' },
  itemDate: { fontSize: 12, color: '#666', marginBottom: 4 },
  itemText: { fontSize: 14 },
});
