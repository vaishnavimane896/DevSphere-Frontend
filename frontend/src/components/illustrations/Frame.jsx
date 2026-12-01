/** Shared wrapper: gentle float + consistent sizing for hero illustrations. */
export default function Frame({ children, className = "" }) {
  return <div className={`animate-float h-[85%] max-h-48 aspect-[4/3] ${className}`}>{children}</div>;
}
