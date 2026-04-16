import { Link } from 'react-router-dom';
import { BookOpen, Sparkles, FileQuestion, Zap, ArrowRight, Upload, MessageSquare } from 'lucide-react';
import { Button } from '../components/Button';
import './Landing.css';

const features = [
  {
    icon: BookOpen,
    title: 'Detailed Explanations',
    description: 'Get comprehensive explanations on any topic, from simple concepts to complex theories.'
  },
  {
    icon: Sparkles,
    title: 'Simplified Summaries',
    description: 'Learn with easy-to-understand summaries that break down complex ideas into digestible pieces.'
  },
  {
    icon: FileQuestion,
    title: 'Interactive Quizzes',
    description: 'Test your knowledge with auto-generated quizzes to reinforce your learning.'
  },
  {
    icon: Upload,
    title: 'Document Upload',
    description: 'Upload your study materials, PDFs, or notes and get AI-powered analysis and explanations.'
  }
];

const steps = [
  {
    number: '01',
    title: 'Ask or Upload',
    description: 'Type a topic you want to learn or upload a document for analysis.'
  },
  {
    number: '02',
    title: 'AI Processing',
    description: 'Our AI researches and creates personalized study materials.'
  },
  {
    number: '03',
    title: 'Learn & Quiz',
    description: 'Read the explanations and test yourself with quizzes.'
  }
];

export function Landing() {
  return (
    <div className="landing">
      <nav className="landing-nav">
        <div className="nav-brand">
          <BookOpen className="brand-icon" />
          <span className="brand-name">StudyTrack</span>
        </div>
        <div className="nav-links">
          <Link to="/login" className="nav-link">Sign In</Link>
          <Link to="/chat">
            <Button size="sm">Try Now Free</Button>
          </Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-badge">
          <Zap size={14} />
          <span>AI-Powered Learning</span>
        </div>
        <h1 className="hero-title">
          Your Personal <span className="highlight">AI Tutor</span>
        </h1>
        <p className="hero-subtitle">
          Master any topic with detailed explanations, simplified summaries, and interactive quizzes. 
          Upload documents and let AI guide your learning journey.
        </p>
        <div className="hero-actions">
          <Link to="/chat">
            <Button size="lg" icon={MessageSquare}>
              Start Learning Free
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary" size="lg">
              Create Account
            </Button>
          </Link>
        </div>
        <p className="hero-note">
          No signup required • Instant access • Free to try
        </p>
      </section>

      <section className="features">
        <div className="features-header">
          <h2>Everything You Need to Learn</h2>
          <p>Powerful AI features designed to help you succeed</p>
        </div>
        <div className="features-grid">
          {features.map((feature, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">
                <feature.icon size={24} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="how-it-works">
        <div className="how-header">
          <h2>How It Works</h2>
          <p>Get started in three simple steps</p>
        </div>
        <div className="steps-grid">
          {steps.map((step, i) => (
            <div key={i} className="step-card">
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="cta-content">
          <h2>Ready to Start Learning?</h2>
          <p>Join thousands of students using StudyTrack to ace their subjects.</p>
          <Link to="/chat">
            <Button size="lg" icon={ArrowRight}>
              Try It Now - It's Free
            </Button>
          </Link>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <BookOpen size={24} />
            <span>StudyTrack</span>
          </div>
          <p>© 2025 StudyTrack. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}