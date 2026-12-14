/* eslint-disable react/no-unescaped-entities */
import { IntLink, ExtLink } from "./SeoLinks";
import LocationMap from "./LocationMap";

export default function LocationSection() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="w-full bg-white py-14 px-3 md:px-0"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="location-heading"
          className="text-xl md:text-2xl font-semibold text-gray-900 text-center mb-2"
        >
          Location of My Home Anandam
        </h2>

        <div className="w-full h-px bg-gray-200 mb-6" />
        <div className="space-y-6 text-gray-800 mb-6">
  <p>
    Along the <strong>Whitefield–Hoskote Main Road</strong>, near <strong>Konadasapura in East Bengaluru</strong>, <IntLink href="/location">My Home Anandam</IntLink> is planned. The project is located near a growing residential area that has easy access to established job places, schools, hospitals, shopping centers, and major roads.
  </p>

  <p>
    One of the most important factors affecting the project's appeal is its address. People working in Whitefield or other parts of eastern Bengaluru can judge the area by how easy it is to reach, while families can check whether schools, hospitals, and other daily services are nearby.
  </p>

  <p>
    Along with Konadasapura Road and BDA Road, the project's site description lists <strong>SH-35</strong>, which is also known as the Whitefield–Hoskote Road route. <ExtLink href="https://en.wikipedia.org/wiki/National_Highway_75_(India)">NH-75</ExtLink>, or the Old Madras Road, is another important road in the area.
  </p>

  <p>
    These links give you access to nearby neighborhoods, but the exact travel time will depend on the route you choose, the traffic, and where you enter the development at the end.
  </p>
</div>
        <LocationMap />

        <div className="space-y-6 mt-6">
          <div className="space-y-6 text-gray-800">
  <h2 className="text-2xl font-bold">My Home Anandam Location Overview</h2>

  <table className="responsive-table block sm:table w-full border-collapse border border-gray-300 text-left">
    <thead>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Location Factor</th>
        <th className="border border-gray-300 px-4 py-2">Details</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Project Area</td>
        <td className="border border-gray-300 px-4 py-2">Konadasapura, East Bengaluru</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Main Road</td>
        <td className="border border-gray-300 px-4 py-2">Whitefield–Hoskote Main Road</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">State Highway</td>
        <td className="border border-gray-300 px-4 py-2">SH-35 corridor</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Other Road Connections</td>
        <td className="border border-gray-300 px-4 py-2">Konadasapura Road and BDA Road</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Nearby Growth Area</td>
        <td className="border border-gray-300 px-4 py-2">Budigere Cross</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Regional Road Link</td>
        <td className="border border-gray-300 px-4 py-2">Old Madras Road, NH-75</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Employment Destination</td>
        <td className="border border-gray-300 px-4 py-2">Whitefield and ITPL</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Retail Destination</td>
        <td className="border border-gray-300 px-4 py-2">Orion Uptown Mall and other shopping areas</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Metro Access</td>
        <td className="border border-gray-300 px-4 py-2">Whitefield–Kadugodi corridor; route and distance to be verified</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Airport Access</td>
        <td className="border border-gray-300 px-4 py-2"><ExtLink href="https://en.wikipedia.org/wiki/Kempegowda_International_Airport">Kempegowda International Airport</ExtLink> via the connecting road network</td>
      </tr>
    </tbody>
  </table>

  <h3 className="text-xl font-bold">Approximate Distances from My Home Anandam</h3>

  <p>
    The following table provides a preliminary guide based on published project-location information. These figures are approximate and should be checked using the final project entrance and a current navigation service.
  </p>

  <table className="responsive-table block sm:table w-full border-collapse border border-gray-300 text-left">
    <thead>
      <tr>
        <th className="border border-gray-300 px-4 py-2">Destination</th>
        <th className="border border-gray-300 px-4 py-2">Approximate Distance</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Budigere Cross</td>
        <td className="border border-gray-300 px-4 py-2">Around 1 km</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Old Madras Road, NH-75</td>
        <td className="border border-gray-300 px-4 py-2">Around 2 km</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Orion Uptown Mall</td>
        <td className="border border-gray-300 px-4 py-2">Around 3–5 km</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Auxilium School</td>
        <td className="border border-gray-300 px-4 py-2">Around 1–2 km</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Paripoorna Prajna International School</td>
        <td className="border border-gray-300 px-4 py-2">Around 2–3 km</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Geetha Hospital</td>
        <td className="border border-gray-300 px-4 py-2">Around 2–3 km</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2"><ExtLink href="https://en.wikipedia.org/wiki/Whitefield_railway_station">Whitefield Railway Station</ExtLink></td>
        <td className="border border-gray-300 px-4 py-2">Around 6–8 km</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Whitefield–Kadugodi Metro Station</td>
        <td className="border border-gray-300 px-4 py-2">Around 7–8 km</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Hoskote Town</td>
        <td className="border border-gray-300 px-4 py-2">Around 7 km</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Whitefield and ITPL</td>
        <td className="border border-gray-300 px-4 py-2">Around 12–14 km</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Phoenix Marketcity</td>
        <td className="border border-gray-300 px-4 py-2">Around 12–15 km</td>
      </tr>
      <tr>
        <td className="border border-gray-300 px-4 py-2">Kempegowda International Airport</td>
        <td className="border border-gray-300 px-4 py-2">Around 30–35 km</td>
      </tr>
    </tbody>
  </table>

  <p>
    Distances are indicative rather than guaranteed driving distances. Road conditions, route changes, traffic and the project's final access point may affect actual travel.
  </p>

  <h3 className="text-xl font-bold">Advantages of Location for Homebuyers</h3>

  <p>
    Buyers can consider several factors at the proposed location to decide whether the project meets their needs.
  </p>

  <ul className="list-disc space-y-2 pl-6">
    <li>
      <strong>Easy access to job areas:</strong> Whitefield and ITPL are two of the most important places to find work in East Bengaluru.
    </li>
    <li>
      <strong>Road connections:</strong> SH-35 and other roads connect the area to homes and businesses further away.
    </li>
    <li>
      <strong>Educational facilities:</strong> Families with children can choose from the schools in the area.
    </li>
    <li>
      <strong>Access to health care:</strong> There are hospitals and medical centers in the East Bengaluru area as a whole.
    </li>
    <li>
      <strong>Places to shop:</strong> Malls and other local shopping areas meet the needs of people who want to shop, eat, and have fun.
    </li>
    <li>
      <strong>Neighbourhoods that are growing</strong>: Konadasapura and the nearby areas are part of a larger domestic growth route.
    </li>
  </ul>

  <p>
    How useful these benefits are depends on what a buyer does every day. Before deciding, people should visit the area, drive the routes they plan to take to work, and see what's around them.
  </p>
</div>
        </div>
      </div>
    </section>
  );
}
