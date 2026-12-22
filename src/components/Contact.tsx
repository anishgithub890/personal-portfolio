"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { contactSchema, type ContactValues } from "@/lib/contact-schema";
import { getContactContent, getFooterContent } from "@/lib/portfolio-content";
import styles from "./portfolio/form.module.css";
import ui from "./portfolio/ui.module.css";

const { errors: errorText, form: text } = getContactContent();
const { email } = getFooterContent().contact;

const fields = [
  { name: "name", type: "text", autoComplete: "name", optional: false, ...text.fields.name },
  { name: "email", type: "email", autoComplete: "email", optional: false, ...text.fields.email },
  { name: "phoneNumber", type: "tel", autoComplete: "tel", optional: true, ...text.fields.phone },
] as const;

async function sendMessage(values: ContactValues): Promise<void> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });
  if (!response.ok) throw new Error(`Contact request failed with status ${response.status}`);
}

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent" | "failed">("idle");
  const successHeading = useRef<HTMLHeadingElement>(null);
  const { register, handleSubmit, reset, setFocus, formState: { errors, isSubmitting } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phoneNumber: "", message: "" },
  });

  useEffect(() => {
    if (status === "sent") successHeading.current?.focus();
  }, [status]);

  function writeAnother() {
    setStatus("idle");
    window.setTimeout(() => setFocus("name"));
  }

  async function onSubmit(values: ContactValues) {
    setStatus("idle");
    try {
      await sendMessage(values);
      reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <section className={styles.sent}>
        <CheckCircle2 size={28} aria-hidden="true" />
        <h2 ref={successHeading} tabIndex={-1}>{text.successMessage}</h2>
        <p>{text.successDescription}</p>
        <button type="button" className={ui.button} onClick={writeAnother}>Send another message</button>
      </section>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate aria-label={text.title}>
      {fields.map(({ name, label, type, autoComplete, optional }) => (
        <div key={name} className={`${styles.field} ${optional ? styles.wide : ""}`}>
          <label htmlFor={name}>{label} {optional && <span>(optional)</span>}</label>
          <input id={name} type={type} autoComplete={autoComplete} aria-invalid={Boolean(errors[name])}
            aria-describedby={errors[name] ? `${name}-error` : undefined} {...register(name)} />
          {errors[name] && <p id={`${name}-error`} className={styles.error}>{errors[name].message}</p>}
        </div>
      ))}
      <div className={`${styles.field} ${styles.wide}`}>
        <label htmlFor="message">{text.fields.message.label}</label>
        <textarea id="message" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} {...register("message")} />
        {errors.message && <p id="message-error" className={styles.error}>{errors.message.message}</p>}
      </div>

      {status === "failed" && (
        <p role="alert" className={`${styles.failure} ${styles.wide}`}>
          {errorText.formSubmission}. Your text is still here, so you can try again or email me at <a href={`mailto:${email}`}>{email}</a>.
        </p>
      )}
      <p className={`${styles.privacy} ${styles.wide}`}>
        Your details are used to respond to your inquiry. Read the <Link href="/privacy" target="_blank">Privacy Policy</Link> before sending.
      </p>
      <div className={styles.wide}>
        <button type="submit" className={ui.primary} disabled={isSubmitting}>
          <Send size={16} aria-hidden="true" /> {isSubmitting ? text.loadingText : text.submitButton}
        </button>
      </div>
    </form>
  );
}
