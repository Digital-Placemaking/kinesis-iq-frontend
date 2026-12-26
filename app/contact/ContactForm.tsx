"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { submitContactForm } from "../actions/contact";

export function ContactForm({ demo }: { demo: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  if (status === "sent") {
    return (
      <div role="status">
        <h2>
          Thank <em>you.</em>
        </h2>
        <p>Your message has been sent. We’ll be in touch soon.</p>
      </div>
    );
  }
  return (
    <form
      className="kiq-form"
      onSubmit={async (event) => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const value = (field: string) => String(fields.get(field) ?? "").trim();
        setStatus("sending");
        try {
          if (!value("message")) {
            setStatus("error");
            return;
          }
          const message = (demo ? "Demo request\n\n" : "") + value("message");
          const response = await submitContactForm(
            value("name"),
            value("email"),
            message,
          );
          setStatus(response.success ? "sent" : "error");
        } catch {
          setStatus("error");
        }
      }}
    >
      <label>
        Name
        <input
          name="name"
          autoComplete="name"
          required
          maxLength={100}
          pattern=".*\S.*"
        />
      </label>
      <label>
        Business email
        <input
          name="email"
          autoComplete="email"
          type="email"
          required
          maxLength={254}
        />
      </label>
      <label>
        Message
        <textarea
          name="message"
          required
          rows={5}
          maxLength={4000}
          placeholder={
            demo ? "What would you like to see in a demo?" : "How can we help?"
          }
        />
      </label>
      {status === "error" && (
        <p role="alert">
          We couldn’t send your message. Please check your details and try
          again.
        </p>
      )}
      <button className="kiq-button" disabled={status === "sending"}>
        {status === "sending"
          ? "Sending…"
          : demo
            ? "Request a Demo"
            : "Send Message"}{" "}
        <ArrowRight size={17} />
      </button>
    </form>
  );
}
