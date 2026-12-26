import { Label } from "../components/marketing/Content";
import { ContactForm } from "./ContactForm";

export const metadata = { title: "Contact" };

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
          <Label>KinesisIQ Inc.</Label>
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
