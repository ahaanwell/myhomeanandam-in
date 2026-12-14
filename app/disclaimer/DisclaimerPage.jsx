import PageHero from "@/components/PageHero";
import { CurrentDate } from "@/lib/utils";

export default function DisclaimerPage() {
  return (
    <main className="w-full bg-white">
      <PageHero title="Disclaimer" />

      <div className="max-w-5xl mx-auto px-4 md:px-0 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-2">
          Disclaimer
        </h1>
        <div className="w-full h-px bg-gray-200 mb-6" />

        <div className="space-y-6 text-gray-800">
          <p>
            This website is an independent informational portal and is not the official website of <strong><a href="https://www.myhomeanandam.in/" className="text-blue-800">
              My Home Anandam
            </a></strong> or My Home Group. The information provided here is intended only to help prospective buyers understand the project and should not be treated as a legal, financial or binding offer.
          </p>

          <h2 className="text-2xl font-bold">Project Information</h2>
          <p>
            Project details, including configurations, unit sizes, land area, tower counts, floor counts, amenities, specifications, approvals, possession timelines and other information, are based on currently available project information and may change. Buyers should verify all details against the latest official brochures, sanctioned plans, agreements and approved documents released by the developer.
          </p>

          <h2 className="text-2xl font-bold">Prices and Payment Information</h2>
          <p>
            Prices, payment schedules, offers, discounts and cost estimates displayed on this website are indicative and subject to change without prior notice. They do not constitute a quotation or commitment from the developer. The final price and all applicable charges must be confirmed from the current official cost sheet and agreement for sale.
          </p>
          <p>
            GST, stamp duty, registration, floor-rise charges, preferential location charges, maintenance deposits, utility charges and other fees are subject to prevailing laws, government valuations, project status and the developer&#39;s final terms.
          </p>

          <h2 className="text-2xl font-bold">Images and Visual Content</h2>
          <p>
            Images, photographs, videos, floor plans, master plans, architectural visualisations and other graphics shown on this website are for representational purposes only. They may be artistic impressions, sample layouts or illustrative visuals and may not accurately represent the actual project, materials, finishes, views or facilities.
          </p>

          <h2 className="text-2xl font-bold">Approvals and RERA Information</h2>
          <p>
            RERA status, approvals, registration details and legal information may change during the project lifecycle. Buyers must independently verify the current RERA registration, sanction plans, title documents, approvals and other legal records through the official Karnataka RERA portal and the developer before making any payment or booking.
          </p>

          <h2 className="text-2xl font-bold">No Warranty or Guarantee</h2>
          <p>
            While reasonable efforts are made to keep information accurate and current, this website makes no warranty or guarantee regarding completeness, accuracy, reliability or suitability of any content. No information on this website should be relied upon as a substitute for independent legal, financial, tax or property due diligence.
          </p>

          <h2 className="text-2xl font-bold">Third-Party Information and Links</h2>
          <p>
            This website may refer to third-party sources or contain links to external websites. We do not control or guarantee the accuracy, availability or content of those websites and are not responsible for any loss arising from their use.
          </p>

          <h2 className="text-2xl font-bold">Property and Investment Decisions</h2>
          <p>
            Property purchase and investment decisions involve risk. Buyers should assess their financial capacity, verify the agreement terms, review all charges, inspect the project and seek advice from qualified legal, financial and tax professionals before booking or paying any amount.
          </p>

          <h2 className="text-2xl font-bold">Data and Communication Consent</h2>
          <p>
            By submitting an enquiry, you consent to being contacted by phone, SMS, WhatsApp or email regarding My Home Anandam and relevant real estate information. Your information may be shared with authorised sales representatives or RERA-registered developers for enquiry processing.
          </p>

          <p className="text-sm text-gray-600">
            Last updated: {CurrentDate()}
          </p>
        </div>
      </div>
    </main>
  );
}
