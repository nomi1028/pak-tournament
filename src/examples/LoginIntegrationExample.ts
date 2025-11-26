// Integration Example for LoginScreen
// Add these imports to your existing LoginScreen.tsx

import { useLogin } from '../api';
import { getErrorMessage } from '../utils/validation';

// Example of how to integrate in your LoginScreen component:

/*
// In your LoginScreen component:
const [formData, setFormData] = useState({
  email: '',
  password: '',
});

// Add the login hook
const loginMutation = useLogin();

// Update your handleLogin function:
const handleLogin = async () => {
  // Basic validation
  if (!formData.email.trim() || !formData.password.trim()) {
    Alert.alert('Error', 'Please fill in all fields');
    return;
  }

  try {
    setIsLoading(true);
    
    // Call the login API
    const result = await loginMutation.mutateAsync(formData);
    
    // Handle success - your backend returns: { message, user, token }
    Alert.alert(
      'Success',
      result.message || 'Login successful!',
      [
        {
          text: 'OK',
          onPress: () => {
            // Navigate to dashboard
            navigation.navigate('Dashboard');
          },
        },
      ]
    );
  } catch (error) {
    // Handle error
    const errorMessage = getErrorMessage(error);
    Alert.alert('Error', errorMessage);
  } finally {
    setIsLoading(false);
  }
};

// Update your button to show loading state:
const isLoading = loginMutation.isPending;

// In your JSX, update the button:
<TouchableOpacity
  style={[
    styles.loginButton,
    isLoading && styles.loginButtonDisabled,
  ]}
  onPress={handleLogin}
  disabled={isLoading}
>
  <Text style={styles.loginButtonText}>
    {isLoading ? 'Signing In...' : 'Sign In'}
  </Text>
</TouchableOpacity>
*/
