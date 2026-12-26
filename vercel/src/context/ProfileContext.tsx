import React, { createContext, useContext, useState, useEffect } from 'react';
import { PROFILE_DATA } from '../data/portfolioData';
import { ProfileInfo } from '../types';
import { subscribeToProfile } from '../lib/firebase';

interface ProfileContextType {
  profile: ProfileInfo;
  avatarSrc: string;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<ProfileInfo>(PROFILE_DATA);
  const [avatarSrc, setAvatarSrc] = useState<string>(PROFILE_DATA.avatar || '/image.jpg');

  useEffect(() => {
    const unsubscribe = subscribeToProfile((cloudProfile) => {
      if (!cloudProfile) return;

      if (cloudProfile.avatarUrl) {
        setAvatarSrc(cloudProfile.avatarUrl);
      }

      setProfile((prev) => ({
        ...prev,
        name: cloudProfile.name || prev.name,
        title: cloudProfile.title || prev.title,
        phone: cloudProfile.phone || prev.phone,
        email: cloudProfile.email || prev.email,
        location: cloudProfile.location || prev.location,
        bio: cloudProfile.bio || prev.bio,
        summary: cloudProfile.summary || prev.summary,
      }));
    });

    return () => unsubscribe();
  }, []);

  return (
    <ProfileContext.Provider value={{ profile, avatarSrc }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};
