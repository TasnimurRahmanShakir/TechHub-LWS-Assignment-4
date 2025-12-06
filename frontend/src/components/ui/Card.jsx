export default function Card({ children, className = "" }) {
  return <div className={`soft-card ${className}`}>{children}</div>;
}
