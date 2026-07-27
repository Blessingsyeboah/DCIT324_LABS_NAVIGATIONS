import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useProfile } from '../context/ProfileContext';

export default function ProfileScreen() {
  const { profile } = useProfile();
  // navigation.getParent() reaches up to the Root Stack Navigator so we can
  // push EditProfile, which lives outside the Drawer/Tab navigators.
  const navigation = useNavigation();

  const handleEditProfile = () => {
    const rootNavigation = navigation.getParent('RootStack') || navigation;
    rootNavigation.navigate('EditProfile', {
      currentProfile: profile,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Profile</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>{profile.name}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Index Number:</Text>
        <Text style={styles.value}>{profile.indexNumber}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Programme:</Text>
        <Text style={styles.value}>{profile.programme}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Level:</Text>
        <Text style={styles.value}>{profile.level}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Bio:</Text>
        <Text style={styles.value}>{profile.bio}</Text>
      </View>

      <View style={styles.button}>
        <Button title="Edit Profile" onPress={handleEditProfile} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  row: { flexDirection: 'row', marginBottom: 10 },
  label: { fontSize: 15, fontWeight: '600', width: 130 },
  value: { fontSize: 15, flex: 1 },
  button: { marginTop: 20 },
});
