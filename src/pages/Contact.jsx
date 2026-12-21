import { useState } from "react";
import Icon from "../components/Icon.jsx";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (sent) setSent(false);
  };

  const validate = () => {
    const newErrors = {};
    if (!values.name.trim()) newErrors.name = "Your name is required.";
    if (!values.email.trim()) newErrors.email = "Your email is required.";
    else if (!EMAIL_PATTERN.test(values.email.trim())) newErrors.email = "Please enter a valid email address.";
    if (!values.subject.trim()) newErrors.subject = "Please enter a subject.";
    if (!values.message.trim()) newErrors.message = "Please write a message.";
    else if (values.message.trim().length < 10) newErrors.message = "Message must be at least 10 characters.";
    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setSent(false);
      return;
    }
    // No backend is required, so the message is only validated here.
    setSent(true);
    setValues(EMPTY_FORM);
  };

  return (
    <div className="page">
      <div className="page-title">
        <h1>Contact Us</h1>
        <p>Have a question or feedback? Send us a message.</p>
      </div>

      <div className="contact-layout">
        <section className="card">
          {sent && (
            <div className="alert-success" role="status">
              <Icon name="checkCircle" size={18} /> Thank you! Your message has been sent successfully.
            </div>
          )}

          <form className="student-form" onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className={`form-group ${errors.name ? "has-error" : ""}`}>
                <label htmlFor="contact-name">Name</label>
                <input id="contact-name" name="name" type="text" placeholder="Your full name" value={values.name} onChange={handleChange} />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              <div className={`form-group ${errors.email ? "has-error" : ""}`}>
                <label htmlFor="contact-email">Email</label>
                <input id="contact-email" name="email" type="email" placeholder="you@example.com" value={values.email} onChange={handleChange} />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className={`form-group full ${errors.subject ? "has-error" : ""}`}>
                <label htmlFor="contact-subject">Subject</label>
                <input id="contact-subject" name="subject" type="text" placeholder="What is this about?" value={values.subject} onChange={handleChange} />
                {errors.subject && <span className="error-text">{errors.subject}</span>}
              </div>

              <div className={`form-group full ${errors.message ? "has-error" : ""}`}>
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" rows="5" placeholder="Write your message here..." value={values.message} onChange={handleChange} />
                {errors.message && <span className="error-text">{errors.message}</span>}
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <Icon name="send" size={16} /> Send Message
              </button>
            </div>
          </form>
        </section>

        <aside className="card contact-info">
          <h3 className="card-title">Get in touch</h3>
          <div className="info-row"><span className="feature-icon"><Icon name="mail" size={18} /></span><div><strong>Email</strong><span>support@studenthub.com</span></div></div>
          <div className="info-row"><span className="feature-icon"><Icon name="phone" size={18} /></span><div><strong>Phone</strong><span>+92 300 1234567</span></div></div>
          <div className="info-row"><span className="feature-icon"><Icon name="mapPin" size={18} /></span><div><strong>Address</strong><span>University Road, Rawalpindi, Pakistan</span></div></div>
          <p className="muted">We usually reply within one working day.</p>
        </aside>
      </div>
    </div>
  );
}
