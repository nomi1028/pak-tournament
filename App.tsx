import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { QueryProvider } from './src/providers/QueryProvider';
import { UserProvider } from './src/contexts/UserContext';

const App: React.FC = () => {
  return (
    <QueryProvider>
      <UserProvider>
        <AppNavigator />
      </UserProvider>
    </QueryProvider>
  );
};

export default App;
