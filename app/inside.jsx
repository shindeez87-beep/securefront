import { contactHref } from "./content";
const whatsappHref = "https://wa.me/254723114840?text="+encodeURIComponent("Hello SecureFront, I would like to request a confidential introductory consultation.");

export default function Inside({ label, title, description, interest, children }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="topbar"><div className="wrap top-inner"><span>Nairobi, Kenya <i></i> East Africa</span><div><a href="mailto:info@securefront.co.ke">info@securefront.co.ke</a><a className="top-phone" href="tel:+254723114840">+254 723 114 840</a></div></div></div>
        <div className="wrap inside-nav">
          <a href="/" className="brand" aria-label="SecureFront home"><span className="brand-mark"><span></span></span><span>SECURE<span className="brand-accent">FRONT</span><small>INVESTIGATIONS &amp; ADVISORY</small></span></a>
          <div className="inside-nav-links"><a href="/#expertise">Expertise</a><a href="/insights">Insights</a><a href="/#contact">Contact</a></div>
        </div>
      </header>
      <main id="main">
        <section className="inside-hero"><div className="wrap">
          <a className="inside-back" href="/">Home</a><p className="eyebrow light"><span></span>{label}</p>
          <h1>{title}</h1><p className="lead">{description}</p>
          <a className="button primary" href={whatsappHref} target="_blank" rel="noopener noreferrer">Request a consultation on WhatsApp</a>
        </div></section>
        <section className="wrap inside-content">{children}
          <aside className="inside-cta"><h2>Discuss your requirements.</h2><p>Please do not include sensitive case details, identity documents or confidential evidence in your initial enquiry.</p><a className="button navy" href="tel:+254723114840">Call SecureFront</a> <a className="button" href={contactHref(interest)}>Other contact options</a></aside>
        </section>
      </main>
      <footer><div className="wrap footer-bottom"><span>© 2026 SecureFront Investigative Consultancy Ltd.</span><a href="/#contact">Contact SecureFront</a></div></footer>
    </>
  );
}
