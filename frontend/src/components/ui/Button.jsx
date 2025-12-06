export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const baseClass = variant === "primary" ? "button-primary" : "button-ghost";
  return (
    <button className={`${baseClass} px-4 py-3 ${className}`} {...props}>
      {children}
    </button>
  );
}
