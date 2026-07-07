import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import { FiPlay, FiCheckCircle, FiAward } from 'react-icons/fi';
import { Card, SectionHeading, TextField, SelectField, ActionButton, TextAreaField, Badge, Alert, AnimatedCard, ProgressBar } from '../components/ui';
import { aiService } from '../services/aiService';

interface FormValues {
  role: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  numberOfQuestions: number;
}

export const InterviewPage = () => {
  const [questions, setQuestions] = useState<Array<{ question: string; idealAnswer?: string }>>([]);
  const [evaluation, setEvaluation] = useState<{
    score?: number;
    feedback?: string;
    technicalAccuracy?: string;
    communication?: string;
    improvementSuggestions?: string[];
  } | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);

  const { register, handleSubmit } = useForm<FormValues>({
    defaultValues: { role: 'Frontend Developer', difficulty: 'Medium', numberOfQuestions: 5 }
  });

  const generateMutation = useMutation({
    mutationFn: aiService.interview,
    onSuccess: (data) => {
      const qs = data.generatedQuestions || [];
      setQuestions(qs);
      setAnswers(new Array(qs.length).fill(''));
      setEvaluation(null);
      toast.success(`${qs.length} questions generated`);
    },
    onError: () => toast.error('Failed to generate questions')
  });

  const evaluateMutation = useMutation({
    mutationFn: aiService.interview,
    onSuccess: (data) => {
      toast.success('Interview evaluated');
      setEvaluation(data.aiFeedback || { score: data.score });
    },
    onError: () => toast.error('Evaluation failed')
  });

  return (
    <div className="space-y-8">
      <SectionHeading
        title="Interview Practice"
        subtitle="Generate role-specific questions, answer them, and get detailed AI feedback."
      />

      {/* Config */}
      <AnimatedCard delay={0}>
        <Card>
          <h3 className="text-base font-semibold text-white mb-4">Session setup</h3>
          <form onSubmit={handleSubmit((v) => generateMutation.mutate({ mode: 'generate', ...v }))}
            className="grid gap-4 sm:grid-cols-3">
            <TextField label="Role" placeholder="Frontend Developer" {...register('role', { required: true })} />
            <SelectField label="Difficulty" {...register('difficulty')}>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </SelectField>
            <TextField label="Questions" type="number" min={1} max={20} {...register('numberOfQuestions', { valueAsNumber: true })} />
            <div className="sm:col-span-3">
              <ActionButton type="submit" disabled={generateMutation.isPending}>
                <FiPlay size={13} />
                {generateMutation.isPending ? 'Generating…' : 'Generate Questions'}
              </ActionButton>
            </div>
          </form>
        </Card>
      </AnimatedCard>

      {/* Questions + Answers */}
      {questions.length ? (
        <AnimatedCard delay={0.05}>
          <div className="grid gap-6 xl:grid-cols-2">
            {/* Questions list */}
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-white">Questions</h3>
                <Badge variant="info">{questions.length} items</Badge>
              </div>
              <div className="space-y-3">
                {questions.map((q, i) => (
                  <div key={i} className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                    <p className="text-sm font-semibold text-white">Q{i + 1}. {q.question}</p>
                    {q.idealAnswer ? (
                      <details className="mt-2">
                        <summary className="cursor-pointer text-xs text-slate-500 hover:text-slate-400">
                          View ideal answer
                        </summary>
                        <p className="mt-2 text-xs text-slate-400 leading-relaxed">{q.idealAnswer}</p>
                      </details>
                    ) : null}
                  </div>
                ))}
              </div>
            </Card>

            {/* Answers */}
            <Card>
              <h3 className="text-base font-semibold text-white mb-4">Your answers</h3>
              <div className="space-y-4">
                {questions.map((q, i) => (
                  <TextAreaField
                    key={i}
                    label={`Answer ${i + 1}`}
                    placeholder="Type your answer here…"
                    value={answers[i] || ''}
                    onChange={(e) =>
                      setAnswers((prev) => prev.map((a, idx) => idx === i ? e.target.value : a))
                    }
                  />
                ))}
                <ActionButton
                  onClick={handleSubmit((v) =>
                    evaluateMutation.mutate({
                      mode: 'evaluate',
                      ...v,
                      answers: questions.map((q, i) => ({ question: q.question, userAnswer: answers[i] || '' }))
                    })
                  )}
                  disabled={evaluateMutation.isPending}
                >
                  <FiCheckCircle size={13} />
                  {evaluateMutation.isPending ? 'Evaluating…' : 'Submit for AI Feedback'}
                </ActionButton>
              </div>
            </Card>
          </div>
        </AnimatedCard>
      ) : null}

      {/* Evaluation result */}
      {evaluation ? (
        <AnimatedCard delay={0}>
          <Card>
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10">
                <FiAward className="text-emerald-400" size={16} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Evaluation Result</h3>
                <p className="text-xs text-slate-500">AI assessment of your responses</p>
              </div>
              {evaluation.score != null ? (
                <div className="ml-auto text-right">
                  <p className="text-3xl font-black text-white">{evaluation.score}<span className="text-slate-500 text-base">/100</span></p>
                </div>
              ) : null}
            </div>

            {evaluation.score != null ? (
              <div className="mb-5">
                <ProgressBar value={evaluation.score} label="Overall Score" />
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              {evaluation.feedback ? (
                <div className="sm:col-span-2">
                  <Alert variant="info">{evaluation.feedback}</Alert>
                </div>
              ) : null}
              {evaluation.technicalAccuracy ? (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">Technical Accuracy</p>
                  <p className="text-sm text-slate-300">{evaluation.technicalAccuracy}</p>
                </div>
              ) : null}
              {evaluation.communication ? (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">Communication</p>
                  <p className="text-sm text-slate-300">{evaluation.communication}</p>
                </div>
              ) : null}
              {evaluation.improvementSuggestions?.length ? (
                <div className="sm:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">Improvement Suggestions</p>
                  <ul className="space-y-1.5">
                    {evaluation.improvementSuggestions.map((s) => (
                      <li key={s} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </Card>
        </AnimatedCard>
      ) : null}
    </div>
  );
};
