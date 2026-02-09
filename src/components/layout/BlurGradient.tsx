interface BlurGradientProps {
  variant?: "light" | "dark";
}

export default function BlurGradient({ variant = "light" }: BlurGradientProps) {
  return (
    <div className={`blur-gradient${variant === "dark" ? " blur-gradient--dark" : ""}`} />
  );
}
