import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { AuthPageShell } from './AuthPageShell';
import { ActionButton, TextField } from '../components/ui';
import { authService } from '../services/authService';

interface FormValues {
  password: string;
}

export const ResetPasswordPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>();

  const onSubmit = async (values: FormValues) => {
    if (!token) {
      toast.error('Reset token is missing');
      return;
    }

    try {
      await authService.resetPassword(token, values);
      toast.success('Password updated');
      navigate('/login');
    } catch (error) {
      toast.error((error as Error).message || 'Reset failed');
    }
  };

  return (
    <AuthPageShell title="Reset password" subtitle="Set a new secure password" footerLink="/login" footerText="Back to login?">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <TextField label="New password" type="password" placeholder="••••••••" {...register('password', { required: 'Password is required' })} />
        {errors.password ? <p className="text-sm text-red-300">{errors.password.message}</p> : null}
        <ActionButton type="submit">{isSubmitting ? 'Updating...' : 'Reset password'}</ActionButton>
      </form>
    </AuthPageShell>
  );
};
