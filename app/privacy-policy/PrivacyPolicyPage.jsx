import PageHero from "@/components/PageHero";
import { CurrentDate } from "@/lib/utils";

export default function PrivacyPolicyPage() {
  return (
    <main className="w-full bg-white">
      <PageHero title="Privacy Policy" />

      <div className="max-w-5xl mx-auto px-4 md:px-0 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-2">
          Privacy Policy
        </h1>
        <div className="w-full h-px bg-gray-200 mb-6" />

        <div className="space-y-6 text-gray-800">
          <p>
            This Privacy Policy explains how <strong><a href="https://www.myhomeanandam.in/" className="text-blue-800">
              My Home Anandam
            </a></strong> collects, uses, stores and protects personal information submitted through this website. By using this website or submitting an enquiry, you acknowledge the practices described below.
          </p>

          <h2 className="text-2xl font-bold">Information We Collect</h2>
          <p>
            We may collect personal information that you voluntarily provide, including your name, email address, phone number, preferred apartment configuration, budget, enquiry message and other details submitted through forms or communication channels.
          </p>
          <p>
            We may also collect limited technical and usage information, such as browser type, device information, IP address, pages visited, date and time of visits, referring URLs and other analytics data to improve website performance and user experience.
          </p>

          <h2 className="text-2xl font-bold">How We Use Your Information</h2>
          <p>
            Your information may be used to respond to enquiries, provide project details, share brochures or pricing information, arrange site visits, communicate about availability and offers, improve our website, analyse visitor behaviour and comply with applicable legal obligations.
          </p>
          <p>
            By submitting your contact details, you consent to receiving calls, SMS messages, WhatsApp messages or emails related to My Home Anandam and other relevant real estate information. You may request that promotional communications stop at any time.
          </p>

          <h2 className="text-2xl font-bold">Sharing Your Information</h2>
          <p>
            We may share your information with authorised sales representatives, RERA-registered developers, marketing partners, service providers and technology platforms that help operate this website or process enquiries. Such parties are expected to use your information only for the purpose for which it was shared.
          </p>
          <p>
            We may also disclose information when required by law, court order, government authority or to protect the rights, safety or property of this website, its users or others.
          </p>

          <h2 className="text-2xl font-bold">Cookies and Analytics</h2>
          <p>
            This website may use cookies, pixels or similar technologies to remember preferences, understand website traffic and improve functionality. You can control cookies through your browser settings, although disabling them may affect certain website features.
          </p>

          <h2 className="text-2xl font-bold">Data Security and Retention</h2>
          <p>
            We use reasonable administrative, technical and organisational measures to protect personal information. However, no internet transmission or electronic storage method is completely secure, and we cannot guarantee absolute security.
          </p>
          <p>
            Personal information is retained only for as long as reasonably necessary to fulfil the purposes described in this policy, meet legal and regulatory requirements, resolve disputes or enforce agreements.
          </p>

          <h2 className="text-2xl font-bold">Your Choices and Rights</h2>
          <p>
            You may request access to, correction of or deletion of your personal information, subject to applicable law and legitimate record-retention requirements. You may also withdraw consent for marketing communications by contacting us using the details below.
          </p>

          <h2 className="text-2xl font-bold">Third-Party Websites</h2>
          <p>
            This website may contain links to third-party websites or services. Their privacy practices are governed by their own policies, and we are not responsible for their content or data-handling practices.
          </p>

          <h2 className="text-2xl font-bold">Updates to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect changes in legal requirements, website functionality or data-processing practices. The most recent version will be published on this page.
          </p>

          <h2 className="text-2xl font-bold">Contact Us</h2>
          <p>
            For questions about this Privacy Policy or to request access, correction or deletion of personal information, please contact us through the enquiry form or the contact details provided on this website.
          </p>

          <p className="text-sm text-gray-600">
            Last updated: {CurrentDate()}
          </p>
        </div>
      </div>
    </main>
  );
}
