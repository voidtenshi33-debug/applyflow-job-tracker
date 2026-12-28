import { useState, useEffect, type FormEvent } from 'react';
import {
  APPLICATION_STATUSES,
  JOB_TYPES,
  WORK_MODES,
  type Application,
  type ApplicationFormValues,
  type ApplicationStatus,
} from '../types/application';
import { getTodayInputValue } from '../utils/date';
import { validateApplicationForm, type ValidationErrors } from '../utils/validation';
import { cn } from '../utils/cn';

interface ApplicationFormProps {
  initialData?: Application | null;
  defaultStatus?: ApplicationStatus;
  onSubmit: (values: ApplicationFormValues) => void;
  onCancel: () => void;
}

const inputBaseClass =
  'w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:bg-[#0F1218] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400';

const inputNormalBorder = 'border-slate-200 dark:border-[#2A303E]';
const inputErrorBorder = 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20 dark:border-rose-500/70';

function toFormValues(
  data?: Application | null,
  defaultStatus?: ApplicationStatus
): ApplicationFormValues {
  if (data) {
    return {
      company: data.company,
      role: data.role,
      appliedDate: data.appliedDate,
      jobType: data.jobType,
      workMode: data.workMode,
      status: data.status,
      notes: data.notes,
      jobUrl: data.jobUrl,
      interviewDate: data.interviewDate,
      interviewNotes: data.interviewNotes ?? '',
    };
  }
  return {
    company: '',
    role: '',
    appliedDate: getTodayInputValue(),
    jobType: 'Internship',
    workMode: 'Hybrid',
    status: defaultStatus ?? 'Applied',
    notes: '',
    jobUrl: '',
    interviewDate: '',
    interviewNotes: '',
  };
}

export function ApplicationForm({
  initialData,
  defaultStatus,
  onSubmit,
  onCancel,
}: ApplicationFormProps) {
  const [values, setValues] = useState<ApplicationFormValues>(() =>
    toFormValues(initialData, defaultStatus)
  );
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedOnce, setSubmittedOnce] = useState(false);

  useEffect(() => {
    setValues(toFormValues(initialData, defaultStatus));
    setErrors({});
    setSubmittedOnce(false);
  }, [initialData, defaultStatus]);

  const updateField = <K extends keyof ApplicationFormValues>(
    field: K,
    value: ApplicationFormValues[K]
  ) => {
    setValues((prev) => {
      const next = { ...prev, [field]: value };
      if (submittedOnce) {
        setErrors(validateApplicationForm(next));
      }
      return next;
    });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmittedOnce(true);
    const nextErrors = validateApplicationForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Company Name */}
        <div>
          <label
            htmlFor="field-company"
            className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Company name <span className="text-rose-500">*</span>
          </label>
          <input
            id="field-company"
            type="text"
            value={values.company}
            onChange={(e) => updateField('company', e.target.value)}
            placeholder="e.g., Stripe, Vercel, Google"
            autoFocus={!initialData}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? 'error-company' : undefined}
            className={cn(inputBaseClass, errors.company ? inputErrorBorder : inputNormalBorder)}
          />
          {errors.company ? (
            <p id="error-company" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.company}
            </p>
          ) : null}
        </div>

        {/* Job Role */}
        <div>
          <label
            htmlFor="field-role"
            className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Job role <span className="text-rose-500">*</span>
          </label>
          <input
            id="field-role"
            type="text"
            value={values.role}
            onChange={(e) => updateField('role', e.target.value)}
            placeholder="e.g., Frontend Engineering Intern"
            aria-invalid={Boolean(errors.role)}
            aria-describedby={errors.role ? 'error-role' : undefined}
            className={cn(inputBaseClass, errors.role ? inputErrorBorder : inputNormalBorder)}
          />
          {errors.role ? (
            <p id="error-role" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.role}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Application Date */}
        <div>
          <label
            htmlFor="field-applied-date"
            className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Application date <span className="text-rose-500">*</span>
          </label>
          <input
            id="field-applied-date"
            type="date"
            value={values.appliedDate}
            onChange={(e) => updateField('appliedDate', e.target.value)}
            aria-invalid={Boolean(errors.appliedDate)}
            aria-describedby={errors.appliedDate ? 'error-applied-date' : undefined}
            className={cn(inputBaseClass, errors.appliedDate ? inputErrorBorder : inputNormalBorder)}
          />
          {errors.appliedDate ? (
            <p id="error-applied-date" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.appliedDate}
            </p>
          ) : null}
        </div>

        {/* Status */}
        <div>
          <label
            htmlFor="field-status"
            className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Application status
          </label>
          <select
            id="field-status"
            value={values.status}
            onChange={(e) =>
              updateField('status', e.target.value as ApplicationFormValues['status'])
            }
            className={cn(inputBaseClass, inputNormalBorder)}
          >
            {APPLICATION_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Job Type */}
        <div>
          <label
            htmlFor="field-job-type"
            className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Job type
          </label>
          <select
            id="field-job-type"
            value={values.jobType}
            onChange={(e) =>
              updateField('jobType', e.target.value as ApplicationFormValues['jobType'])
            }
            className={cn(inputBaseClass, inputNormalBorder)}
          >
            {JOB_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Work Mode */}
        <div>
          <label
            htmlFor="field-work-mode"
            className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Work mode
          </label>
          <select
            id="field-work-mode"
            value={values.workMode}
            onChange={(e) =>
              updateField('workMode', e.target.value as ApplicationFormValues['workMode'])
            }
            className={cn(inputBaseClass, inputNormalBorder)}
          >
            {WORK_MODES.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Job Posting URL */}
      <div>
        <label
          htmlFor="field-job-url"
          className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
        >
          Job posting URL <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <input
          id="field-job-url"
          type="url"
          value={values.jobUrl}
          onChange={(e) => updateField('jobUrl', e.target.value)}
          placeholder="https://company.com/careers/role"
          aria-invalid={Boolean(errors.jobUrl)}
          aria-describedby={errors.jobUrl ? 'error-job-url' : undefined}
          className={cn(inputBaseClass, errors.jobUrl ? inputErrorBorder : inputNormalBorder)}
        />
        {errors.jobUrl ? (
          <p id="error-job-url" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
            {errors.jobUrl}
          </p>
        ) : null}
      </div>

      {/* Interview Date & Time */}
      <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 space-y-3 dark:border-[#222733] dark:bg-[#0F1218]/60">
        <div>
          <label
            htmlFor="field-interview-date"
            className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Interview date &amp; time{' '}
            <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            id="field-interview-date"
            type="datetime-local"
            value={values.interviewDate}
            onChange={(e) => updateField('interviewDate', e.target.value)}
            aria-invalid={Boolean(errors.interviewDate)}
            aria-describedby={errors.interviewDate ? 'error-interview-date' : undefined}
            className={cn(
              inputBaseClass,
              errors.interviewDate ? inputErrorBorder : inputNormalBorder
            )}
          />
          {errors.interviewDate ? (
            <p id="error-interview-date" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.interviewDate}
            </p>
          ) : null}
        </div>

        {values.interviewDate ? (
          <div>
            <label
              htmlFor="field-interview-notes"
              className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Interview prep notes{' '}
              <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <textarea
              id="field-interview-notes"
              rows={2}
              value={values.interviewNotes}
              onChange={(e) => updateField('interviewNotes', e.target.value)}
              placeholder="Interviewer names, topics to review, meeting link..."
              className={cn(
                inputBaseClass,
                'resize-y',
                errors.interviewNotes ? inputErrorBorder : inputNormalBorder
              )}
            />
            {errors.interviewNotes ? (
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                {errors.interviewNotes}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Job Description / Notes */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label
            htmlFor="field-notes"
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Job description or personal notes{' '}
            <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <span className="text-[11px] text-slate-400 tabular-nums">
            {values.notes.length}/2000
          </span>
        </div>
        <textarea
          id="field-notes"
          rows={3}
          value={values.notes}
          onChange={(e) => updateField('notes', e.target.value)}
          placeholder="Key requirements, referrals, compensation notes, or follow-up reminders..."
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={errors.notes ? 'error-notes' : undefined}
          className={cn(
            inputBaseClass,
            'resize-y',
            errors.notes ? inputErrorBorder : inputNormalBorder
          )}
        />
        {errors.notes ? (
          <p id="error-notes" className="mt-1 text-xs text-rose-600 dark:text-rose-400">
            {errors.notes}
          </p>
        ) : null}
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2 border-t border-slate-200/70 dark:border-[#222733]">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-[#2A303E] dark:bg-[#181C26] dark:text-slate-200 dark:hover:bg-[#1E2330] cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-500 cursor-pointer"
        >
          {initialData ? 'Save Changes' : 'Save Application'}
        </button>
      </div>
    </form>
  );
}
