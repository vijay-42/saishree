import { PageHero } from "@/components/common/PageHero";
import { links, site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Privacy Policy | Sai Shree Hotel Shirdi",
  description: "How Sai Shree Hotel collects, uses and protects personal information shared through this website.",
  path: "/privacy-policy",
  noindex: true,
});

// TODO(legal): have this policy reviewed against India's Digital Personal Data
// Protection Act, 2023 and the final hosting / form / analytics setup.
const LAST_UPDATED = "31 October 2026";

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" crumbs={[{ name: "Privacy Policy", path: "/privacy-policy" }]} intro={<p>Last updated: {LAST_UPDATED}</p>} />
      <section className="section">
        <div className="container-luxe">
          <div className="prose-luxe max-w-3xl">
            <p>
              This policy explains how {site.name}, a unit of {site.operator} (“we”, “us”), handles personal information
              you share through {site.url.replace("https://", "")}.
            </p>

            <h2>Information we collect</h2>
            <ul>
              <li>
                <strong>Enquiry form:</strong> your name, mobile number, email address, travel dates, number of guests and
                rooms, and any requirements you choose to share.
              </li>
              <li>
                <strong>WhatsApp, phone and email:</strong> the details you share with us when you contact us directly.
              </li>
              <li>
                <strong>Analytics (only if you accept cookies):</strong> anonymous usage information such as pages
                visited, device type and approximate location, collected by Google Analytics.
              </li>
            </ul>

            <h2>How we use it</h2>
            <p>
              We use your information only to respond to your enquiry, arrange and manage your stay, and improve our
              website. We do not sell your personal information or share it for third-party marketing.
            </p>

            <h2>Service providers</h2>
            <p>
              Enquiry form submissions are delivered to our inbox by a third-party form service. WhatsApp messages are
              handled by WhatsApp (Meta). Website analytics, if accepted, are processed by Google. These providers process
              data under their own privacy policies.
            </p>

            <h2>Cookies</h2>
            <p>
              The website works without cookies. Analytics cookies are set only if you choose “Accept” in the cookie
              notice. The map on our location pages loads from Google only when you click “Show map”.
            </p>

            <h2>How long we keep it</h2>
            <p>
              We keep enquiry details only as long as needed to respond to you and manage any booking, and as required by
              law.
            </p>

            <h2>Your choices</h2>
            <p>
              You may ask us to access, correct or delete the personal information we hold about you, or withdraw your
              consent, by emailing <a href={links.mailto}>{site.email}</a> or calling {site.phone.display}.
            </p>

            <h2>Contact</h2>
            <p>
              {site.name}, {site.address.streetAddress}, {site.address.locality}, {site.address.region}{" "}
              {site.address.postalCode}. Email: <a href={links.mailto}>{site.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
