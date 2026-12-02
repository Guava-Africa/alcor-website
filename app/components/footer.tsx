import { ContactDetails, quote } from "../company";

export default function Footer() {
  return (
    <footer>
      <div className="footer-image" aria-hidden="true" />
      <div className="wrap footer-content">
        <div className="footer-grid">
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2>Let’s move your<br />business forward.</h2>
            <p>Talk to our team about a quote, a route plan or a dedicated fleet.</p>
            <a className="button" href={quote}>Email us for a quote</a>
          </div>
          <ContactDetails />
        </div>
        <div className="footer-bottom">
          <div className="footer-company">
            <span>© 2026 ALCOR.</span>
            <a className="parent-company" href="https://africapaciti.com">An Africapaciti Company</a>
          </div>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
