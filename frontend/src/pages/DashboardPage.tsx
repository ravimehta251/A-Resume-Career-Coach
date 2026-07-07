import { useQuery } from '@tanstack/react-query';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { FiFileText, FiActivity, FiLayers, FiAward } from 'react-icons/fi';
import { StatCard, Card, SectionHeading, Skeleton, Badge, ProgressBar, AnimatedCard } from '../components/ui';
import { authService } from '../services/authService';
import { resumeService } from '../services/resumeService';
import { api } from '../services/api';
import { formatDate, clamp } from '../utils/format';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend);

const chartDefaults = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { labels: { color: '#64748b', font: { size: 12 } } }
  },
  scales: {
    x: {
      ticks: { color: '#475569' },
      grid: { color: 'rgba(71,85,105,0.2)' }
    },
    y: {
      ticks: { color: '#475569' },
      grid: { color: 'rgba(71,85,105,0.2)' },
      min: 0,
      max: 100
    }
  }
};

export const DashboardPage = () => {
  const profileQuery = useQuery({ queryKey: ['profile'], queryFn: authService.profile });
  const resumesQuery = useQuery({ queryKey: ['resumes'], queryFn: resumeService.list });
  const interviewsQuery = useQuery({ queryKey: ['interviews'], queryFn: async () => (await api.get('/api/ai/interviews')).data.data });
  const roadmapsQuery = useQuery({ queryKey: ['roadmaps'], queryFn: async () => (await api.get('/api/ai/roadmaps')).data.data });

  if (profileQuery.isLoading || resumesQuery.isLoading || interviewsQuery.isLoading || roadmapsQuery.isLoading) {
    return <Skeleton />;
  }

  const profile = profileQuery.data;
  const resumes = resumesQuery.data || [];
  const interviews = interviewsQuery.data || [];
  const roadmaps = roadmapsQuery.data || [];
  const latestResume = resumes[0];
  const atsScore = latestResume?.atsScore ?? 0;
  const scoreTrend = resumes.slice().reverse();
  const skillsCount = profile?.skills?.length || 0;

  return (
    <div className="space-y-8 animate-[fadeIn_0.4s_ease-out]">
      <SectionHeading
        title={`Welcome back, ${profile?.name?.split(' ')[0] || 'there'} 👋`}
        subtitle="Here's a snapshot of your career progress."
      />

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AnimatedCard delay={0}>
          <StatCard label="ATS Score" value={atsScore} detail="Latest resume scan" icon={<FiActivity />} accent="emerald" />
        </AnimatedCard>
        <AnimatedCard delay={0.05}>
          <StatCard label="Resume Health" value={latestResume ? 'Good' : 'Missing'} detail={latestResume?.weaknesses?.[0] || 'Upload a resume to start'} icon={<FiFileText />} accent="cyan" />
        </AnimatedCard>
        <AnimatedCard delay={0.1}>
          <StatCard label="Skills Tracked" value={skillsCount} detail="Listed on your profile" icon={<FiLayers />} accent="violet" />
        </AnimatedCard>
        <AnimatedCard delay={0.15}>
          <StatCard label="Mock Interviews" value={interviews.length} detail="Sessions completed" icon={<FiAward />} accent="amber" />
        </AnimatedCard>
      </div>

      {/* ATS progress ring */}
      {latestResume ? (
        <AnimatedCard delay={0.2}>
          <Card>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Latest Resume ATS Score</p>
                <p className="mt-1 text-lg font-semibold text-white">{latestResume.fileName}</p>
                <p className="text-xs text-slate-500 mt-0.5">{formatDate(latestResume.uploadDate)}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={atsScore >= 75 ? 'success' : atsScore >= 50 ? 'warning' : 'danger'}>
                  {atsScore >= 75 ? 'Strong' : atsScore >= 50 ? 'Average' : 'Weak'}
                </Badge>
                <span className="text-3xl font-black text-white">{atsScore}<span className="text-lg text-slate-500">/100</span></span>
              </div>
            </div>
            <div className="mt-4">
              <ProgressBar value={atsScore} label="ATS Match Score" />
            </div>
          </Card>
        </AnimatedCard>
      ) : null}

      {/* Charts */}
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <AnimatedCard delay={0.25}>
          <Card>
            <h3 className="text-base font-semibold text-white">Resume Score Trend</h3>
            <p className="mt-0.5 text-xs text-slate-500">ATS score across all uploads</p>
            <div className="mt-4 h-52">
              {scoreTrend.length ? (
                <Line
                  data={{
                    labels: scoreTrend.map((_, i) => `v${i + 1}`),
                    datasets: [{
                      label: 'ATS Score',
                      data: scoreTrend.map((r) => r.atsScore),
                      borderColor: '#34d399',
                      backgroundColor: 'rgba(52,211,153,0.08)',
                      borderWidth: 2,
                      pointBackgroundColor: '#34d399',
                      pointRadius: 4,
                      tension: 0.3,
                      fill: true
                    }]
                  }}
                  options={chartDefaults}
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-slate-600">No resume data yet</div>
              )}
            </div>
          </Card>
        </AnimatedCard>

        <AnimatedCard delay={0.3}>
          <Card>
            <h3 className="text-base font-semibold text-white">Skill Split</h3>
            <p className="mt-0.5 text-xs text-slate-500">Current vs. gap skills</p>
            <div className="mt-4 h-52 flex items-center justify-center">
              <Doughnut
                data={{
                  labels: ['Current skills', 'Skill gaps'],
                  datasets: [{
                    data: [skillsCount || 1, clamp(roadmaps[0]?.missingSkills?.length || 0, 0, 12)],
                    backgroundColor: ['#34d399', '#818cf8'],
                    borderColor: '#0f172a',
                    borderWidth: 3
                  }]
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  cutout: '70%',
                  plugins: { legend: { position: 'bottom', labels: { color: '#64748b', font: { size: 11 }, padding: 16 } } }
                }}
              />
            </div>
          </Card>
        </AnimatedCard>
      </div>

      {/* Bottom row */}
      <div className="grid gap-6 xl:grid-cols-3">
        <AnimatedCard delay={0.35}>
          <Card>
            <h3 className="text-base font-semibold text-white">Recent Resume</h3>
            {latestResume ? (
              <div className="mt-4 space-y-3 text-sm">
                <p className="text-slate-400">
                  <span className="text-slate-500">File:</span>{' '}
                  <span className="text-white">{latestResume.fileName}</span>
                </p>
                <p className="text-slate-400">
                  <span className="text-slate-500">Score:</span>{' '}
                  <span className="font-semibold text-emerald-400">{latestResume.atsScore}</span>
                </p>
                {latestResume.strengths?.length ? (
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">Strengths</p>
                    <div className="flex flex-wrap gap-1.5">
                      {latestResume.strengths.slice(0, 3).map((s: string) => (
                        <Badge key={s} variant="success">{s}</Badge>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <p className="mt-3 text-sm text-slate-500">Upload a resume to see insights here.</p>
            )}
          </Card>
        </AnimatedCard>

        <AnimatedCard delay={0.4}>
          <Card>
            <h3 className="text-base font-semibold text-white">Interview History</h3>
            <div className="mt-4 space-y-2">
              {interviews.slice(0, 3).map((s: { _id: string; role: string; score: number; createdAt: string }) => (
                <div key={s._id} className="flex items-center justify-between rounded-lg bg-slate-800/60 px-3 py-2.5 text-sm">
                  <div>
                    <p className="font-medium text-white">{s.role}</p>
                    <p className="text-xs text-slate-500">{formatDate(s.createdAt)}</p>
                  </div>
                  <Badge variant={s.score >= 75 ? 'success' : 'warning'}>{s.score ?? '—'}</Badge>
                </div>
              ))}
              {!interviews.length ? <p className="text-sm text-slate-500">No sessions yet.</p> : null}
            </div>
          </Card>
        </AnimatedCard>

        <AnimatedCard delay={0.45}>
          <Card>
            <h3 className="text-base font-semibold text-white">Learning Roadmaps</h3>
            <div className="mt-4 space-y-2">
              {roadmaps.slice(0, 3).map((r: { _id: string; targetRole: string; weeklyPlan: Array<{ week: number; focus: string }> }) => (
                <div key={r._id} className="flex items-center justify-between rounded-lg bg-slate-800/60 px-3 py-2.5 text-sm">
                  <div>
                    <p className="font-medium text-white">{r.targetRole}</p>
                    <p className="text-xs text-slate-500">{r.weeklyPlan?.[0]?.focus || 'No focus set'}</p>
                  </div>
                  <Badge>{r.weeklyPlan?.length ?? 0}w</Badge>
                </div>
              ))}
              {!roadmaps.length ? <p className="text-sm text-slate-500">No roadmaps yet.</p> : null}
            </div>
          </Card>
        </AnimatedCard>
      </div>
    </div>
  );
};
