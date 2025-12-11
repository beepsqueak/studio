'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { JournalEntry } from '@/lib/types';
import { journalEntries as initialJournalEntries } from '@/lib/data';

interface JournalContextType {
  entries: JournalEntry[];
  addEntry: (entry: JournalEntry) => void;
}

const JournalContext = createContext<JournalContextType | undefined>(undefined);

export const JournalProvider = ({ children }: { children: ReactNode }) => {
  const [entries, setEntries] = useState<JournalEntry[]>(initialJournalEntries);

  const addEntry = (entry: JournalEntry) => {
    setEntries((prevEntries) => [entry, ...prevEntries]);
  };

  return (
    <JournalContext.Provider value={{ entries, addEntry }}>
      {children}
    </JournalContext.Provider>
  );
};

export const useJournal = () => {
  const context = useContext(JournalContext);
  if (context === undefined) {
    throw new Error('useJournal must be used within a JournalProvider');
  }
  return context;
};
