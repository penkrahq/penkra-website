import type { Metadata } from "next";
import { ProductLegalPage } from "../../components/product-legal-page";
import { pageMetadata } from "../../lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Delete your account",
  description: "How to ask Penkra to delete your account and what is deleted.",
  path: "/delete-account",
});

export default function DeleteAccountPage() {
  return (
    <ProductLegalPage
      title="Delete your account"
      description="How to ask Penkra to delete your account and what is deleted."
      effectiveDate="Effective December 9, 2026"
      sections={[
        {
          title: "How to ask",
          body: [
            "In the Penkra iPhone app, open Settings and choose Delete account, then confirm. The app signs you out as soon as Penkra has your request.",
            "Without the app, email privacy@penkra.com from the address on your account and ask us to delete it. We may ask you to confirm it is you.",
          ],
        },
        {
          title: "What happens next",
          body: [
            "We email you to confirm we received the request. We delete your account within 30 days of the request. You can withdraw the request before then by writing to privacy@penkra.com.",
            "We delete your account, its sign-in sessions, your device registry and push notification tokens, and your pairings between iPhones and Macs.",
            "Threads, messages, and files stored on your Mac stay on your Mac. Penkra does not hold copies of them. We may keep limited records where the law or security requires it, such as the record that a deletion request was made.",
          ],
        },
        {
          title: "Questions",
          body: ["Write to privacy@penkra.com."],
        },
      ]}
    />
  );
}
