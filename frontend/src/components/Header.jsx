import './Header.css';

export function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-brand">
          <span className="header-logo">📚</span>
          <h1 className="header-title">StudyTrack</h1>
        </div>
        <p className="header-tagline">Your AI-powered study assistant</p>
      </div>
    </header>
  );
}