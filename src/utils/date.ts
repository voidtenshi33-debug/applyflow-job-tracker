export function getTodayInputValue(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatShortDate(dateStr: string): string {
  if (!dateStr) return '—';
  const parts = dateStr.split('T')[0].split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatMonthDay(dateStr: string): string {
  if (!dateStr) return '—';
  const parts = dateStr.split('T')[0].split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function formatInterviewDateTime(dateTimeStr: string): {
  dateLabel: string;
  timeLabel: string;
  fullLabel: string;
} {
  if (!dateTimeStr) {
    return { dateLabel: '—', timeLabel: '', fullLabel: 'Not scheduled' };
  }
  const parsed = new Date(dateTimeStr);
  if (Number.isNaN(parsed.getTime())) {
    return { dateLabel: dateTimeStr, timeLabel: '', fullLabel: dateTimeStr };
  }
  const dateLabel = parsed.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const timeLabel = parsed.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
  return {
    dateLabel,
    timeLabel,
    fullLabel: `${dateLabel} at ${timeLabel}`,
  };
}

export function getRelativeInterviewBadge(dateTimeStr: string): {
  label: string;
  tone: 'urgent' | 'soon' | 'normal' | 'past';
} {
  const target = new Date(dateTimeStr);
  if (Number.isNaN(target.getTime())) {
    return { label: 'Scheduled', tone: 'normal' };
  }
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startOfTarget = new Date(
    target.getFullYear(),
    target.getMonth(),
    target.getDate()
  ).getTime();
  const diffDays = Math.round((startOfTarget - startOfToday) / (1000 * 60 * 60 * 24));

  if (target.getTime() < now.getTime() && diffDays <= 0) {
    return { label: 'Completed', tone: 'past' };
  }
  if (diffDays === 0) return { label: 'Today', tone: 'urgent' };
  if (diffDays === 1) return { label: 'Tomorrow', tone: 'urgent' };
  if (diffDays <= 7) return { label: `In ${diffDays} days`, tone: 'soon' };
  return { label: `In ${diffDays} days`, tone: 'normal' };
}

export function isUpcomingInterview(dateTimeStr: string): boolean {
  if (!dateTimeStr) return false;
  const parsed = new Date(dateTimeStr);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.getTime() >= Date.now() - 60 * 60 * 1000; // keep interviews within past hour
}

export function isWithinDays(dateStr: string, days: number): boolean {
  if (!dateStr) return false;
  const parts = dateStr.split('T')[0].split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return false;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  const now = new Date();
  const cutoff = new Date(now.getFullYear(), now.getMonth(), now.getDate() - days);
  return date.getTime() >= cutoff.getTime();
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function toRelativeDateOffset(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function toRelativeDateTimeOffset(daysOffset: number, hour: number, minute = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hh = String(hour).padStart(2, '0');
  const mm = String(minute).padStart(2, '0');
  return `${y}-${m}-${day}T${hh}:${mm}`;
}

export function formatHeaderDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}
