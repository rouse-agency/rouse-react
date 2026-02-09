interface TagProps {
  children: React.ReactNode;
  variant?: "light" | "dark" | "hero";
  pulse?: boolean;
}

export default function Tag({ children, variant, pulse }: TagProps) {
  const classNames = [
    "tag",
    variant === "dark" && "tag--dark",
    variant === "hero" && "tag--hero",
    pulse && "pulse",
  ]
    .filter(Boolean)
    .join(" ");

  return <span className={classNames}>{children}</span>;
}
