import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { FiUser, FiSave } from 'react-icons/fi';
import { Card, SectionHeading, TextField, TextAreaField, ActionButton, Skeleton, AnimatedCard, Badge } from '../components/ui';
import { authService } from '../services/authService';
import { asList } from '../utils/format';

interface ProfileForm {
  name: string;
  profilePhoto: string;
  education: string;
  university: string;
  graduationYear: string;
  skills: string;
  github: string;
  linkedin: string;
  portfolio: string;
}

export const ProfilePage = () => {
  const queryClient = useQueryClient();
  const profileQuery = useQuery({ queryKey: ['profile'], queryFn: authService.profile });
  const { register, handleSubmit, reset, watch, formState: { isSubmitting } } = useForm<ProfileForm>();
  const skillsValue = watch('skills', '');

  useEffect(() => {
    if (profileQuery.data) {
      reset({
        ...profileQuery.data,
        skills: Array.isArray(profileQuery.data.skills) ? profileQuery.data.skills.join(', ') : ''
      });
    }
  }, [profileQuery.data, reset]);

  const onSubmit = async (values: ProfileForm) => {
    try {
      await authService.updateProfile({
        ...values,
        skills: asList(values.skills.split(',').map((s) => s.trim()))
      });
      toast.success('Profile updated');
      await queryClient.invalidateQueries({ queryKey: ['profile'] });
    } catch (error) {
      toast.error((error as Error).message || 'Update failed');
    }
  };

  if (profileQuery.isLoading) return <Skeleton />;

  const skillsList = skillsValue ? skillsValue.split(',').map((s) => s.trim()).filter(Boolean) : [];

  return (
    <div className="space-y-8">
      <SectionHeading title="Profile" subtitle="Keep your information up to date so AI analysis stays relevant to you." />

      <div className="grid gap-6 xl:grid-cols-[1fr_0.45fr]">
        <AnimatedCard delay={0}>
          <Card>
            <div className="flex items-center gap-2 mb-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10">
                <FiUser className="text-cyan-400" size={14} />
              </div>
              <h3 className="text-base font-semibold text-white">Personal Information</h3>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
              <TextField label="Full name" placeholder="Your name" {...register('name')} />
              <TextField label="Profile photo URL" placeholder="https://..." {...register('profilePhoto')} />
              <TextField label="Education" placeholder="Bachelor's in Computer Science" {...register('education')} />
              <TextField label="University" placeholder="MIT, IIT Bombay…" {...register('university')} />
              <TextField label="Graduation year" placeholder="2024" {...register('graduationYear')} />
              <TextField label="Skills (comma-separated)" placeholder="React, Node.js, MongoDB" {...register('skills')} />
              <TextField label="GitHub" placeholder="https://github.com/username" {...register('github')} />
              <TextField label="LinkedIn" placeholder="https://linkedin.com/in/username" {...register('linkedin')} />
              <div className="sm:col-span-2">
                <TextAreaField label="Portfolio URL" placeholder="https://yourportfolio.dev" {...register('portfolio')} />
              </div>
              <div className="sm:col-span-2">
                <ActionButton type="submit" disabled={isSubmitting}>
                  <FiSave size={13} />
                  {isSubmitting ? 'Saving…' : 'Save Profile'}
                </ActionButton>
              </div>
            </form>
          </Card>
        </AnimatedCard>

        {/* Skills preview */}
        <AnimatedCard delay={0.05}>
          <Card>
            <h3 className="text-base font-semibold text-white mb-1">Skills Preview</h3>
            <p className="text-xs text-slate-500 mb-4">Updates as you type</p>
            {skillsList.length ? (
              <div className="flex flex-wrap gap-2">
                {skillsList.map((s) => (
                  <Badge key={s} variant="success">{s}</Badge>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-600">Enter skills in the form to preview them here.</p>
            )}

            {profileQuery.data && (
              <div className="mt-6 space-y-3 border-t border-slate-800 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Account</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Name</span>
                    <span className="text-slate-300 font-medium">{profileQuery.data.name || '—'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Email</span>
                    <span className="text-slate-300 truncate max-w-[160px]">{profileQuery.data.email || '—'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Role</span>
                    <Badge>{profileQuery.data.role || 'Student'}</Badge>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </AnimatedCard>
      </div>
    </div>
  );
};
