/**
 * app/actions/contact.ts
 * Server actions for contact form submissions.
 * Handles sending contact form emails via Resend.
 */

"use server";

import { Resend } from "resend";

const TARGET_EMAIL =
  process.env.CONTACT_TO_EMAIL || "sales@digitalplacemaking.ca";

export async function submitContactForm(
  name: string,
  email: string,
  message: string,
): Promise<{ success: boolean; error: string | null }> {
  try {
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not configured");
      return {
        success: false,
        error: "Email service is not configured. Please contact support.",
      };
    }

    if (!name.trim() || !message.trim() || !email.trim()) {
      return { success: false, error: "All fields are required." };
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "KinesisIQ Inc. <onboarding@resend.dev>",
      to: TARGET_EMAIL,
      replyTo: email,
      subject: `New Contact Form Submission from ${name} (${email})`,
      text: `From ${name} <${email}>\n\n${message}`,
    });

    if (error) {
      console.error("Resend error:", error);
      return {
        success: false,
        error: error.message || "Failed to send email",
      };
    }

    return { success: true, error: null };
  } catch (err) {
    console.error("Unexpected error sending email:", err);
    return {
      success: false,
      error: err instanceof Error ? err.message : "An error occurred",
    };
  }
}
