import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <h2>🎬 CineScope</h2>

        <p>
          Discover your favorite movies with ease.
        </p>

        <div className="footer-links">
          <a
            href="https://github.com/roshanalwar06-oss"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/rohith-a-904aa4393"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>

        <p className="copyright">
          © 2026 CineScope | Developed by <strong>Rohith A</strong>
        </p>

      </div>
    </footer>
  );
}

export default Footer;