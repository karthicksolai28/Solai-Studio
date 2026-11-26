"use client";

import { useState } from "react";
import Button from "./Button";
import FormField from "./FormField";
import SectionHeading from "./SectionHeading";
import { validateContact } from "@/lib/validate";

const emptyForm = { name: "", email: "", message: "" };
const inputClass =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 transition focus:border-brand aria-[invalid=true]:border-red-500";

export default function Contact() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setValues(emptyForm);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2">
        <div>
          <SectionHeading
            title="Tell us about your project"
            intro="Share a few lines about what you want to build. We reply within two working days."
          />
          <p className="mt-6 text-muted">karthicksolai28114@gmail.com</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <FormField id="name" label="Name" error={errors.name}>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={inputClass}
            />
          </FormField>

          <FormField id="email" label="Email" error={errors.email}>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={inputClass}
            />
          </FormField>

          <FormField id="message" label="Message" error={errors.message}>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={values.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={inputClass}
            />
          </FormField>

          <Button type="submit" disabled={status === "sending"} className="w-full sm:w-auto">
            {status === "sending" ? "Sending..." : "Send message"}
          </Button>

          {status === "success" && (
            <p role="status" className="rounded-xl bg-accent/20 p-4 font-medium">
              Message sent. Thanks for reaching out, we will reply soon.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="rounded-xl bg-red-500/10 p-4 font-medium text-red-700 dark:text-red-300">
              Could not send your message. Please try again in a minute.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
