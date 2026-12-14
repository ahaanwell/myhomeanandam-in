import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa";

const phone = "+918317452005";
const whatsappLink =
  "https://wa.me/+918317452005?text=Hi!%20I%27m%20Interested%20In%20My%20Home%20Anandam%20Please%20Share%20Details.";

export default function ContactPage() {
  return (
    <main className="w-full bg-white">
      <PageHero title="Contact" />

      <div className="max-w-5xl mx-auto px-4 md:px-0 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-2">
          Contact My Home Anandam
        </h1>
        <div className="w-full h-px bg-gray-200 mb-6" />

        <div className="space-y-6 text-gray-800">
          <p>
            For <strong><a href="https://www.myhomeanandam.in/" className="text-blue-800">
              My Home Anandam
            </a></strong> project information, apartment prices, floor plans, site visits, brochure requests or payment-plan details, contact our project advisory team. We can help you understand the available configurations and request the latest official information.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Project Contact Details</h2>

              <div className="space-y-4">
                <a
                  href={`tel:${phone}`}
                  className="flex items-center gap-3 text-gray-800 hover:text-primary"
                >
                  <FaPhone className="text-primary text-xl" />
                  <span>
                    <span className="block text-sm text-gray-500">Call Us</span>
                    <strong>+91 83174 52005</strong>
                  </span>
                </a>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-800 hover:text-primary"
                >
                  <FaWhatsapp className="text-green-600 text-xl" />
                  <span>
                    <span className="block text-sm text-gray-500">WhatsApp</span>
                    <strong>Chat with a project advisor</strong>
                  </span>
                </a>

                <a
                  href="mailto:info@searchmyspace.in"
                  className="flex items-center gap-3 text-gray-800 hover:text-primary"
                >
                  <FaEnvelope className="text-primary text-xl" />
                  <span>
                    <span className="block text-sm text-gray-500">Email</span>
                    <strong>info@searchmyspace.in</strong>
                  </span>
                </a>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3">Project Location</h2>
                <p>
                  <strong>Whitefield–Hoskote Main Road, East Bengaluru, Karnataka</strong>
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-3">What You Can Request</h2>
                <ul className="list-disc space-y-2 pl-6">
                  <li>Latest price list and cost sheet</li>
                  <li>2, 3 and 4 BHK floor plans</li>
                  <li>Master plan and project brochure</li>
                  <li>Payment plan and booking details</li>
                  <li>Site visit appointment</li>
                  <li>RERA and approval status updates</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-center">
              <LeadForm />
            </div>
          </div>

          <h2 className="text-2xl font-bold">Before You Contact Us</h2>
          <p>
            My Home Anandam is currently in the pre-launch stage. Prices, availability, approvals and possession details may change. Please confirm all project facts, statutory charges and transaction terms from the latest official documents before making a booking or payment.
          </p>

          <p className="text-sm text-gray-600">
            By submitting the enquiry form, you consent to being contacted by phone, SMS, WhatsApp or email regarding My Home Anandam and relevant real estate information.
          </p>
        </div>
      </div>
    </main>
  );
}
