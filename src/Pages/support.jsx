import "./support.css";

export default function Support() {
  return (
    <div className="support-page">
      <section className="support-hero">
        <h1>How can we help you?</h1>
        <input
          type="text"
          placeholder="Search for help"
          className="support-search"
        />
      </section>

      <section className="support-categories">
        <div className="support-card">
          <h3>Account Help</h3>
          <p>Login issues, profile settings</p>
        </div>

        <div className="support-card">
          <h3>Payment & Billing</h3>
          <p>Plans, charges, invoices</p>
        </div>

        <div className="support-card">
          <h3>Premium Plans</h3>
          <p>Upgrade, cancel, manage plans</p>
        </div>

        <div className="support-card">
          <h3>App Issues</h3>
          <p>Crashes, bugs, playback issues</p>
        </div>
      </section>

      <section className="support-topics">
        <h2>Popular help topics</h2>
        <ul>
          <li>Can't log in</li>
          <li>Reset password</li>
          <li>Cancel Premium</li>
          <li>Change payment method</li>
          <li>Spotify not playing</li>
        </ul>
      </section>
    </div>
  );
}