import type { ApplicationFormValues } from '../types/application';

export type ValidationErrors = Partial<Record<keyof ApplicationFormValues, string>>;

export function isValidUrl(value: string): boolean {
  if (!value.trim()) return true;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateApplicationForm(values: ApplicationFormValues): ValidationErrors {
  const errors: ValidationErrors = {};

  const company = values.company.trim();
  if (!company) {
    errors.company = 'Company name is required.';
  } else if (company.length < 2) {
    errors.company = 'Company name must be at least 2 characters.';
  } else if (company.length > 80) {
    errors.company = 'Company name must be 80 characters or fewer.';
  }

  const role = values.role.trim();
  if (!role) {
    errors.role = 'Job role is required.';
  } else if (role.length < 2) {
    errors.role = 'Job role must be at least 2 characters.';
  } else if (role.length > 100) {
    errors.role = 'Job role must be 100 characters or fewer.';
  }

  if (!values.appliedDate) {
    errors.appliedDate = 'Please select an application date.';
  } else {
    const parsed = new Date(values.appliedDate);
    if (Number.isNaN(parsed.getTime())) {
      errors.appliedDate = 'Please enter a valid date.';
    }
  }

  if (values.jobUrl.trim() && !isValidUrl(values.jobUrl)) {
    errors.jobUrl = 'Enter a valid URL starting with http:// or https://';
  }

  if (values.interviewDate) {
    const parsed = new Date(values.interviewDate);
    if (Number.isNaN(parsed.getTime())) {
      errors.interviewDate = 'Please enter a valid interview date and time.';
    }
  }

  if (values.notes.length > 2000) {
    errors.notes = 'Notes must be 2,000 characters or fewer.';
  }

  if (values.interviewNotes.length > 1500) {
    errors.interviewNotes = 'Interview notes must be 1,500 characters or fewer.';
  }

  return errors;
}
