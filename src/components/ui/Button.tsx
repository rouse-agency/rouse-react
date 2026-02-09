import Link from "next/link";

interface ButtonProps {
  href: string;
  size?: "medium" | "large";
  variant?: "dark" | "secondary" | "white" | "footer";
  children: React.ReactNode;
  style?: React.CSSProperties;
  external?: boolean;
}

export default function Button({ href, size = "medium", variant = "dark", children, style, external }: ButtonProps) {
  const className = `btn btn--${size} btn--${variant}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} style={style}>
      {children}
    </Link>
  );
}
