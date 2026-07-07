import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import { FiMap, FiCheckSquare } from 'react-icons/fi';
import { Card, SectionHeading, TextField, SelectField, ActionButton, Badge, AnimatedCard } from '../components/ui';
import { aiService } from '../services/aiService';

interface FormValues {
  targetRole: string;
  missingSkills: string;
  weeks: '4' | '8' | '12';
}

export const RoadmapPage = () => {
  const [roadmap, setRoadmap] = useState<any>(null);
  const { register, handleSubmit } = useForm<FormValues>({
    defaultValues: { targetRole: 'Full Stack Developer', missingSkills: 'DSA, TypeScript, Docker', weeks: '4' }
  });

  const generateMutation = useMutation({
    mutationFn: aiService.roadmap,
    onSuccess: (data) => {
      setRoadmap(data);
      toast.success('Roadmap generated');
    },
    onError: () => toast.error('Failed to generate roadmap')
  });

  return (
    <div className="space-y-8">
      <SectionHeading title="Learning Roadmap" subtitle="Generate a personalized week-by-week learning plan." />

      <AnimatedCard delay={0}>
        <Card>
          <h3 className="text-base font-semibold text-white mb-4">Roadmap setup</h3>
          <form
            onSubmit={handleSubmit((v) =>
              generateMutation.mutate({
                targetRole: v.targetRole,
                missingSkills: v.missingSkills.split(',').map((s) => s.trim()).filter(Boolean),
                weeks: v.weeks
              })
            )}
            className="grid gap-4 sm:grid-cols-3"
          >
            <TextField label="Target role" {...register('targetRole', { required: true })} />
            <TextField label="Missing skills (comma-separated)" {...register('missingSkills', { required: true })} />
            <SelectField label="Plan length" {...register('weeks')}>
              <option value="4">4 weeks</option>
              <option value="8">8 weeks</option>
              <option value="12">12 weeks</option>
            </SelectField>
            <div className="sm:col-span-3">
              <ActionButton type="submit" disabled={generateMutation.isPending}>
                <FiMap size={13} />
                {generateMutation.isPending ? 'Generating…' : 'Generate Roadmap'}
              </ActionButton>
            </div>
          </form>
        </Card>
      </AnimatedCard>

      {roadmap ? (
        <div className="space-y-5">
          <AnimatedCard delay={0.05}>
            <Card>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-white">Missing Skills</h3>
                <Badge variant="info">{roadmap.weeklyPlan?.length || 0} weeks</Badge>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {(roadmap.missingSkills || []).map((s: string) => (
                  <Badge key={s} variant="warning">{s}</Badge>
                ))}
              </div>
            </Card>
          </AnimatedCard>

          <div className="grid gap-4 xl:grid-cols-2">
            {(roadmap.weeklyPlan || []).map((week: any, i: number) => (
              <AnimatedCard key={week.week || i} delay={0.1 + i * 0.02}>
                <Card>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-sm font-bold text-emerald-400">
                        W{week.week}
                      </div>
                      <h4 className="text-sm font-semibold text-white">Week {week.week}</h4>
                    </div>
                    <Badge>{week.focus}</Badge>
                  </div>
                  <div className="space-y-3 text-sm">
                    {week.topics?.length ? (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">Topics</p>
                        <p className="text-slate-400">{week.topics.join(', ')}</p>
                      </div>
                    ) : null}
                    {week.projects?.length ? (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">Projects</p>
                        <p className="text-slate-400">{week.projects.join(', ')}</p>
                      </div>
                    ) : null}
                    {week.dailyGoals?.length ? (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">Daily Goals</p>
                        <ul className="space-y-1">
                          {week.dailyGoals.slice(0, 3).map((g: string) => (
                            <li key={g} className="flex items-start gap-2 text-xs text-slate-400">
                              <FiCheckSquare className="mt-0.5 shrink-0 text-emerald-400" size={12} />
                              {g}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </Card>
              </AnimatedCard>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
};
