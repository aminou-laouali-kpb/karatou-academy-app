import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './Button';
import { QuizQuestion } from '../data/lessonContent';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import { FinalAssessmentResult, submitFinalAssessmentRecord } from '../services/learningRepository';

interface FinalAssessmentQuizProps {
  moduleSlug: string;
  courseId: string;
  quiz: QuizQuestion[];
  done: boolean;
  /** Called once the server has graded the assessment as passed (and recorded it). */
  onPassed: () => void;
}

/**
 * Final assessments ship without their answer key: the learner answers every
 * question, then the server grades the whole quiz at once. A failed attempt
 * only learns its score; a passed one gets the detail and the explanations.
 */
export function FinalAssessmentQuiz({ moduleSlug, courseId, quiz, done, onPassed }: FinalAssessmentQuizProps) {
  const { authMode } = useAuth();
  const { lang, t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<FinalAssessmentResult | null>(null);
  const [failure, setFailure] = useState<'offline' | 'error' | null>(null);

  const total = quiz.length;
  const index = Math.min(current, total - 1);
  const question = quiz[index];
  const answeredCount = quiz.filter((_, i) => answers[i]).length;
  const passed = result?.status === 'passed';
  const locked = sending || passed;
  const scorePercent = result && result.total > 0 ? Math.round((result.correct / result.total) * 100) : 0;

  const submit = async () => {
    setSending(true);
    setFailure(null);
    const submitted = quiz.map((_, i) => answers[i] ?? '');
    try {
      if (authMode !== 'supabase') {
        // Demo mode has no server to grade against: any complete attempt passes.
        setResult({ status: 'passed', correct: total, total, results: null, explanations: null });
        onPassed();
        return;
      }
      const graded = await submitFinalAssessmentRecord({ moduleSlug, courseId, lang, answers: submitted });
      setResult(graded);
      if (graded.status === 'passed') onPassed();
    } catch {
      setFailure(typeof navigator !== 'undefined' && navigator.onLine === false ? 'offline' : 'error');
    } finally {
      setSending(false);
    }
  };

  const retry = () => {
    setResult(null);
    setFailure(null);
    setCurrent(0);
  };

  let banner: { tone: 'info' | 'success' | 'warning'; text: string } = {
    tone: 'info',
    text: done ? t('finalAssessmentDone') : t('finalAssessmentIntro'),
  };
  if (passed) {
    banner = {
      tone: 'success',
      text:
        authMode === 'supabase'
          ? `${t('quizPassed')} — ${t('quizScore')} : ${scorePercent} %`
          : `${t('quizPassed')} — ${t('finalAssessmentDemo')}`,
    };
  } else if (result?.status === 'failed') {
    banner = { tone: 'warning', text: `${t('quizScore')} : ${scorePercent} %. ${t('finalAssessmentFailed')}` };
  } else if (result?.status === 'rate_limited') {
    banner = { tone: 'warning', text: t('finalAssessmentRateLimited') };
  } else if (result?.status === 'mismatch') {
    banner = { tone: 'warning', text: t('quizOutdatedBody') };
  } else if (failure) {
    banner = { tone: 'warning', text: failure === 'offline' ? t('finalAssessmentOffline') : t('finalAssessmentError') };
  }
  const bannerClass = {
    info: 'border-blue-100 bg-blue-50 text-blue-800',
    success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    warning: 'border-amber-200 bg-amber-50 text-amber-800',
  }[banner.tone];

  const questionResult = passed ? result?.results?.[index] : undefined;
  const explanation = passed ? result?.explanations?.[index] : undefined;

  return (
    <div>
      <p role="status" className={`mb-5 rounded-xl border px-4 py-3 text-body ${bannerClass}`}>
        {banner.text}
        {(result?.status === 'failed' || result?.status === 'rate_limited') && (
          <button type="button" onClick={retry} className="ml-2 font-semibold underline">
            {t('quizRetry')}
          </button>
        )}
        {result?.status === 'mismatch' && (
          <button type="button" onClick={() => window.location.reload()} className="ml-2 font-semibold underline">
            {t('reloadPage')}
          </button>
        )}
      </p>

      <div className="flex flex-wrap items-center gap-2 mb-6">
        {quiz.map((_, i) => {
          const outcome = passed ? result?.results?.[i] : undefined;
          return (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`${t('questionLabel')} ${i + 1}`}
              aria-current={i === index ? 'step' : undefined}
              className={`w-8 h-8 rounded-full text-meta font-bold flex items-center justify-center transition-all ${
                i === index
                  ? 'bg-blue-500 text-white'
                  : outcome === true
                    ? 'bg-emerald-100 text-emerald-700'
                    : outcome === false
                      ? 'bg-red-100 text-red-700'
                      : answers[i]
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-500'
              }`}
            >
              {i + 1}
            </button>
          );
        })}
        <span className="text-meta text-gray-500 ml-2">
          {answeredCount}/{total} {t('answered')}
        </span>
      </div>

      <p id="final-quiz-question" className="text-title text-gray-900 mb-5">{question.question}</p>
      <div className="space-y-3 mb-6" role="radiogroup" aria-labelledby="final-quiz-question">
        {question.options.map((option) => {
          const isSelected = answers[index] === option.key;
          return (
            <label
              key={option.key}
              className={`flex items-center gap-3 p-4 border rounded-xl transition-all ${
                locked ? 'cursor-default' : 'cursor-pointer'
              } ${
                isSelected && questionResult === true
                  ? 'border-emerald-400 bg-emerald-50'
                  : isSelected && questionResult === false
                    ? 'border-red-400 bg-red-50'
                    : isSelected
                      ? 'border-blue-400 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <input
                type="radio"
                name={`final-quiz-${index}`}
                value={option.key}
                checked={isSelected}
                disabled={locked}
                onChange={() => {
                  setAnswers({ ...answers, [index]: option.key });
                  if (result && !passed) setResult(null);
                }}
                className="w-4 h-4 text-blue-500"
              />
              <span className="text-body text-gray-700">
                <strong>{option.key})</strong> {option.text}
              </span>
            </label>
          );
        })}
      </div>

      {questionResult !== undefined && (
        <div className="space-y-3 mb-6">
          <p className={`text-body font-medium ${questionResult ? 'text-emerald-600' : 'text-red-600'}`}>
            {questionResult ? t('goodAnswer') : t('finalAssessmentWrong')}
          </p>
          {explanation && (
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
              <p className="text-body text-gray-700 leading-relaxed">
                <strong>{t('explanation')} :</strong> {explanation}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <Button variant="ghost" size="sm" disabled={index === 0} onClick={() => setCurrent(index - 1)}>
          <ChevronLeft size={14} /> {t('previous')}
        </Button>
        {index < total - 1 && (
          <Button variant="outline" size="sm" onClick={() => setCurrent(index + 1)}>
            {t('nextQuestion')} <ChevronRight size={14} />
          </Button>
        )}
        {!passed && (
          <Button
            variant="primary"
            size="md"
            onClick={submit}
            disabled={sending || answeredCount < total || result?.status === 'rate_limited'}
          >
            {sending ? t('finalAssessmentSending') : t('finalAssessmentSubmit')}
          </Button>
        )}
      </div>
    </div>
  );
}
