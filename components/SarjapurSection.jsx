/* eslint-disable react/no-unescaped-entities */
import Image from "next/image";
import { ExtLink } from "./SeoLinks";

export default function SarjapurSection() {
  return (
    <section
      id="sarjapur-section"
      aria-labelledby="sarjapur-section-heading"
      className="w-full bg-white pt-10 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="sarjapur-section-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
            Sarjapur
        </h2>

        <div className="w-full h-px bg-gray-200 mb-6" />
        <div className="space-y-6 text-gray-800">
  <Image
              className="w-full lg:w-1/2 mx-auto"
              src="/images/sarjapur.webp"
              alt="Sarjapur, Bengaluru" 
              title="Sarjapur, Bengaluru"
              width={1200} height={672}
              loading="lazy"
            />
  <p>
    The Bengaluru neighborhood <ExtLink href="https://en.wikipedia.org/wiki/Sarjapur">Sarjapur</ExtLink> is a well-known place for residential and commercial growth. It is close to technology job centers, schools, and new neighborhoods that are being built. People who are looking to buy in East and Southeast Bengaluru often talk about Sarjapur and Konadasapura together, but they are actually two different places with different road connections and neighborhoods.
  </p>

  <p>
    Sarjapur is more useful for buyers considering My Home Anandam as a comparison market than as the project's direct location. <strong>My Home Anandam</strong> is planned for <strong>Konadasapura on the Whitefield–Hoskote Main Road</strong>. Sarjapur is farther south in the Bengaluru urban area.
  </p>

  <p>
    People who want to buy homes in both places do so because they are close to job centers and housing services. The best option for a buyer, though, depends on where they work, how often they move, and which area services they use most.
  </p>

  <h3 className="text-xl font-bold">Residential Development in Sarjapur</h3>

  <p>
    Sarjapur has seen a rise in new homes because of job centers in Southeast Bangalore and nearby technology corridors. Apartments, gated communities, and other housing developments suit professionals, families, and buyers across a range of budgets.
  </p>

  <p>
    Wider links to places like HSR Layout, Bellandur, Marathahalli, and Whitefield are also a plus, though journey times can vary a lot. Infrastructure improvements, road conditions, and traffic control still matter.
  </p>

  <p>
    When buyers are deciding between Sarjapur and Konadasapura, they should look at where each property is located instead of relying on the name of the neighborhood as a whole. Two developments in the same general area can make commuting very different.
  </p>

  <h3 className="text-xl font-bold">Employment Opportunities Around Sarjapur</h3>

  <p>
    Access to job-seeking areas in Southeast Bengaluru is made possible by the wider Sarjapur corridor. In the areas around Outer Ring Road and nearby districts, housing demand is met by technology companies, business parks, and commercial centers.
  </p>

  <p>
    Professionals who work in the south and southeast of the city may be interested in Sarjapur because of this job base. But a buyer who works mostly in Whitefield might prefer a home closer to that work area.
  </p>

  <p>
    So, the buyer should compare My Home Anandam's proposed Konadasapura location to their actual workplace and preferred travel route. During rush hour, the property that looks closest on a map isn't always the easiest to reach.
  </p>

  <h3 className="text-xl font-bold">Schools, Hospitals and Daily Facilities</h3>

  <p>
    Families can easily get to and from Sarjapur and the nearby neighborhoods, which have schools, hospitals, supermarkets, and other useful services.
  </p>

  <p>
    When families consider different properties, they should think about how easy it is to get to schools, hospitals, stores, and other places they need to visit every day. The ease of living in a place and the amount of time spent traveling can both be affected by these services.
  </p>

  <p>
    For Konadasapura, you should do the same checks. Instead of comparing the two places only by the number of advertised amenities, buyers should be clear about which facilities they want to use.
  </p>
</div>
      </div>
    </section>
  );
}
