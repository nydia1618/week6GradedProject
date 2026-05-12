import './Footer.css';

// TODO: Implement the Footer component displaying copyright info.
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
       © {currentYear} DevAnswers. All rights reservd.
    </footer>
  );
  
};

