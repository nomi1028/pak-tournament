import React, { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useUser } from '../contexts/UserContext';

/**
 * Higher-order component that redirects authenticated users away from auth screens
 */
export const withAuthGuard = <P extends object>(
  WrappedComponent: React.ComponentType<P>
) => {
  const AuthGuard: React.FC<P> = (props) => {
    const navigation = useNavigation();
    const { user } = useUser();

    useEffect(() => {
      if (user) {
        // If user is logged in, redirect to main app
        navigation.replace('MainApp');
      }
    }, [user, navigation]);

    // Don't render the component if user is authenticated
    if (user) {
      return null;
    }

    return <WrappedComponent {...props} />;
  };

  AuthGuard.displayName = `withAuthGuard(${WrappedComponent.displayName || WrappedComponent.name})`;
  
  return AuthGuard;
};

/**
 * Higher-order component that redirects unauthenticated users to login
 */
export const withProtectedRoute = <P extends object>(
  WrappedComponent: React.ComponentType<P>
) => {
  const ProtectedRoute: React.FC<P> = (props) => {
    const navigation = useNavigation();
    const { user, isLoading } = useUser();

    useEffect(() => {
      if (!isLoading && !user) {
        // If user is not logged in, redirect to login
        navigation.replace('Login');
      }
    }, [user, isLoading, navigation]);

    // Don't render the component if user is not authenticated
    if (!isLoading && !user) {
      return null;
    }

    return <WrappedComponent {...props} />;
  };

  ProtectedRoute.displayName = `withProtectedRoute(${WrappedComponent.displayName || WrappedComponent.name})`;
  
  return ProtectedRoute;
};

