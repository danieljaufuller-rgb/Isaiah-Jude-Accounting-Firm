import { TextReveal } from './TextReveal';

interface SectionHeaderProps {
  label: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  variant?: 'dark' | 'light';
  className?: string;
}

export function SectionHeader({
  label,
  title,
  intro,
  align = 'left',
  variant = 'dark',
  className = '',
}: SectionHeaderProps) {
  const isDark = variant === 'dark';
  const isCenter = align === 'center';

  return (
    <div
      className={`${isCenter ? 'text-center mx-auto' : ''} ${className}`}
      style={{ maxWidth: intro ? '700px' : undefined }}
    >
      <div
        className={`flex items-center gap-3 mb-6 ${isCenter ? 'justify-center' : ''}`}
      >
        <div
          className="w-12 h-px"
          style={{ backgroundColor: isDark ? '#C9A66B' : '#0A1428' }}
        />
        <span
          className="font-sans text-xs font-medium uppercase tracking-[0.12em]"
          style={{ color: isDark ? '#C9A66B' : '#0A1428' }}
        >
          {label}
        </span>
      </div>

      <TextReveal
        text={title}
        as="h2"
        className={`font-serif leading-[1.15] tracking-[-0.01em] ${isCenter ? 'text-center' : ''}`}
        style-spec
      />

      {intro && (
        <p
          className={`font-sans font-light text-lg leading-relaxed mt-6 ${isCenter ? 'mx-auto text-center' : ''}`}
          style={{
            color: isDark ? 'rgba(248, 245, 240, 0.8)' : '#2D3142',
            maxWidth: '600px',
          }}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
