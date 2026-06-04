export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-blur blur-1"></div>
      <div className="hero-blur blur-2"></div>

      <div className="hero-content">
        <span className="tag">🚀 Smart SaaS Platform</span>

        <h1>
          Transform Data Into
          <span> Smarter </span>
          Business Decisions
        </h1>

        <p>
          Powerful analytics, automation and business insights to help companies
          scale faster and make smarter decisions.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Get Started</button>

          <button className="btn-secondary">Live Demo</button>
        </div>

        <div className="hero-stats">
          <div>
            <h3>50K+</h3>
            <span>Users</span>
          </div>

          <div>
            <h3>99.9%</h3>
            <span>Uptime</span>
          </div>

          <div>
            <h3>120+</h3>
            <span>Countries</span>
          </div>
        </div>
      </div>

      <div className="card-box">
        <div className="card-header">
          <div>
            <span>Revenue</span>
            <h2>$84K</h2>
          </div>

          <div>
            <span>Growth</span>
            <h2>+18%</h2>
          </div>
        </div>

        <div className="chart-area">
          <div className="chart-grid"></div>

          <svg
            className="chart-line"
            viewBox="0 0 500 200"
            preserveAspectRatio="none"
          >
            <path
              d="
          M0,150
          C50,130
          100,160
          150,120
          S250,90
          300,80
          S400,40
          500,70
        "
            />
          </svg>

          <div className="metric-card users-card">
            <span>Users</span>
            <h3>12.5K</h3>
            <small>+12%</small>
          </div>

          <div className="metric-card sales-card">
            <span>Sales</span>
            <h3>8.2K</h3>
            <small>+18%</small>
          </div>

          <div className="metric-card conversion-card">
            <span>Conversion</span>
            <h3>89%</h3>
            <small>+6%</small>
          </div>
        </div>
      </div>
    </section>
  );
}
