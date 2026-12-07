export default function SignupWidget() {
  return (
    <section className="home-card">
      <h2 className="home-card-title">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>

        Stay up to date
      </h2>

      <p className="home-card-description">
        Get notified when I publish something new, and unsubscribe at any time.
      </p>

      <form className="home-signup">
        <input
          type="email"
          name="email"
          aria-label="Email address"
          placeholder="Email address"
          required
        />

        <button type="submit">Join</button>
      </form>
    </section>
  );
}
