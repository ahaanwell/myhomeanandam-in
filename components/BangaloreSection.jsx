/* eslint-disable react/no-unescaped-entities */
import Image from "next/image";
import { ExtLink, IntLink } from "./SeoLinks";

export default function BangaloreSection() {
  return (
    <section
      id="bangalore-section"
      aria-labelledby="bangalore-section-heading"
      className="w-full bg-white py-10 px-4 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="bangalore-section-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
            Bengaluru
        </h2>

        <div className="w-full h-px bg-gray-200 mb-6" />
        <div className="space-y-6 text-gray-800">
  <Image
              className="w-full lg:w-1/2 mx-auto"
              src="/images/bangalore.webp"      
              alt="Bengaluru" 
              title="Bengaluru"
              width={1200} height={627}
              loading="lazy"
            />
  <p>
    <ExtLink href="https://en.wikipedia.org/wiki/Bangalore">Bengaluru</ExtLink> is one of India's most important places for business, education, and science. Professionals, business owners, students, and families from all over the country move to the city. Its job opportunities and growing housing market have made people want to live in both established neighborhoods and new suburban corridors.
  </p>

  <p>
    <strong>My Home Anandam</strong> is planned to be built in <strong>East Bengaluru</strong>, which is near popular places to live and do business, like Whitefield, KR Puram, and <ExtLink href="https://en.wikipedia.org/wiki/Hoskote">Hoskote</ExtLink>. The area has benefited from technology job growth, improved transportation, and new housing developments.
  </p>

  <p>
    As the city grows, it opens up more housing options for people who want to buy a home. But choosing the right home involves more than thinking about Bengaluru's image as a whole. It's important to know exactly where the development is, how to get to it by car, how much it costs, and how far along the building process it is.
  </p>

  <h3 className="text-xl font-bold">Why Bengaluru Attracts Homebuyers</h3>

  <p>
    Many people work in Bengaluru's technology industry. The city also supports manufacturing, research, education, healthcare, and professional services.
  </p>

  <p>
    People with a range of housing needs are drawn to places where different industries are located. Some buyers want apartments close to work, while others put schools, public transportation, family ties, or easy access to daily services at the top of their list.
  </p>

  <p>
    This leads people to want a variety of homes, from small apartments for professionals to larger homes for families. If buyers want a development with shared recreation facilities and a mix of residential and commercial uses, they can also look into integrated townships.
  </p>

  <p>
    The planned mix of apartments, landscaped areas and shared amenities in My Home Anandam puts it in this larger residential market. How well the final development meets the needs of its residents will determine its suitability.
  </p>

  <h3 className="text-xl font-bold">East Bengaluru's Residential Market</h3>

  <p>
    East Bengaluru has become a popular place to live because it is close to jobs and has good road links. Whitefield in particular has grown into a major business and technology district with housing, shopping, and school facilities nearby.
  </p>

  <p>
    The neighborhoods around Whitefield have grown to include professionals and families looking for homes close to where they work. Because of this growth, roads, public transportation, and neighborhood facilities have become more important.
  </p>

  <p>
    In the bigger picture of eastern growth, Konadasapura and the Whitefield–Hoskote axis are two parts. People who are looking to buy in this area might find a mix of established neighborhoods, new apartment buildings, and bigger projects that are still in the planning stages.
  </p>

  <p>
    When comparing properties, it's important to distinguish between infrastructure that is already in place and development that is planned or already under construction. Accessibility may change with future improvements, but you shouldn’t guess when or how without more information.
  </p>

  <h3 className="text-xl font-bold">Housing Choices Across Bengaluru</h3>

  <p>
    Bengaluru offers a wide range of housing options, including single-family homes, townhomes, apartments, high-rise communities, and integrated townships.
  </p>

  <p>
    Each choice suits different needs. People who want more control over their living area may be interested in single-family homes, while people who want flats can share security plans and use of community services. In larger residential areas, there may be sports fields, clubhouses, and landscaped areas.
  </p>

  <p>
    My Home Anandam is planned to be a <IntLink href="/master-plan">big apartment community</IntLink> with extra shopping centers. This model might be worth looking into for buyers who like living in a neighborhood.
  </p>

  <p>
    But a development's size shouldn't be the only factor. It may not matter how many apartments there are as long as the planning is good, there are enough of the right facilities, maintenance plans are clear, and the legal paperwork is easy to understand.
  </p>

  <h3 className="text-xl font-bold">Connectivity and Infrastructure</h3>

  <p>
    People in Bengaluru choose where to live based on nearby roads and public transportation. A home with a good commute can cut daily travel time and make it easier to balance work and family duties.
  </p>

  <p>
    From Whitefield, East Bengaluru connects to the rest of Bengaluru's roads and the <ExtLink href="https://en.wikipedia.org/wiki/Purple_Line_(Namma_Metro)">Purple Line of the Namma Metro</ExtLink>. Depending on where you want to go, you can also use rail services and connecting roads to get there.
  </p>

  <p>
    People who are interested in buying a home in My Home Anandam should find out how to get to work, where the closest public transportation stop is, and how good the roads are around the project. They should also check whether the planned commute is still doable during peak times.
  </p>

  <p>
    Infrastructure improvements may help a community grow, but buyers should be able to tell the difference between facilities that are already there and plans for the future. A buyer shouldn't base their decision on a road, train link, or other facility that hasn't been finished or officially confirmed.
  </p>

  <h3 className="text-xl font-bold">Lifestyle and Family Requirements</h3>

  <p>
    The right place to live should support both daily life and commuting. Families may put schools, hospitals, grocery stores, and places to play at the top of their list. Professionals may care more about how easy it is to get to work, how convenient public transportation is, and how much upkeep costs.
  </p>

  <p>
    The suggested <IntLink href="/amenities">features for My Home Anandam</IntLink> could meet the needs of people with different lifestyles in the neighborhood. Its location also makes it easy to access services in the East Bengaluru area.
  </p>

  <p>
    Before choosing an apartment, buyers should list the places they usually go and compare how long it takes to get there from the project. You should also check out the neighborhood at different times of the day to get a sense of the noise, traffic, and services that are available.
  </p>
</div>
      </div>
    </section>
  );
}
