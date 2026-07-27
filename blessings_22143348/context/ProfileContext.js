import React, { createContext, useContext, useState } from 'react';

const ProfileContext = createContext(null);

const INITIAL_PROFILE = {
  name: 'Ama Mensah',
  indexNumber: '10987654',
  programme: 'BSc. Computer Science',
  level: '300',
  bio: 'Aspiring mobile developer and campus tech enthusiast.',
};

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(INITIAL_PROFILE);

  const updateProfile = (updates) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return ctx;
}
