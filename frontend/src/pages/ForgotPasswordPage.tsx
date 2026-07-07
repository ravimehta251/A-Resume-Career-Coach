import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { AuthPageShell } from './AuthPageShell';
import { ActionButton, TextField } from '../components/ui';
import { authService } from '../services/authService';

interface FormValues {
  email: string;
}

export const ForgotPasswordPage = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>();

  const onSubmit = async (values: FormValues) => {
    try {
      const result = await authService.forgotPassword(values);
      toast.success('Reset link generated');
      if (result?.resetUrl) {
        toast(result.resetUrl);
      }
    } catch (error) {
      toast.error((error as Error).message || 'Request failed');
    }
  };

  return (
    <AuthPageShell title="Forgot password" subtitle="We will send a reset link" footerLink="/login" footerText="Back to login?">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <TextField label="Email" type="email" placeholder="you@example.com" {...register('email', { required: 'Email is required' })} />
        {errors.email ? <p className="text-sm text-red-300">{errors.email.message}</p> : null}
        <ActionButton type="submit">{isSubmitting ? 'Sending...' : 'Send reset link'}</ActionButton>
      </form>
    </AuthPageShell>
  );
};
