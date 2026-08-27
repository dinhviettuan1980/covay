import type { ButtonHTMLAttributes } from 'react';

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement>;

const base = 'px-5 py-[11px] rounded-[10px] border border-transparent text-sm whitespace-nowrap transition-all duration-150';

export function PrimaryButton({ className = '', disabled, ...props }: BtnProps) {
  return (
    <button
      className={`${base} ${disabled ? 'bg-line-soft text-[#A9A192] cursor-not-allowed' : 'bg-jade text-surface cursor-pointer hover:opacity-90'} ${className}`}
      disabled={disabled}
      {...props}
    />
  );
}

export function GhostButton({ className = '', ...props }: BtnProps) {
  return <button className={`${base} bg-transparent text-ink border-line cursor-pointer hover:bg-line-soft/40 ${className}`} {...props} />;
}

export function LinkButton({ className = '', ...props }: BtnProps) {
  return (
    <button
      className={`bg-transparent border-none text-jade cursor-pointer text-sm px-1 py-2 whitespace-nowrap ${className}`}
      {...props}
    />
  );
}
