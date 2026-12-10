import { Certificate } from '../types';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';

const TABLES = {
  learnerProgress: 'karatou_learner_progress',
  certificates: 'karatou_certificates',
};

interface LearnerProgressRow {
  user_id: string;
  module_slug: string;
  course_id: string;
  completed_at: string;
}

interface CertificateRow {
  id: string;
  uid: string;
  user_id: string;
  user_name: string;
  module_slug: string;
  module_name: string;
  issued_at: string;
  expires_at: string;
  status: Certificate['status'];
}

export interface LearnerActivitySnapshot {
  completedCourses: Record<string, string[]>;
  certificates: Certificate[];
}

function requireClient() {
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  return supabase;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(value));
}

function daysLeft(expiresAt: string) {
  return Math.max(0, Math.ceil((new Date(expiresAt).getTime() - Date.now()) / 86_400_000));
}

function normalizeCertificateUid(uid: string) {
  return uid.trim().toUpperCase();
}

function resolveCertificateStatus(row: CertificateRow): Certificate['status'] {
  if (row.status === 'active' && new Date(row.expires_at).getTime() < Date.now()) {
    return 'expired';
  }

  return row.status;
}

function mapCertificate(row: CertificateRow): Certificate {
  return {
    id: row.id,
    uid: row.uid,
    moduleSlug: row.module_slug,
    moduleName: row.module_name,
    userName: row.user_name,
    userId: row.user_id,
    issuedAt: formatDate(row.issued_at),
    expiresAt: formatDate(row.expires_at),
    issuedAtIso: row.issued_at,
    expiresAtIso: row.expires_at,
    status: resolveCertificateStatus(row),
    daysLeft: daysLeft(row.expires_at),
  };
}

export async function loadLearnerActivity(userId: string): Promise<LearnerActivitySnapshot | null> {
  if (!isSupabaseConfigured) {
    return null;
  }

  const client = requireClient();
  const [progressResult, certificatesResult] = await Promise.all([
    client
      .from(TABLES.learnerProgress)
      .select('user_id,module_slug,course_id,completed_at')
      .eq('user_id', userId)
      .order('completed_at', { ascending: true }),
    client
      .from(TABLES.certificates)
      .select('*')
      .eq('user_id', userId)
      .order('issued_at', { ascending: false }),
  ]);

  if (progressResult.error) throw progressResult.error;
  if (certificatesResult.error) throw certificatesResult.error;

  const completedCourses = ((progressResult.data || []) as LearnerProgressRow[]).reduce<Record<string, string[]>>(
    (acc, row) => {
      const list = acc[row.module_slug] || [];
      if (!list.includes(row.course_id)) {
        list.push(row.course_id);
      }
      acc[row.module_slug] = list;
      return acc;
    },
    {}
  );

  return {
    completedCourses,
    certificates: ((certificatesResult.data || []) as CertificateRow[]).map(mapCertificate),
  };
}

export type QuizSubmissionStatus = 'passed' | 'failed' | 'mismatch' | 'rate_limited';

export interface QuizSubmission {
  moduleSlug: string;
  courseId: string;
  lang: string;
  answers: string[];
  completedAt?: string;
}

/**
 * The only way to complete a lesson: the server grades the answers against its
 * own key (karatou_submit_quiz, >= 70 %) and records the completion itself.
 * The browser can no longer write karatou_learner_progress.
 */
export async function submitQuizRecord(submission: QuizSubmission): Promise<{
  status: QuizSubmissionStatus;
  correct: number;
  total: number;
} | null> {
  if (!isSupabaseConfigured) return null;

  const { data, error } = await requireClient().rpc('karatou_submit_quiz', {
    input_module_slug: submission.moduleSlug,
    input_course_id: submission.courseId,
    input_lang: submission.lang,
    input_answers: submission.answers,
    input_completed_at: submission.completedAt ?? null,
  });

  if (error) throw error;
  const row = (Array.isArray(data) ? data[0] : data) as
    | { status: QuizSubmissionStatus; correct: number; total: number }
    | undefined;
  if (!row) throw new Error('empty quiz result');
  return row;
}

export interface FinalAssessmentResult {
  status: QuizSubmissionStatus;
  correct: number;
  total: number;
  /** Per question, only once passed (a failed attempt only learns its score). */
  results: boolean[] | null;
  /** Explanations in the submitted language, only once passed. */
  explanations: string[] | null;
}

/**
 * Final assessments ship without their answer key: the server grades the
 * whole quiz at once (karatou_submit_final_assessment, 10 attempts per day)
 * and records the completion itself when it is passed. Online only.
 */
export async function submitFinalAssessmentRecord(submission: {
  moduleSlug: string;
  courseId: string;
  lang: string;
  answers: string[];
}): Promise<FinalAssessmentResult> {
  const { data, error } = await requireClient().rpc('karatou_submit_final_assessment', {
    input_module_slug: submission.moduleSlug,
    input_course_id: submission.courseId,
    input_lang: submission.lang,
    input_answers: submission.answers,
  });

  if (error) throw error;
  const row = (Array.isArray(data) ? data[0] : data) as FinalAssessmentResult | undefined;
  if (!row) throw new Error('empty assessment result');
  return {
    status: row.status,
    correct: row.correct,
    total: row.total,
    results: row.results ?? null,
    explanations: row.explanations ?? null,
  };
}

/** Platform admins only (checked by the server). */
export async function revokeCertificateRecord(uid: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  const { error } = await requireClient().rpc('karatou_revoke_certificate', { input_uid: uid });
  if (error) throw error;
}

// Server-authoritative issuance: the RPC verifies the caller completed the
// module and generates the UID. Direct client INSERT is no longer permitted.
export async function issueCertificateRecord(moduleSlug: string): Promise<Certificate | null> {
  if (!isSupabaseConfigured) {
    return null;
  }

  const { data, error } = await requireClient().rpc('karatou_issue_certificate', {
    input_module_slug: moduleSlug,
  });

  if (error) throw error;
  const row = (Array.isArray(data) ? data[0] : data) as CertificateRow | undefined;
  return row ? mapCertificate(row) : null;
}

export async function fetchCertificateByUid(uid: string): Promise<Certificate | null> {
  if (!isSupabaseConfigured) {
    return null;
  }

  const normalizedUid = normalizeCertificateUid(uid);
  if (!normalizedUid) {
    return null;
  }

  // Public verification goes through a SECURITY DEFINER RPC: the certificate
  // table is no longer directly readable (confidentiality hardening).
  const { data, error } = await requireClient().rpc('karatou_verify_certificate', {
    input_uid: normalizedUid,
  });

  if (error) throw error;
  const row = (Array.isArray(data) ? data[0] : data) as CertificateRow | undefined;
  return row ? mapCertificate(row) : null;
}
