/* eslint-disable react/no-unescaped-entities */
import { IntLink, ExtLink } from "./SeoLinks";
import EMICalculator from "./Emicalculator";
import DownloadCostSheetActions from "./DownloadCostSheetActions";

const priceData = [
  { type: "2 BHK",        size: "1,240– 1,300 sq. ft.",    price: "₹ 1.67 Cr*Onwards" },
  { type: "3 BHK",        size: "1,600 – 2,000 sq. ft.",  price: "₹ 2.13 Cr*Onwards" },
  { type: "4 BHK",  size: "2,300 – 2,600 sq. ft.",  price: "₹ 2.93 Cr*Onwards" },
];

export default function PriceListSection() {

  return (
    <section
      id="price-table"
      aria-labelledby="price-list-heading"
      className="w-full bg-white pt-14 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">

        <h2
          id="price-list-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Configuration and Price
        </h2>

        <div className="w-full h-px bg-gray-200 mb-5" />
        <div className="space-y-6 text-gray-800">
  <p>
    People looking for <strong>luxurious flats in East Bengaluru</strong> should consider <IntLink href="/price">My Home Anandam&#39;s pricing</IntLink>.
    The project will have <strong>2, 3 and 4 BHK homes</strong>. Prices will depend on apartment size, location in the
    tower, floor level, view, and the payment plan chosen.
  </p>

  <p>
    Since the project, <strong>My Home Codename Anandam</strong>, is still in its early stages, buyers should
    distinguish between estimated prices on real estate websites and prices confirmed by the
    producer. Listing prices don&#39;t follow a regular pattern. Because of this, use the numbers below only
    as rough suggestions, not as a firm offer.
  </p>
</div>

        <div className="flex flex-col lg:flex-row gap-0 mt-6">

<div className="flex-1 overflow-x-auto">
  <table
    className="responsive-table block sm:table w-full text-sm md:text-base"
    role="table"
    aria-label="Apartment types and pricing"
  >
    <thead>
      <tr className="border bg-primary text-white border-gray-200">
        <th className="py-1 px-2 font-bold text-center w-1/4">Unit Type</th>
        <th className="py-1 px-2 font-bold text-center w-1/3">Size</th>
        <th className="py-1 px-2 font-bold text-center w-1/3">Price</th>
      </tr>
    </thead>
    <tbody>
      {priceData.map((row, i) => (
        <tr
          key={i}
          className="border-b border-gray-300 hover:bg-gray-50 transition"
        >
          <td className="py-2 px-2 text-center text-black">{row.type}</td>
          <td className="py-2 px-2 text-center text-black">{row.size}</td>
          <td className="py-2 px-2 text-center font-medium text-primary">
            {row.price}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
          <div className="px-4 md:px-0">
            <img 
            className="w-full"
            loading="lazy"
            src="/images/costing-details.webp" alt="My Home Anandam cost sheet and price details" width={320} height={174} />
            <DownloadCostSheetActions/>
          </div>

        </div>
        <div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">Additional Charges to Include in the Budget</h3>

  <p>
    The starting price is only one part of the total cost. Before paying a <a href="https://www.myhomeanandam.in/how-much-is-the-booking-amount" className="text-blue-800 font-bold">booking deposit</a>, buyers should ask for a full cost sheet listing all applicable fees.
  </p>

  <table className="responsive-table block sm:table w-full border-collapse border border-gray-300 text-left">
    <thead>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Cost Component</th>
        <th className="border border-gray-300 px-4 py-2">What Buyers Should Check</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Base Apartment Price</td>
        <td className="border border-gray-300 px-4 py-2">Price of the selected unit and the area used for calculation</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Preferential Location Charges</td>
        <td className="border border-gray-300 px-4 py-2">Additional charges for specific floors, views or locations, if applicable</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Parking Charges</td>
        <td className="border border-gray-300 px-4 py-2">Number of parking spaces included and any additional cost</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Clubhouse or Amenity Charges</td>
        <td className="border border-gray-300 px-4 py-2">Whether any separate charge applies</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Maintenance Deposit</td>
        <td className="border border-gray-300 px-4 py-2">Advance maintenance payments and the period covered</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Infrastructure Charges</td>
        <td className="border border-gray-300 px-4 py-2">Charges for common facilities or development work, if applicable</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2"><ExtLink href="https://cbic-gst.gov.in/">GST</ExtLink></td>
        <td className="border border-gray-300 px-4 py-2">Applicability based on the project's legal and construction status</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Stamp Duty</td>
        <td className="border border-gray-300 px-4 py-2">Applicable charges under Karnataka rules</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2"><ExtLink href="https://kaveri.karnataka.gov.in/">Registration Fee</ExtLink></td>
        <td className="border border-gray-300 px-4 py-2">Government registration charges</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Other Deposits</td>
        <td className="border border-gray-300 px-4 py-2">Utility, corpus or other applicable payments</td>
      </tr>
    </tbody>
  </table>

  <h3 className="text-xl font-bold">Cost Sheet, Payment Plan and Offers</h3>

  <p>
    A <strong><a href="https://www.myhomeanandam.in/cost-sheet" className="text-blue-800">My Home Anandam cost sheet</a></strong> should list the apartment's base price, any extra fees or taxes, and the total amount due. Ask for a cost sheet linked to the exact unit, rather than guessing at the price.
  </p>

  <p>
    The payment plan is also very important. It should spell out when payments are due, which construction or contract milestones trigger payments, and how the deposit works with the total price of the house. Any special offer should be written down, along with the conditions and time frame for which it is valid.
  </p>

  <p>
    People buying shouldn't base their decisions on verbal promises of discounts or future value growth. A written offer makes the real price and deal terms easier to understand.
  </p>

  <h3 className="text-xl font-bold">Indicative Payment Plan</h3>

  <p>
    The indicative payment schedule is linked to booking, agreement, construction and possession milestones. Buyers should confirm the exact dates and trigger events in the developer's latest payment plan.
  </p>

  <table className="responsive-table block sm:table w-full border-collapse border border-gray-300 text-left">
    <thead>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Payment Milestone</th>
        <th className="border border-gray-300 px-4 py-2">Indicative Amount</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="border border-gray-300 px-4 py-2">At Booking</td>
        <td className="border border-gray-300 px-4 py-2">10%</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">At Agreement for Sale</td>
        <td className="border border-gray-300 px-4 py-2">10%</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">During Construction</td>
        <td className="border border-gray-300 px-4 py-2">75%</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Before Possession</td>
        <td className="border border-gray-300 px-4 py-2">5%</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2 font-semibold">Total</td>
        <td className="border border-gray-300 px-4 py-2 font-semibold">100%</td>
      </tr>
    </tbody>
  </table>

  <h3 className="text-xl font-bold">GST, Stamp Duty and Registration</h3>

  <p>
    <a href="https://www.myhomeanandam.in/gst-stamp-duty-and-registration-charges" className="text-blue-800">GST, stamp duty and registration</a> are separate from the apartment price. The applicable GST depends on the project's construction status and the unit's eligibility. For under-construction residential apartments, the commonly applicable rates are <strong>1% for eligible affordable housing</strong> and <strong>5% for other residential apartments</strong>. Affordable housing eligibility generally requires the apartment value to remain within ₹45 lakh and the carpet area within 60 sq. metres in Bengaluru. A qualifying completed apartment sold after the applicable completion or occupation requirement is generally <strong>0% GST</strong>.
  </p>

  <p>
    In urban Bengaluru, the commonly reported stamp duty and registration structure is approximately <strong>7.6%</strong>: 5% basic stamp duty, 0.5% cess, 0.1% local surcharge and a 2% registration fee. The registration fee increased from 1% to 2% from <strong>31 August 2025</strong>. The exact surcharge and rate should be confirmed with the jurisdictional Sub-Registrar because local-body limits can change the calculation.
  </p>

  <table className="responsive-table block sm:table w-full border-collapse border border-gray-300 text-left">
    <thead>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Illustrative ₹2 Crore Apartment</th>
        <th className="border border-gray-300 px-4 py-2">Under-Construction</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Agreement Value</td>
        <td className="border border-gray-300 px-4 py-2">₹2,00,00,000</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">GST at 5%</td>
        <td className="border border-gray-300 px-4 py-2">₹10,00,000</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Stamp Duty, Cess &amp; Surcharge (5.6%)</td>
        <td className="border border-gray-300 px-4 py-2">₹11,20,000</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Registration Fee (2%)</td>
        <td className="border border-gray-300 px-4 py-2">₹4,00,000</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2 font-semibold">Illustrative Total Cost</td>
        <td className="border border-gray-300 px-4 py-2 font-semibold">₹2,25,20,000</td>
      </tr>
    </tbody>
  </table>

  <p>
    This example assumes a ₹2 crore taxable agreement value and urban Bengaluru's commonly reported 7.6% registration structure. Actual GST, stamp duty and registration amounts may differ based on the taxable value, government valuation, project status and prevailing rules.
  </p>

  <p>
    For a qualifying completed apartment with 0% GST, the same ₹2 crore agreement value would have an illustrative stamp duty and registration amount of <strong>₹15.20 lakh</strong>, bringing the illustrative total to <strong>₹2.152 crore</strong>.
  </p>

  <p>
    <strong>Before you book, you should pay attention to the following:</strong>
  </p>

  <ol className="list-decimal space-y-2 pl-6">
    <li>Check what the <IntLink href="/floor-plan">carpet area and super built-up area</IntLink> of the apartment are.</li>
    <li>Get the most up-to-date list of prices broken down by unit.</li>
    <li>Look at the booking fee and the rules for cancelling.</li>
    <li>Know when the payments are due and what the late payment fees are.</li>
    <li>Confirm GST, stamp duty, registration and any local surcharge using the final agreement value and current government rules.</li>
    <li>Ask for specifics about the ownership plan and any rules that apply to delays.</li>
    <li>Check to see if the project is registered with RERA before you buy it.</li>
  </ol>
</div>
      </div>
    </section>
  );
}