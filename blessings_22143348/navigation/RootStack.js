import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from '../screens/WelcomeScreen';
import DrawerNavigator from './DrawerNavigator';
import EditProfileScreen from '../screens/EditProfileScreen';

const Stack = createNativeStackNavigator();

export default function RootStack() {
  return (
    // id="RootStack" lets deeply nested screens (e.g. Profile inside the
    // Tab Navigator inside the Drawer Navigator) call
    // navigation.getParent('RootStack') to push EditProfile on top of
    // everything, regardless of how deep they are nested.
    <Stack.Navigator id="RootStack" initialRouteName="Welcome">
      <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Main" component={DrawerNavigator} options={{ headerShown: false }} />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{ presentation: 'card', title: 'Edit Profile' }}
      />
    </Stack.Navigator>
  );
}
