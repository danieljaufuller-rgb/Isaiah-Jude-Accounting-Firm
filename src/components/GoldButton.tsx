interface GoldButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  href?: string;
  className?: string;
}

export function GoldButton({ children, onClick, href, className = '' }: GoldButtonProps) {
  const baseClasses = `
    inline-block font-sans font-medium text-sm uppercase tracking-[0.06em]
    px-9 py-3.5 border-none cursor-pointer
    transition-all duration-300
    hover:-translate-y-0.5
    focus:outline-none focus:ring-2 focus:ring-offset-2
  `;

  const style = {
    backgroundColor: '#C9A66B',
    color: '#0A1428',
    borderRadius: 0,
  };

  const hoverStyle = `
    [background-color:#C9A66B]
    hover:[background-color:#D4B37A]
    hover:[box-shadow:0_8px_24px_rgba(201,166,107,0.25)]
    focus:[--tw-ring-color:rgba(201,166,107,0.25)]
  `;

  if (href) {
    return (
      <a
        href={href}
        className={`${baseClasses} ${hoverStyle} ${className}`}
        style={style}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={`${baseClasses} ${hoverStyle} ${className}`}
      style={style}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
