import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  rightElement?: ReactNode;
}

export function Input({
  label,
  error,
  hint,
  leftIcon,
  rightElement,
  id,
  className,
  ...props
}: InputProps) {
  const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="flex flex-col gap-1.5 w-full min-w-0">
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold text-[#1E293B]">
          {label}
        </label>
      )}
      <div className="relative flex items-center w-full">
        {leftIcon && (
          <span className="absolute left-3.5 text-[#64748B] pointer-events-none inline-flex items-center">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          className={cn(
            'h-11 sm:h-10 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#1E293B] placeholder:text-[#64748B]/70 transition-colors focus:border-[#1E293B] focus:outline-none',
            Boolean(leftIcon) && 'pl-10',
            Boolean(rightElement) && 'pr-11',
            error && 'border-[#E08A5A] bg-[#FDF0E6]/25',
            className
          )}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-2 flex items-center">{rightElement}</div>
        )}
      </div>
      {error ? (
        <span className="text-xs text-[#9A3412] font-medium">{error}</span>
      ) : (
        hint && <span className="text-xs text-[#64748B]">{hint}</span>
      )}
    </div>
  );
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, id, className, ...props }: TextareaProps) {
  const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="flex flex-col gap-1.5 w-full min-w-0">
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold text-[#1E293B]">
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        className={cn(
          'min-h-[96px] w-full rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-sm text-[#1E293B] placeholder:text-[#64748B]/70 transition-colors focus:border-[#1E293B] focus:outline-none resize-y',
          error && 'border-[#E08A5A]',
          className
        )}
        {...props}
      />
      {error && <span className="text-xs text-[#9A3412] font-medium">{error}</span>}
    </div>
  );
}
