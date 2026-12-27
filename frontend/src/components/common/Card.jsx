export default function Card({ children, interactive = false, className = '', ...props }) {
  return (
    <div
      className={`surface-card rounded-2xl ${interactive ? 'surface-card-interactive' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
