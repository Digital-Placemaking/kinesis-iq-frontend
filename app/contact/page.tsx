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
                Get in <em>touch.</em>
              </>
            )}
          </h1>
          <p>
            {demo
              ? "Tell us which decisions you’re working on. We’ll tailor a walkthrough of KinesisIQ and Aporia to your team."
              : "What changes would you like to spot earlier? Tell us about your organization and the signals you work with."}
          </p>
        </div>
        <ContactForm key={String(demo)} demo={demo} />
      </div>
    </main>
  );
}
