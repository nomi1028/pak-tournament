// Integration Example for SignupFormScreen
// Add these imports to your existing SignupFormScreen.tsx

import { useSignup } from '../api';
import { validateSignupForm, getErrorMessage } from '../utils/validation';

// Example of how to integrate in your SignupFormScreen component:

/*
// In your SignupFormScreen component, update the form data state:
const [formData, setFormData] = useState({
  phoneNumber: '',
  email: '',
  password: '',
  confirmPassword: '',
  role: 'PLAYER' as 'PLAYER' | 'ORGANIZER' | 'ADMIN', // Default role
});

// Add the signup hook
const signupMutation = useSignup();

// Update your handleSignup function:
const handleSignup = async () => {
  // Validate form first
  const validation = validateSignupForm(formData);
  
  if (!validation.isValid) {
    setFormErrors(validation.errors);
    return;
  }

  try {
    setIsLoading(true);
    
    // Call the signup API
    const result = await signupMutation.mutateAsync(formData);
    
    // Handle success - your backend returns: { message, user, token }
    Alert.alert(
      'Success',
      result.message || 'Account created successfully!',
      [
        {
          text: 'OK',
          onPress: () => {
            // Navigate to dashboard or next screen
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
const isLoading = signupMutation.isPending;

// In your JSX, update the button:
<TouchableOpacity
  style={[
    styles.signupButton,
    isLoading && styles.signupButtonDisabled,
  ]}
  onPress={handleSignup}
  disabled={isLoading}
>
  <Text style={styles.signupButtonText}>
    {isLoading ? 'Creating Account...' : 'Create Account'}
  </Text>
</TouchableOpacity>
*/
