import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FiLogIn } from 'react-icons/fi';
import { AuthPageShell } from './AuthPageShell';
import { TextField, ActionButton } from '../components/ui';
import { authService } from '../services/authService';
import { useAuth } from '../context/AuthContext';

interface FormValues {
  email: string;
  password: string;
}

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>();

  const onSubmit = async (values: FormValues) => {
    try {
      const auth = await authService.login(values);
      login(auth);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (error) {
      toast.error((error as Error).message || 'Login failed');
    }
  };

  return (
    <AuthPageShell
      title="Welcome back"
      subtitle="Sign in to continue your career journey"
      footerLink="/register"
      footerText="Don't have an account?"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <TextField
            label="Email address"
            type="email"
            placeholder="you@example.com"
            {...register('email', { required: 'Email is required' })}
          />
          {errors.email ? <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p> : null}
        </div>

        <div>
          <TextField
            label="Password"
            type="password"
            placeholder="••••••••"
            {...register('password', { required: 'Password is required' })}
          />
          {errors.password ? <p className="mt-1.5 text-xs text-red-400">{errors.password.message}</p> : null}
        </div>

        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-xs text-slate-500 transition hover:text-emerald-400">
            Forgot password?
          </Link>
        </div>

        <ActionButton type="submit" disabled={isSubmitting}>
          <FiLogIn size={14} />
          {isSubmitting ? 'Signing in…' : 'Sign in'}
        </ActionButton>
      </form>
    </AuthPageShell>
  );
};
