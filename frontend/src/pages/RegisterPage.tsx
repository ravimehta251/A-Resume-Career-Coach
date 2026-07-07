import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FiUserPlus } from 'react-icons/fi';
import { AuthPageShell } from './AuthPageShell';
import { TextField, SelectField, ActionButton } from '../components/ui';
import { authService } from '../services/authService';
import { useAuth } from '../context/AuthContext';

interface FormValues {
  name: string;
  email: string;
  password: string;
  role: 'Student' | 'Admin';
}

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    defaultValues: { role: 'Student' }
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const auth = await authService.register(values);
      login(auth);
      toast.success('Account created!');
      navigate('/dashboard');
    } catch (error) {
      toast.error((error as Error).message || 'Registration failed');
    }
  };

  return (
    <AuthPageShell
      title="Create account"
      subtitle="Get your personalized AI career coach"
      footerLink="/login"
      footerText="Already have an account?"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <TextField label="Full name" placeholder="Your name" {...register('name', { required: 'Name is required' })} />
          {errors.name ? <p className="mt-1.5 text-xs text-red-400">{errors.name.message}</p> : null}
        </div>

        <div>
          <TextField label="Email address" type="email" placeholder="you@example.com" {...register('email', { required: 'Email is required' })} />
          {errors.email ? <p className="mt-1.5 text-xs text-red-400">{errors.email.message}</p> : null}
        </div>

        <div>
          <TextField label="Password" type="password" placeholder="At least 8 characters" {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Minimum 8 characters' } })} />
          {errors.password ? <p className="mt-1.5 text-xs text-red-400">{errors.password.message}</p> : null}
        </div>

        <SelectField label="I am a…" {...register('role')}>
          <option value="Student">Student / Job seeker</option>
          <option value="Admin">Admin</option>
        </SelectField>

        <ActionButton type="submit" disabled={isSubmitting}>
          <FiUserPlus size={14} />
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </ActionButton>
      </form>
    </AuthPageShell>
  );
};
