"use client";

import { useState } from "react";

import { Arrow } from "@/components/icons";
import SentMark from "@/components/sent-mark";
import { FIELD_LIMITS } from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot — humans never see or fill this
  const [status, setStatus] = useState<Status>("idle");
  const sending = status === "sending";
  const sent = status === "sent";

  async function sendEmail(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending || sent) return;
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website }),
      });
      const data: unknown = await res.json().catch(() => ({}));
      const ok =
        res.ok &&
        typeof data === "object" &&
        data !== null &&
        (data as { ok?: boolean }).ok === true;

      if (ok) {
        setStatus("sent");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={sendEmail}
      onChange={() => {
        if (sent) setStatus("idle");
      }}
      id="contact-form"
      className="contact__form"
    >
      <label htmlFor="name">Name</label>
      <input
        type="text"
        name="name"
        id="name"
        autoComplete="name"
        maxLength={FIELD_LIMITS.name}
        value={name}
        readOnly={sending}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <label htmlFor="email">Email</label>
      <input
        type="email"
        name="email"
        id="email"
        autoComplete="email"
        maxLength={FIELD_LIMITS.email}
        value={email}
        readOnly={sending}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <label htmlFor="subject">
        Subject <span>Optional</span>
      </label>
      <input
        type="text"
        name="subject"
        id="subject"
        maxLength={FIELD_LIMITS.subject}
        value={subject}
        readOnly={sending}
        onChange={(e) => setSubject(e.target.value)}
      />
      <label htmlFor="message">Message</label>
      <textarea
        name="message"
        id="message"
        maxLength={FIELD_LIMITS.message}
        value={message}
        readOnly={sending}
        onChange={(e) => setMessage(e.target.value)}
        required
      ></textarea>
      <div
        style={{
          position: "absolute",
          left: "-9999px",
          top: "auto",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
        aria-hidden="true"
      >
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <button
        type="submit"
        className="button"
        disabled={sending || sent}
        data-sent={sent}
      >
        {sending ? "Sending…" : sent ? "Message sent" : "Send message"}
        {sent ? <SentMark /> : <Arrow direction="up-right" />}
      </button>
      <p
        className={
          status === "error"
            ? "contact__status contact__status--error"
            : "contact__status"
        }
        role="status"
      >
        {status === "sent" && "Thanks for writing. Your message is on its way."}
        {status === "error" && (
          <>
            Your message didn’t send. Please try again or email me at{" "}
            <a className="inline-link" href="mailto:mountainsounds15@gmail.com">
              mountainsounds15@gmail.com
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
