import { cn } from '../utils/cn';
import { getCompanyAvatarTone, getCompanyInitials } from '../utils/analytics';

interface CompanyAvatarProps {
  company: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function CompanyAvatar({ company, size = 'md', className }: CompanyAvatarProps) {
  const sizes = {
    sm: 'h-7 w-7 text-[11px] rounded-md',
    md: 'h-9 w-9 text-xs rounded-lg',
    lg: 'h-11 w-11 text-sm rounded-xl',
  };

  return (
    <div
      className={cn(
        'flex shrink-0 items-center justify-center border font-semibold tracking-tight select-none',
        sizes[size],
        getCompanyAvatarTone(company),
        className
      )}
      aria-hidden="true"
    >
      {getCompanyInitials(company)}
    </div>
  );
}
