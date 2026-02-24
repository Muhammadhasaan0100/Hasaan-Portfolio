export default function Button({ variant = "ghost", className = "", as = "button", ...props }) {
  const base = variant === "primary" ? "btn-primary" : "btn-ghost";
  const Comp = as;
  return <Comp className={`${base} ${className}`} {...props} />;
}
