import React, { createContext, useContext } from 'react';
import { SectionId } from '../types';

interface NavigationContextType {
  navigateTo: (id: SectionId) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider: React.FC<{
  navigateTo: (id: SectionId) => void;
  children: React.ReactNode;
}> = ({ navigateTo, children }) => (
  <NavigationContext.Provider value={{ navigateTo }}>{children}</NavigationContext.Provider>
);

export const useNavigation = () => useContext(NavigationContext);
