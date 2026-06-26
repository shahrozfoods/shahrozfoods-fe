"use client";

import { useState } from "react";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.subject.trim().length < 3) {
    errors.subject = "Please add a short subject.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please write a message with at least 10 characters.";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  function updateField<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));
    setErrors((current) => ({
      ...current,
      [field]: undefined,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setIsSubmitted(false);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    console.log("Contact form submission", {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });

    setValues(initialValues);
    setIsSubmitted(true);
  }

  return (
    <form className="contact-form reveal-card" noValidate onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>Name</span>
          <input
            type="text"
            name="name"
            placeholder="Your full name"
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name ? (
            <small id="name-error" className="field-error">
              {errors.name}
            </small>
          ) : null}
        </label>
        <label>
          <span>Email</span>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? (
            <small id="email-error" className="field-error">
              {errors.email}
            </small>
          ) : null}
        </label>
      </div>
      <label>
        <span>Subject</span>
        <input
          type="text"
          name="subject"
          placeholder="Complaint, inquiry, or feedback"
          value={values.subject}
          onChange={(event) => updateField("subject", event.target.value)}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "subject-error" : undefined}
        />
        {errors.subject ? (
          <small id="subject-error" className="field-error">
            {errors.subject}
          </small>
        ) : null}
      </label>
      <label>
        <span>Message</span>
        <textarea
          name="message"
          rows={6}
          placeholder="Write your message here"
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? (
          <small id="message-error" className="field-error">
            {errors.message}
          </small>
        ) : null}
      </label>
      {isSubmitted ? (
        <p className="form-success" role="status">
          Message captured on the frontend and logged to the browser console.
        </p>
      ) : null}
      <button type="submit" className="button button-primary">
        Send Message
      </button>
    </form>
  );
}
