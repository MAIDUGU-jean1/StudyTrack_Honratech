import './Loading.css';

export function Loading({ size = 'medium', text }) {
  return (
    <div className={`loading loading-${size}`}>
      <div className="loading-spinner" />
      {text && <p className="loading-text">{text}</p>}
    </div>
  );
}