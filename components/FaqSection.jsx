/* eslint-disable react/no-unescaped-entities */
import { IntLink, ExtLink } from "./SeoLinks";
export default function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full bg-white py-14 px-4 border-t border-gray-100"
    >
      <div className="max-w-4xl mx-auto">
        <h2
          id="faq-heading"
          className="text-2xl font-semibold text-gray-900 text-center mb-3"
        >
          Frequently Asked Questions
        </h2>
        <div className="w-full h-px bg-gray-200 mb-6" />
        <div className="space-y-6 text-gray-800 ">
  <h3 className="text-xl font-bold">What is the entire project area of My Home Anandam Whitefield?</h3>
  <p>
    The project covers <strong>52 acres</strong>, with approximately <IntLink href="/master-plan">80% open space</IntLink>.
  </p>

  <h3 className="text-xl font-bold">How many towers and flats are there at My Home Anandam Whitefield?</h3>
  <p>
    The project has <strong>8 towers</strong> with approximately <strong>1,840 homes</strong>. Each tower offers 4 or 6 apartments per floor.
  </p>

  <h3 className="text-xl font-bold">What is the current project status?</h3>
  <p>
    <strong>My Home Anandam</strong> is a pre-launch apartment project. Possession details are coming soon.
  </p>

  <h3 className="text-xl font-bold">What is the RERA status for My Home Anandam Whitefield?</h3>
  <p>
    <strong>Karnataka RERA</strong> approval has been applied for. Buyers should verify the current registration status on the official Karnataka RERA portal before making any payment.
  </p>

  <h3 className="text-xl font-bold">How can I get the most recent brochure for My Home Anandam Whitefield?</h3>
  <p>
    You may get the most recent brochure by completing the inquiry form on this website or by contacting our adviser directly for project information, <IntLink href="/price">pricing</IntLink>, and site visit scheduling.
  </p>
</div>
      </div>
    </section>
  );
}