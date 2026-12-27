import Link from "next/link";
import { ContactForm } from "./ContactForm";
import { publicMetadata } from "@/lib/public-site";

export const metadata = publicMetadata("/contact");

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>;
}) {
  const demo = (await searchParams).interest === "demo";
  return (
    <main id="main" className="kiq kiq-contact">
      <div className="kiq-wrap kiq-section kiq-split kiq-inner">
        <div>
          <h1>
            {demo ? (
              <>
                Request a <em>demo.</em>
              </>
            ) : (
              <>
                Contact <em>KinesisIQ</em>
              </>
            )}
          </h1>
          <p>
            {demo
              ? "Tell us which decisions you’re working on. We’ll tailor a walkthrough of KinesisIQ and Aporia to your team."
              : "Ask about the platform or discuss a project. Tell us which changes you need to anticipate and what data your team uses."}
          </p>
          {demo ? (
            <Link href="/how-it-works#applications" className="kiq-textlink">
              Browse use cases before your demo
            </Link>
          ) : (
            <Link href="/contact?interest=demo" className="kiq-textlink">
              Request a tailored demo
            </Link>
          )}
        </div>
        <ContactForm key={String(demo)} demo={demo} />
      </div>
    </main>
  );
}
