interface OutlineButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  href?: string;
  variant?: 'light' | 'dark';
  className?: string;
}

export function OutlineButton({
  children,
  onClick,
  href,
  variant = 'light',
  className = '',
}: OutlineButtonProps) {
  const isLight = variant === 'light';
  const color = isLight ? '#F8F5F0' : '#0A1428';

  const baseClasses = `
    inline-block font-sans font-medium text-sm uppercase tracking-[0.06em]
    px-9 py-3.5 cursor-pointer
    transition-all duration-300
    hover:bg-current
    focus:outline-none focus:ring-2 focus:ring-offset-2
  `;

  const style = {
    color,
    border: `1px solid ${color}`,
    borderRadius: 0,
    backgroundColor: 'transparent',
  };

  if (href) {
    return (
      <a
        href={href}
        className={`${baseClasses} ${className}`}
        style={style}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={`${baseClasses} ${className}`}
      style={style}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
