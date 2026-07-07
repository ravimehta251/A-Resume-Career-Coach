import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import { FiUpload, FiTrash2, FiExternalLink, FiRefreshCw, FiFileText } from 'react-icons/fi';
import { Card, SectionHeading, TextField, ActionButton, EmptyState, Badge, ProgressBar, AnimatedCard } from '../components/ui';
import { resumeService } from '../services/resumeService';
import { api } from '../services/api';
import { formatDate } from '../utils/format';

export const ResumePage = () => {
  const queryClient = useQueryClient();
  const [file, setFile] = useState<File | null>(null);
  const [targetRole, setTargetRole] = useState('Frontend Developer');
  const [selectedResumeId, setSelectedResumeId] = useState<string>('');

  const resumesQuery = useQuery({ queryKey: ['resumes'], queryFn: resumeService.list });

  const uploadMutation = useMutation({
    mutationFn: async () => {
      if (!file) throw new Error('Please select a PDF file');
      const formData = new FormData();
      formData.append('resume', file);
      formData.append('targetRole', targetRole);
      return resumeService.upload(formData);
    },
    onSuccess: async () => {
      toast.success('Resume uploaded and analyzed');
      setFile(null);
      await queryClient.invalidateQueries({ queryKey: ['resumes'] });
    },
    onError: (error) => toast.error((error as Error).message)
  });

  const deleteMutation = useMutation({
    mutationFn: resumeService.delete,
    onSuccess: async () => {
      toast.success('Resume deleted');
      await queryClient.invalidateQueries({ queryKey: ['resumes'] });
    }
  });

  const analyzeMutation = useMutation({
    mutationFn: async () => api.post('/api/ai/analyze', { resumeId: selectedResumeId }).then((r) => r.data.data),
    onSuccess: () => {
      toast.success('Resume re-analyzed');
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
    }
  });

  const resumes = resumesQuery.data || [];
  const latest = resumes[0];

  return (
    <div className="space-y-8">
      <SectionHeading title="Resume" subtitle="Upload your PDF, get AI-powered ATS analysis, and track every version." />

      <div className="grid gap-6 xl:grid-cols-2">
        {/* Upload */}
        <AnimatedCard delay={0}>
          <Card>
            <div className="flex items-center gap-2 mb-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
                <FiUpload className="text-emerald-400" size={14} />
              </div>
              <h3 className="text-base font-semibold text-white">Upload resume</h3>
            </div>
            <div className="space-y-4">
              <TextField
                label="Target role"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Backend Engineer"
              />
              <div>
                <span className="label">Resume PDF</span>
                <label className="mt-1 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-700 bg-slate-800/40 px-4 py-8 transition hover:border-emerald-500/50 hover:bg-slate-800/60">
                  <FiFileText className="mb-2 text-slate-500" size={24} />
                  <p className="text-sm text-slate-400">
                    {file ? file.name : 'Click to select PDF'}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">PDF files only</p>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
              </div>
              <ActionButton
                type="button"
                onClick={() => uploadMutation.mutate()}
                disabled={uploadMutation.isPending || !file}
              >
                <FiUpload size={14} />
                {uploadMutation.isPending ? 'Analyzing...' : 'Upload & Analyze'}
              </ActionButton>
            </div>
          </Card>
        </AnimatedCard>

        {/* Latest analysis */}
        <AnimatedCard delay={0.05}>
          <Card>
            <div className="flex items-center gap-2 mb-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10">
                <FiFileText className="text-cyan-400" size={14} />
              </div>
              <h3 className="text-base font-semibold text-white">Latest analysis</h3>
            </div>
            {latest ? (
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">{latest.fileName}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{formatDate(latest.uploadDate)}</p>
                  </div>
                  <Badge variant={latest.atsScore >= 75 ? 'success' : latest.atsScore >= 50 ? 'warning' : 'danger'}>
                    {latest.atsScore} ATS
                  </Badge>
                </div>

                <ProgressBar value={latest.atsScore} label="ATS Score" />

                {latest.strengths?.length ? (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">Strengths</p>
                    <div className="flex flex-wrap gap-1.5">
                      {latest.strengths.slice(0, 4).map((s: string) => (
                        <Badge key={s} variant="success">{s}</Badge>
                      ))}
                    </div>
                  </div>
                ) : null}

                {latest.weaknesses?.length ? (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">Weaknesses</p>
                    <div className="flex flex-wrap gap-1.5">
                      {latest.weaknesses.slice(0, 3).map((w: string) => (
                        <Badge key={w} variant="warning">{w}</Badge>
                      ))}
                    </div>
                  </div>
                ) : null}

                {latest.suggestedSkills?.length ? (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">Suggested Skills</p>
                    <div className="flex flex-wrap gap-1.5">
                      {latest.suggestedSkills.slice(0, 4).map((s: string) => (
                        <Badge key={s} variant="info">{s}</Badge>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <p className="text-sm text-slate-500">Upload a resume to see your AI analysis here.</p>
            )}
          </Card>
        </AnimatedCard>
      </div>

      {/* History */}
      <AnimatedCard delay={0.1}>
        <Card>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
              <h3 className="text-base font-semibold text-white">Resume history</h3>
              <p className="text-xs text-slate-500 mt-0.5">All uploaded versions with ATS scores</p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={selectedResumeId}
                onChange={(e) => setSelectedResumeId(e.target.value)}
                className="input text-sm max-w-xs"
              >
                <option value="">Select for re-analysis</option>
                {resumes.map((r: { _id: string; fileName: string }) => (
                  <option key={r._id} value={r._id}>{r.fileName}</option>
                ))}
              </select>
              <ActionButton
                secondary
                onClick={() => analyzeMutation.mutate()}
                disabled={!selectedResumeId || analyzeMutation.isPending}
              >
                <FiRefreshCw size={13} className={analyzeMutation.isPending ? 'animate-spin' : ''} />
                Re-analyze
              </ActionButton>
            </div>
          </div>

          {resumes.length ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {resumes.map((r: { _id: string; fileName: string; resumeURL: string; atsScore: number; createdAt: string }) => (
                <div key={r._id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">{r.fileName}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{formatDate(r.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant={r.atsScore >= 75 ? 'success' : r.atsScore >= 50 ? 'warning' : 'danger'}>
                      {r.atsScore}
                    </Badge>
                    <a
                      href={r.resumeURL}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-400 transition hover:text-white"
                      title="View"
                    >
                      <FiExternalLink size={13} />
                    </a>
                    <button
                      type="button"
                      onClick={() => deleteMutation.mutate(r._id)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-500/20 bg-red-500/5 text-red-400 transition hover:bg-red-500/15"
                      title="Delete"
                    >
                      <FiTrash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No resumes uploaded yet"
              description="Upload your first PDF to start tracking ATS scores and AI feedback."
              icon={<FiFileText />}
            />
          )}
        </Card>
      </AnimatedCard>
    </div>
  );
};
