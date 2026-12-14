/* eslint-disable react/no-unescaped-entities */
"use client";
import {
  FaBuilding,
  FaRupeeSign,
  FaVectorSquare,
  FaDoorOpen,
  FaLayerGroup,
  FaCity,
  FaHelmetSafety,
  FaCertificate,
  FaCalendarDay,
} from "react-icons/fa6";
import { MdApartment } from "react-icons/md";
import { ExtLink, IntLink } from "./SeoLinks";

const highlights = [
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Project Type",
    value: "Apartment",
  },
  {
    icon: <FaRupeeSign className="text-3xl text-primary" />,
    label: "Starting Price",
    value: "₹ 1.67 Cr*Onwards",
  },
  {
    icon: <MdApartment className="text-3xl text-primary" />,
    label: "Unit Type",
    value: "2, 3 & 4 BHK",
  },
  {
    icon: <FaVectorSquare className="text-3xl text-primary" />,
    label: "Unit Sizes",
    value: "1200 to 2600 sq. ft.",
  },
  {
    icon: <FaDoorOpen className="text-3xl text-primary" />,
    label: "Project Status",
    value: "Pre Launch",
  },
  {
    icon: <FaLayerGroup className="text-3xl text-primary" />,
    label: "Land Area",
    value: "52 Acres",
  },
  {
    icon: <FaCity className="text-3xl text-primary" />,
    label: "Total Units",
    value: "1,840 Units",
  },
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "Floor Structure",
    value: "3B + G + 38 to 48",
  },
  {
    icon: <FaBuilding className="text-3xl text-primary" />,
    label: "No Of Towers",
    value: "8 Towers",
  },
  {
    icon: <FaHelmetSafety className="text-3xl text-primary" />,
    label: "Builder",
    value: "MY HOME GROUP",
  },
  {
    icon: <FaCalendarDay className="text-3xl text-primary" />,
    label: "Possession",
    value: "Coming Soon",
  },
  {
    icon: <FaCertificate className="text-3xl text-primary" />,
    label: "Approvals",
    value: "RERA Applied",
  }
];

export default function ProjectHighlights() {
  return (
    <section
      id="project-highlights"
      aria-labelledby="highlights-heading"
      className="w-full bg-white pt-8 px-4 md:px-0"
    >
      <h2
          id="price-list-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          My Home Anandam Overview
        </h2>

        <div className="w-full h-px bg-gray-200 mb-5" />
      <div className="max-w-5xl mx-auto">
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          aria-label="My Home Anandam project highlights"
        >
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl px-1 sm:px-5 py-3 sm:py-5 flex items-start gap-1 sm:gap-4 hover:shadow-sm transition-shadow duration-300"
            >
              <div aria-hidden="true" className="mt-1 flex-shrink-0">
                {item.icon}
              </div>

              <div>
                <p className="text-sm text-gray-500 leading-tight mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-gray-800 leading-snug">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-6 text-gray-800 mt-6">
  <h2 className="text-2xl font-bold text-center">My Home Anandam: Explore Premium Apartments in East Bengaluru</h2>

  <p>
    <a href="https://www.myhomeanandam.in" className="text-blue-800"><strong>My Home Anandam</strong></a> is a landmark residential development by the reputable <strong><a href="https://www.myhomeanandam.in/my-home-group" className="text-blue-800">My Home Group</a></strong>. This apartment project is being built on <strong><a href="https://www.myhomeanandam.in/whitefield" className="text-blue-800">Whitefield</a> <a href="https://www.myhomeanandam.in/hoskote" className="text-blue-800">Hoskote</a> Main Road, East Bengaluru</strong>.
    The project proposes approximately <strong>1,840 homes</strong> in <strong>2, 3 and 4 BHK configurations</strong>, with 4 or 6 apartments on each floor.
  </p>

  <p>
    This development is one of Whitefield&#39;s most exciting residential projects. It aims to offer residents
    a peaceful place to live while keeping them connected to major employment hubs like Whitefield, <ExtLink href="https://en.wikipedia.org/wiki/International_Tech_Park,_Bangalore">ITPL</ExtLink>, Old Madras Road, and <ExtLink href="https://en.wikipedia.org/wiki/Krishnarajapuram">KR Puram</ExtLink>. It&#39;s close to major transportation routes, schools,
    hospitals, and shopping centres, making it a good choice for families, professionals, and real
    estate investors.
  </p>

  <p>
    My Home Group is bringing a premium apartment community to <strong>Whitefield–Hoskote Main Road, East
    Bengaluru</strong>. It <a href="https://www.myhomeanandam.in/offers" className="text-blue-800 font-bold">offers</a> 2, 3 and 4 BHK homes across <strong>52 acres</strong>, with
    <strong>80% open space</strong> and a 50,000 sq. ft. clubhouse.
  </p>

  <p>
    These <strong>apartments on the Whitefield–Hoskote corridor</strong> are ideal for people who want a modern lifestyle with great <b><a href="https://www.myhomeanandam.in/connectivity" className="text-blue-800">connectivity</a></b>. From this spot, it&#39;s easy to reach major IT parks, top schools, hospitals, and shopping
    malls. My Home Group has a history of building high-quality homes, and this new start is a great
    chance to own a home in one of Bengaluru&#39;s fastest-growing areas. You can plan your future in a
    community that was built with the future in mind. Possession details are coming soon.
  </p>

  <h2 className="text-2xl font-bold">Project at a Glance</h2>
  <table className="responsive-table block sm:table w-full border-collapse border border-gray-300 text-left">
    <tbody>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Project type</th>
        <td className="border border-gray-300 px-4 py-2">Apartment</td>
      </tr>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Location</th>
        <td className="border border-gray-300 px-4 py-2">Whitefield–Hoskote Main Road, East Bengaluru</td>
      </tr>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Developer</th>
        <td className="border border-gray-300 px-4 py-2">My Home Group</td>
      </tr>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Project area</th>
        <td className="border border-gray-300 px-4 py-2">52 Acres</td>
      </tr>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Open space</th>
        <td className="border border-gray-300 px-4 py-2">80%</td>
      </tr>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Towers</th>
        <td className="border border-gray-300 px-4 py-2">8 towers of 38 to 44 storeys</td>
      </tr>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Floor structure</th>
        <td className="border border-gray-300 px-4 py-2">3B + G + 38 to 48</td>
      </tr>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Total homes</th>
        <td className="border border-gray-300 px-4 py-2">Approximately 1,840</td>
      </tr>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Configurations</th>
        <td className="border border-gray-300 px-4 py-2">2, 3 &amp; 4 BHK Apartments</td>
      </tr>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Car parking</th>
        <td className="border border-gray-300 px-4 py-2">1,636 spaces proposed</td>
      </tr>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Status</th>
        <td className="border border-gray-300 px-4 py-2">Pre Launch</td>
      </tr>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Approval</th>
        <td className="border border-gray-300 px-4 py-2">RERA Applied</td>
      </tr>
      <tr>
        <th className="border border-gray-300 px-4 py-2">RERA status</th>
        <td className="border border-gray-300 px-4 py-2">RERA Applied</td>
      </tr>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Possession</th>
        <td className="border border-gray-300 px-4 py-2">Coming Soon</td>
      </tr>
    </tbody>
  </table>

  <p>
    The above graphs show the progress as it is shown in the project details right now. Before
    deciding to buy, compare the accepted plans and official project papers with the final tower counts,
    building heights, unit areas, facility counts, and other details.
  </p>

  <p>
    <strong>My Home Anandam</strong> is also designed to be easy to walk around, with limited space for cars on the
    platform level. This method can help keep neighborhood leisure places away from normal traffic
    and make more room for walks, playing outside, and getting to know each other.
  </p>

  <h3 className="text-xl font-bold">Unit Sizes</h3>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <strong>2 BHK:</strong> 1,240– 1,300 sq. ft.
    </li>
    <li>
      <strong>3 BHK:</strong> 1,600 – 2,000 sq. ft.
    </li>
    <li>
      <strong>4 BHK:</strong> 2,300 – 2,600 sq. ft.
    </li>
  </ul>
</div>

<div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">USPs: Why should you buy an apartment in My Home Anandam?</h3>

  <p>
    <strong>My Home Anandam Whitefield</strong> is one of the upcoming premium apartment developments in East Bangalore, planned along Whitefield–Hoskote Main Road. Spread across 52 acres, the project features high-rise residential towers, spacious apartments, extensive open spaces, and modern lifestyle amenities.
  </p>

  <ul className="list-disc space-y-4 pl-6">
    <li>
      <strong>52-acre master plan:</strong> The project is spread across 52 acres and features 8 residential towers with approximately 1,840 apartments, creating a large residential community with thoughtfully planned spaces.
    </li>
    <li>
      <strong>80% open spaces:</strong> Around 80% of the development is dedicated to open areas, providing landscaped surroundings, outdoor spaces, and a more spacious living environment.
    </li>
    <li>
      <strong>High-rise residential towers:</strong> The project features 8 towers with 38 to 44 storeys, offering elevated homes with open views and a distinctive skyline along the Whitefield–Hoskote corridor.
    </li>
    <li>
      <strong>Only 4 or 6 homes per floor:</strong> Each tower is planned with 4 or 6 apartments per floor, providing organised floor layouts and comfortable access to individual homes.
    </li>
    <li>
      <strong>Spacious 2, 3 &amp; 4 BHK apartments:</strong> Choose from thoughtfully planned 2, 3, and 4 BHK homes ranging from 1,200 to 2,600 sq. ft., suitable for different family sizes and lifestyle preferences.
    </li>
    <li>
      <strong>50,000 sq. ft. grand clubhouse:</strong> A dedicated clubhouse with more than 40 indoor and outdoor amenities is planned, offering spaces for fitness, recreation, relaxation, and social activities.
    </li>
    <li>
      <strong>Lifestyle amenities for all age groups:</strong> The development is planned with a range of indoor and outdoor recreational facilities to support fitness, leisure, entertainment, and everyday community living.
    </li>
    <li>
      <strong>Well-designed apartment layouts:</strong> Each home is planned to provide functional living spaces, comfortable bedrooms, and practical layouts that support modern family requirements.
    </li>
    <li>
      <strong>The "My Home Group" trust:</strong> Developed by My Home Group, the project benefits from the developer's experience in the real estate sector, giving homebuyers an opportunity to invest in a residential development from an established brand.
    </li>
    <li>
      <strong>Strong growth potential:</strong> Located on Whitefield–Hoskote Main Road in East Bangalore, the project offers access to the evolving residential corridor around Whitefield and Hoskote, making it an attractive location for future residential growth.
    </li>
  </ul>
</div>
<div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">RERA</h3>

  <p>
    <strong><a href="https://www.myhomeanandam.in/rera" className="text-blue-800">My Home Anandam RERA</a></strong> registration is currently applied for under the Karnataka Real Estate Regulatory Authority (K-RERA). The project is in the pre-launch stage, and the official RERA registration number and approval details are awaited. Buyers should verify the RERA registration, approved project documents, and applicable legal details before making a booking or financial commitment.
  </p>
</div>
<div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">Reviews</h3>

  <p>
    <strong><a href="https://www.myhomeanandam.in/reviews" className="text-blue-800">My Home Anandam Reviews</a></strong> will provide homebuyers with insights into the project's location, apartment configurations, planned amenities, and overall development by My Home Group. As the project is currently in the pre-launch stage, verified buyer reviews and ratings are not yet available. Prospective buyers can evaluate the 52-acre master plan, spacious floor plans, 80% open spaces, and proposed clubhouse facilities before making a purchase decision.
  </p>
</div>
<div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">Brochure</h3>

  <p>
    The <a href="https://www.sattvaangane.in/brochure/" title="Sattva Aangane Brochure" className="text-blue-800"><strong>Sattva Aangane Brochure</strong></a> offers a complete project overview, including detailed floor plans, master layout, clubhouse specifications, and pricing. Interested buyers can download the official brochure PDF directly from this website.
  </p>
</div>
<div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">Payment Plan</h3>

  <p>
    <strong><a href="https://www.myhomeanandam.in/payment-plan" className="text-blue-800">My Home Anandam Payment Plan</a></strong> follows a construction-linked payment structure designed to make the home-buying process convenient and manageable for buyers. The payment schedule is divided into booking, agreement, construction, and possession milestones:
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>10%</strong> – at booking</li>
    <li><strong>10%</strong> – at Agreement for Sale</li>
    <li><strong>75%</strong> – during construction</li>
    <li><strong>5%</strong> – before possession</li>
  </ul>

  <p>
    <strong>Total: 100%</strong>
  </p>

  <p>
    The payment structure allows buyers to distribute the apartment cost across different stages of project development. Refer to the Price &amp; Payment Plan section below for apartment prices and payment details.
  </p>
</div>
<div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">EOI (Expression of Interest)</h3>

  <p>
    The My Home Anandam EOI (Expression of Interest) process allows interested homebuyers to register their interest in the upcoming project during its pre-launch phase. Buyers can submit an EOI amount to express their purchase interest, subject to the developer's booking process and applicable terms and conditions.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li><strong>EOI Amount:</strong> ₹5 Lakhs (Refundable, subject to applicable terms and conditions).</li>
  </ul>

  <p>
    The EOI amount is refundable as per the developer's applicable terms and conditions. Final booking, allotment, and payment procedures will be communicated by the developer.
  </p>
</div>
<div className="space-y-6 text-gray-800 mt-6">
  <h3 className="text-xl font-bold">About the Builder</h3>

  <p>
    <strong>My Home Group</strong> is an established real estate and construction company founded in 1981 by Dr. Rameswar Rao Jupally, with its headquarters in Hyderabad. Over the years, the group has built a strong presence in the Indian real estate sector through its residential and construction developments. Its construction division has successfully delivered more than 27 landmark gated communities. My Home Anandam marks the group's first residential project in Bengaluru, expanding its presence into the city's growing property market.
  </p>
</div>
      </div>
    </section>
  );
}
