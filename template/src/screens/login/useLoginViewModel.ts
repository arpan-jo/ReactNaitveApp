import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useStores } from '../../store';

export const useLoginViewModel = () => {
  const { authStore } = useStores();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onBlur',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const submitLogin = async () => {
    let result = false;
    
    // We await the React Hook Form submit handler so we can return a success boolean to the View.
    await handleSubmit(async (data) => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        // Simulate API verification call delay
        await new Promise((resolve) => setTimeout(resolve, 1500));
        
        authStore.login(data.email, data.email.split('@')[0], 'mock-jwt-token-xyz');
        result = true;
      } catch (e: any) {
        setErrorMessage(e.message || 'Login failed');
        result = false;
      } finally {
        setIsLoading(false);
      }
    })();

    return result;
  };

  return {
    control,
    errors,
    isLoading,
    errorMessage,
    submitLogin,
    clearError: () => setErrorMessage(null),
  };
};

export default useLoginViewModel;
