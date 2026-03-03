import "./premium.css";

export default function Premium() {
  return (
    <div className="premium-page">
      
      <section className="premium-hero">
        <h1>Get Premium free for 1 month</h1>
        <p>Just ₹119/month after. Cancel anytime.</p>

        <div className="premium-actions">
          <button className="primary">Get Premium</button>
          <button className="secondary">View Plans</button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="premium-features">
        <h2>Why go Premium?</h2>

        <div className="features-grid">
          <div className="feature-card">
            <h3>Download music</h3>
            <p>Listen anywhere.</p>
          </div>

          <div className="feature-card">
            <h3>Ad-free music</h3>
            <p>Enjoy uninterrupted music.</p>
          </div>

          <div className="feature-card">
            <h3>High quality audio</h3>
            <p>Crystal clear sound.</p>
          </div>

          <div className="feature-card">
            <h3>Play any song</h3>
            <p>Even on mobile.</p>
          </div>
        </div>
      </section>

    
      <section className="premium-plans">
        <h2>Pick your Premium</h2>

        <div className="plans-grid">
          <div className="plan-card">
            <h3>Individual</h3>
            <p>₹119/month</p>
            <ul>
              <li>1 account</li>
              <li>Ad-free music</li>
              <li>Offline listening</li>
            </ul>
            <button>Get Started</button>
          </div>

          <div className="plan-card">
            <h3>Duo</h3>
            <p>₹149/month</p>
            <ul>
              <li>2 accounts</li>
              <li>Duo Mix</li>
            </ul>
            <button>Get Started</button>
          </div>

          <div className="plan-card">
            <h3>Family</h3>
            <p>₹179/month</p>
            <ul>
              <li>Up to 6 accounts</li>
              <li>Parental controls</li>
            </ul>
            <button>Get Started</button>
          </div>
        </div>
      </section>
    </div>
  );
}