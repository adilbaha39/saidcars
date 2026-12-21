import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { WhatsAppIcon } from './icons';
import { ArrowRight } from 'lucide-react';

interface Props {
  message: string;
  label: string;
  className?: string;
  arrow?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/** Generic WhatsApp CTA (no vehicle). */
export function WhatsAppButton({ message, label, className = '', arrow = false, size = 'md' }: Props) {
  const sizes = { sm: 'px-4 py-2 text-xs', md: 'px-5 py-2.5 text-sm', lg: 'px-6 py-4 text-base' };
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-green ${sizes[size]} ${className}`}
    >
      <WhatsAppIcon className={size === 'lg' ? 'h-6 w-6' : 'h-5 w-5'} />
      <span>{label}</span>
      {arrow && <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />}
    </a>
  );
}
