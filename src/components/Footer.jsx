import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Pravin Kalyankar · DevOps Engineer
      </p>

      <div className="footer-links">
        <a
          href="mailto:pravin.kalyankar.dev@gmail.com"
          aria-label="Email"
        >
          Email
        </a>
        <a
          href="https://www.linkedin.com/in/pravin-kalyankar/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/Pranit003"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          GitHub
        </a>
      </div>
    </footer>
  );
}
