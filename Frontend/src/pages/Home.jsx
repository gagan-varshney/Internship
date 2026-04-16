import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="home-page">
      <section className="hero-section">
        <div>
          <span className="eyebrow">TaskFlow</span>
          <h1>Organize your day, finish more work.</h1>
          <p>
            Keep track of your most important tasks, stay focused, and move faster with a simple task manager built for teams and individuals.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/register">
              Create Account
            </Link>
            <Link className="button button-ghost" to="/login">
              Sign In
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="task-card">
            <div className="task-card-header">Today</div>
            <div className="task-card-body">
              <p className="task-title">Publish website update</p>
              <span className="status-badge status-complete">Done</span>
            </div>
            <div className="task-card-body">
              <p className="task-title">Prepare sprint tasks</p>
              <span className="status-badge status-pending">Pending</span>
            </div>
          </div>
        </div>
      </section>

      <section className="feature-grid">
        <div className="feature-item">
          <h3>Clean dashboard</h3>
          <p>Track your tasks in one place with status, counts, and quick actions.</p>
        </div>
        <div className="feature-item">
          <h3>Fast sign-in</h3>
          <p>Sign in, register, and get to work without friction.</p>
        </div>
        <div className="feature-item">
          <h3>Responsive layout</h3>
          <p>Designed for desktop and mobile so your workflow stays smooth everywhere.</p>
        </div>
      </section>
    </main>
  );
}
