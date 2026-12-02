import React, { createContext, useContext } from 'react';

export interface TabContextType {
  addTab: (id: string, label: string, icon: any, component?: React.ReactNode) => void;
}

export const TabContext = createContext<TabContextType>({ addTab: () => {} });

export const useTab = () => useContext(TabContext);
