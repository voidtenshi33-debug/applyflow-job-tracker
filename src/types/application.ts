export type ApplicationStatus =
  | 'Applied'
  | 'Shortlisted'
  | 'Interview'
  | 'Selected'
  | 'Rejected';

export type JobType = 'Internship' | 'Full-time' | 'Part-time';

export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';

export type SortOption = 'newest' | 'oldest' | 'company-asc' | 'company-desc';

export type DateRangeFilter = 'all' | '7d' | '30d' | '90d';

export interface Application {
  id: string;
  company: string;
  role: string;
  appliedDate: string; // YYYY-MM-DD
  jobType: JobType;
  workMode: WorkMode;
  status: ApplicationStatus;
  notes: string;
  jobUrl: string;
  interviewDate: string; // ISO local datetime string YYYY-MM-DDTHH:mm or empty
  interviewNotes?: string;
  createdAt: string;
  updatedAt: string;
  isSample?: boolean;
}

export interface ApplicationFormValues {
  company: string;
  role: string;
  appliedDate: string;
  jobType: JobType;
  workMode: WorkMode;
  status: ApplicationStatus;
  notes: string;
  jobUrl: string;
  interviewDate: string;
  interviewNotes: string;
}

export interface ApplicationFilters {
  search: string;
  status: ApplicationStatus | 'All';
  jobType: JobType | 'All';
  dateRange: DateRangeFilter;
  sortBy: SortOption;
}

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
}

export const APPLICATION_STATUSES: ApplicationStatus[] = [
  'Applied',
  'Shortlisted',
  'Interview',
  'Selected',
  'Rejected',
];

export const JOB_TYPES: JobType[] = ['Internship', 'Full-time', 'Part-time'];

export const WORK_MODES: WorkMode[] = ['Remote', 'Hybrid', 'On-site'];
