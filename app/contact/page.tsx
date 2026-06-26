import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";

const complaintsEmail = "Complaints@shahrozfoods.com.pk";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact page for inquiries and complaints with fields for name, email, subject, and message.",
  alternates: {
    canonical: "/contact",
  },
};

const contactDetails = [
  {
    label: "Complaints Email",
    value: complaintsEmail,
    href: `mailto:${complaintsEmail}`,
  },
  {
    label: "Website",
    value: "shahrozfoods.com.pk",
    href: "https://shahrozfoods.com.pk",
  },
  {
    label: "Products",
    value: "Bottle Juice and Tasty Treats",
  },
];

export default function ContactPage() {
  return (
    <div className="container">
      <section className="page-hero section">
        <div className="section-heading narrow fade-up">
          <span className="eyebrow">Contact</span>
          <h1>Questions, feedback, or complaints can start here.</h1>
          <p className="lead">
            The form keeps things direct and easy. It is ready for a backend
            connection whenever you decide to wire up submissions.
          </p>
        </div>
      </section>

      <section className="section contact-layout">
        <div className="contact-panel reveal-card">
          <h2>Reach out</h2>
          <p>
            For customer concerns, product feedback, and formal complaints, use
            the contact details below or send a message through the form.
          </p>
          <div className="contact-details">
            {contactDetails.map((item) => (
              <div key={item.label} className="contact-detail">
                <span>{item.label}</span>
                {item.href ? (
                  <a href={item.href}>{item.value}</a>
                ) : (
                  <strong>{item.value}</strong>
                )}
              </div>
            ))}
          </div>
        </div>

        <ContactForm />
      </section>
    </div>
  );
}
