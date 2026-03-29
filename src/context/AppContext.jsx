import { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [role, setRole] = useState(null); // 'customer' | 'admin'
  const [userData, setUserData] = useState({ token_id: null });
  
  return (
    <AppContext.Provider value={{ role, setRole, userData, setUserData }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
