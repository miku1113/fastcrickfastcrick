import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [groups, setGroups] = useState([
    {
      id: '1',
      name: 'Sunday Warriors',
      description: 'Weekly Sunday morning match at 7 AM.',
      playerIds: ['1', '2', '3'],
      messages: [
        { id: '1', senderId: '2', text: 'Who is bringing the ball?', timestamp: new Date() }
      ],
      polls: [
        { id: '1', question: 'Who is coming to play on Sunday?', options: [{ text: 'Coming', votes: ['1', '2'] }, { text: 'Not Coming', votes: [] }] }
      ],
    },
    {
      id: '2',
      name: 'Blue Blazers',
      description: 'Competitive Saturday evening matches.',
      playerIds: ['1', '4'],
      messages: [],
      polls: [],
    },
  ]);
  const [players, setPlayers] = useState([
    { 
      id: '1', 
      name: 'John Doe', 
      phoneNumber: '1234567890',
      stats: { matches: 25, runs: 450, wickets: 12, avg: 18.0, strikeRate: 120.5 }
    },
    { 
      id: '2', 
      name: 'Jane Smith', 
      phoneNumber: '0987654321',
      stats: { matches: 15, runs: 210, wickets: 8, avg: 14.0, strikeRate: 105.0 }
    },
    { 
      id: '3', 
      name: 'Virat Kohli', 
      phoneNumber: '9999999999',
      stats: { matches: 250, runs: 12000, wickets: 4, avg: 59.3, strikeRate: 93.5 }
    },
    { 
      id: '4', 
      name: 'MS Dhoni', 
      phoneNumber: '8888888888',
      stats: { matches: 350, runs: 10000, wickets: 1, avg: 50.6, strikeRate: 87.6 }
    },
  ]);

  const createGroup = (groupData) => {
    setGroups([...groups, { ...groupData, id: Date.now().toString(), messages: [], polls: [] }]);
  };

  return (
    <AppContext.Provider value={{ groups, players, createGroup }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
