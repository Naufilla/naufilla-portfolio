import { ArrowUp, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <a href="#home" className="footer-logo">
          N<span>.</span>
        </a>

        <p>
          Designed & built with <Heart size={14} className="footer-heart" />
          by Naufilla Shaikh.
        </p>

        <a href="#home" className="back-to-top">
          Back to top <ArrowUp size={16} />
        </a>
      </div>

      <div className="footer-bottom">
        <span>© {currentYear} Naufilla Shaikh. All rights reserved.</span>
        <span>Made with passion & creativity.</span>
      </div>
    </footer>
  );
}
