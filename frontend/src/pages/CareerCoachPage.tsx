import { useMemo, useRef, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { useMutation } from '@tanstack/react-query';
import { FiSend, FiZap } from 'react-icons/fi';
import { Card, SectionHeading, TextAreaField, TextField, ActionButton, AnimatedCard } from '../components/ui';
import { aiService } from '../services/aiService';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface CoverForm {
  resumeSummary: string;
  jobDescription: string;
  companyName: string;
}

export const CareerCoachPage = () => {
  const bottomRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: "Hi! I'm your AI career coach. Ask me anything about resumes, interviews, skill gaps, or career direction." }
  ]);
  const [prompt, setPrompt] = useState('');
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<CoverForm>();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const chatMutation = useMutation({
    mutationFn: aiService.chat,
    onError: () => toast.error('Failed to get a response. Try again.')
  });

  const coverLetterMutation = useMutation({
    mutationFn: aiService.coverLetter,
    onSuccess: (data) => {
      toast.success('Cover letter generated');
      setMessages((m) => [...m, { role: 'assistant', content: `**Subject:** ${data.subject}\n\n${data.coverLetter}` }]);
      reset();
    },
    onError: () => toast.error('Cover letter generation failed')
  });

  const suggestions = useMemo(() => [
    'How do I improve my resume?',
    'What projects should I build?',
    '12-week backend roadmap',
    'How to prepare for Amazon?'
  ], []);

  const sendPrompt = async (content: string) => {
    if (!content.trim()) return;
    const userMsg: ChatMessage = { role: 'user', content };
    setMessages((m) => [...m, userMsg]);
    setPrompt('');

    try {
      const history = [...messages, userMsg].map((m) => ({ role: m.role, content: m.content }));
      const res = await chatMutation.mutateAsync(history);
      setMessages((m) => [...m, { role: 'assistant', content: res.reply }]);
    } catch {
      // error handled in mutation
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendPrompt(prompt);
    }
  };

  return (
    <div className="space-y-8">
      <SectionHeading title="Career Coach" subtitle="Chat with your AI career coach or generate a tailored cover letter." />

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        {/* Chat */}
        <AnimatedCard delay={0}>
          <Card className="flex min-h-[600px] flex-col p-0 overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10">
                <FiZap className="text-emerald-400" size={14} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Career Coach</p>
                <p className="text-xs text-slate-500">Powered by Mistral AI</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-slate-500">Online</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="mr-2 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-bold">
                      AI
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'rounded-tr-sm bg-emerald-500/15 text-emerald-100'
                        : 'rounded-tl-sm bg-slate-800/80 text-slate-200'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {chatMutation.isPending && (
                <div className="flex justify-start">
                  <div className="mr-2 flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-bold">
                    AI
                  </div>
                  <div className="rounded-2xl rounded-tl-sm bg-slate-800/80 px-4 py-3">
                    <div className="flex gap-1">
                      <span className="h-2 w-2 rounded-full bg-slate-500 animate-bounce [animation-delay:-0.3s]" />
                      <span className="h-2 w-2 rounded-full bg-slate-500 animate-bounce [animation-delay:-0.15s]" />
                      <span className="h-2 w-2 rounded-full bg-slate-500 animate-bounce" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Suggestions */}
            <div className="border-t border-slate-800 px-4 pt-3 pb-2 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendPrompt(s)}
                  className="rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs text-slate-400 transition hover:border-emerald-500/40 hover:text-emerald-300"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="border-t border-slate-800 px-4 py-3 flex gap-2">
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask a career question…"
                className="input flex-1 text-sm"
              />
              <button
                type="button"
                onClick={() => sendPrompt(prompt)}
                disabled={!prompt.trim() || chatMutation.isPending}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white transition hover:bg-emerald-400 disabled:opacity-40"
              >
                <FiSend size={14} />
              </button>
            </div>
          </Card>
        </AnimatedCard>

        {/* Cover letter + Tips */}
        <div className="space-y-5">
          <AnimatedCard delay={0.05}>
            <Card>
              <h3 className="text-base font-semibold text-white mb-4">Cover Letter Generator</h3>
              <form onSubmit={handleSubmit((v) => coverLetterMutation.mutate(v))} className="space-y-4">
                <TextField label="Company name" {...register('companyName', { required: true })} placeholder="Google, Stripe…" />
                <TextAreaField label="Resume summary" {...register('resumeSummary', { required: true })} placeholder="Brief overview of your experience…" />
                <TextAreaField label="Job description" {...register('jobDescription', { required: true })} placeholder="Paste the job description…" />
                <ActionButton type="submit" disabled={isSubmitting || coverLetterMutation.isPending}>
                  {coverLetterMutation.isPending ? 'Generating…' : 'Generate Cover Letter'}
                </ActionButton>
              </form>
            </Card>
          </AnimatedCard>

          <AnimatedCard delay={0.1}>
            <Card>
              <h3 className="text-base font-semibold text-white mb-3">Quick Tips</h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                {[
                  'Ask for a skill gap analysis for your target role',
                  'Request a 30-60-90 day job plan',
                  'Ask to review a specific resume bullet point',
                  'Get salary negotiation scripts'
                ].map((tip) => (
                  <li key={tip} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    {tip}
                  </li>
                ))}
              </ul>
            </Card>
          </AnimatedCard>
        </div>
      </div>
    </div>
  );
};
