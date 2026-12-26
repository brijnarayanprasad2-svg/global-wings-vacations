
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  MapPin,
  Compass,
  MessageCircle,
} from "lucide-react";

const destinations = [
  // NORTH INDIA
  {
    name: "Jammu & Kashmir",
    region: "North India",
    category: "Mountains & Lakes",
    description: "Discover snow-covered mountains, beautiful valleys, peaceful lakes and unforgettable Himalayan experiences.",
    places: "Srinagar · Gulmarg · Pahalgam · Sonamarg · Doodhpathri",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dal_Lake%2C_Srinagar%2C_Jammu_and_Kashmir.jpg?width=1200",
  },
  {
    name: "Himachal Pradesh",
    region: "North India",
    category: "Mountain Escapes",
    description: "Explore charming hill towns, pine forests, scenic valleys and spectacular mountain views.",
    places: "Manali · Shimla · Kasol · Dharamshala · Spiti Valley",
    image: "https://vishaltour.in/assets/images/destinations/manali-mountains.png",
  },
  {
    name: "Punjab",
    region: "North India",
    category: "Culture & Heritage",
    description: "Experience vibrant Punjabi culture, historic landmarks and spiritual destinations.",
    places: "Amritsar · Jalandhar · Patiala · Anandpur Sahib · Kapurthala",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Golden_Temple_%28Amritsar%29.jpg?width=1200",
  },
  {
    name: "Haryana",
    region: "North India",
    category: "Heritage & Nature",
    description: "Discover historic cities, beautiful gardens, lakes and countryside escapes.",
    places: "Kurukshetra · Gurugram · Panipat · Morni Hills · Sultanpur National Park",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Morni_hills_panchkula.jpg?width=1200",
  },
  {
    name: "Uttarakhand",
    region: "North India",
    category: "Nature & Adventure",
    description: "Experience the Himalayas, spiritual destinations, river adventures and beautiful hill stations.",
    places: "Rishikesh · Mussoorie · Nainital · Auli · Kedarnath",
    image: "https://images.contentstack.io/v3/assets/blt06f605a34f1194ff/blta62f1bb460211052/68579bc1bc619a8c3dd5de69/iStock-516001162-edited-HEADERMOBILE.jpg?auto=avif&crop=16%3A9&format=webp&quality=60&width=1440",
  },
  {
    name: "Uttar Pradesh",
    region: "North India",
    category: "Culture & Heritage",
    description: "Discover magnificent architecture, sacred cities, historic monuments and rich Indian heritage.",
    places: "Agra · Varanasi · Ayodhya · Lucknow · Mathura",
    image: "https://www.ibef.org/assets/images/Uttar-Pradesh-tajmahal.jpg",
  },
  {
    name: "Delhi",
    region: "North India",
    category: "City & Heritage",
    description: "Experience India's capital through iconic monuments, markets and food.",
    places: "Red Fort · Qutub Minar · India Gate · Humayun's Tomb · Lotus Temple",
    image: "https://www.lifeberrys.com/img/article/delhi-4-1667105676-lb.jpg",
  },
  {
    name: "Chandigarh",
    region: "North India",
    category: "City & Gardens",
    description: "Enjoy beautiful gardens, lakes, architecture and nearby hill escapes.",
    places: "Rock Garden · Sukhna Lake · Rose Garden · Capitol Complex · Elante Mall",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/sukhna-lake-chandigarh-chandigarh-2-attr-hero?qlt=82&ts=1742194189957",
  },
  {
    name: "Ladakh",
    region: "North India",
    category: "Mountains & Adventure",
    description: "Explore dramatic mountain passes, monasteries and high-altitude lakes.",
    places: "Leh · Nubra Valley · Pangong Lake · Tso Moriri · Zanskar Valley",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/14/Pangong_Lake_-_Ladakh.jpg",
  },

  // SOUTH INDIA
  {
    name: "Andhra Pradesh",
    region: "South India",
    category: "Temples & Nature",
    description: "Discover ancient temples, beaches, hills and coastal destinations.",
    places: "Tirupati · Visakhapatnam · Araku Valley · Vijayawada · Gandikota",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Araku%20Valley.jpg?width=1200",
  },
  {
    name: "Karnataka",
    region: "South India",
    category: "Heritage & Nature",
    description: "Experience royal heritage, coffee estates, waterfalls and beaches.",
    places: "Coorg · Hampi · Mysuru · Gokarna · Chikmagalur",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Hampi%20stone%20chariot.jpg?width=1200",
  },
  {
    name: "Kerala",
    region: "South India",
    category: "Backwaters & Nature",
    description: "Discover peaceful backwaters, lush tea gardens, tropical landscapes and beautiful beaches.",
    places: "Munnar · Alleppey · Kochi · Wayanad · Thekkady",
    image: "https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Tamil Nadu",
    region: "South India",
    category: "Temples & Coast",
    description: "Explore magnificent temples, heritage towns and scenic hill stations.",
    places: "Ooty · Kodaikanal · Rameswaram · Mahabalipuram · Madurai",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Meenakshi%20Amman%20Temple%2C%20Madurai.jpg?width=1200",
  },
  {
    name: "Telangana",
    region: "South India",
    category: "City & Heritage",
    description: "Discover historic forts, grand monuments, lakes and modern city life.",
    places: "Hyderabad · Warangal · Bhadrachalam · Nagarjuna Sagar · Ramappa Temple",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Charminar%20of%20Hyderabad%20Telangana.jpg?width=1200",
  },
  {
    name: "Puducherry",
    region: "South India",
    category: "Beaches & Culture",
    description: "Enjoy coastal charm, French-inspired streets and peaceful beaches.",
    places: "White Town · Paradise Beach · Auroville · Promenade Beach · Serenity Beach",
    image: "https://www.myindianproducts.com/images/travel/places/goubert-avenue-pondicherry-puducherry-india.webp",
  },
  {
    name: "Lakshadweep",
    region: "South India",
    category: "Islands & Beaches",
    description: "Discover tropical islands, turquoise lagoons and beautiful coral reefs.",
    places: "Agatti · Bangaram · Kavaratti · Minicoy · Kadmat",
    image: "https://images.furbago.com/package/686fee95dd2a6bee3d19b0bf/M0MZGWItUgd3Y8FR1752610114229_w720.webp",
  },
   {
    name: "Andaman & Nicobar Islands",
    region: "South India",
    category: "Islands & Adventure",
    description: "Explore island beaches, marine life and unforgettable water activities.",
    places: "Swaraj Dweep · Shaheed Dweep · Port Blair · Baratang · Ross Island",
    image: "https://taj-exotica-resort-spa-andamans-havelock-island.o-hotel.in/data/Photos/OriginalPhoto/15570/1557098/1557098626/Taj-Exotica-Resort-Spa-Andamans-Radhanagar-beach-Nature.JPEG",
  },

  // EAST INDIA
  {
    name: "Bihar",
    region: "East India",
    category: "History & Spirituality",
    description: "Visit important Buddhist sites, ancient cities and historic landmarks.",
    places: "Bodh Gaya · Nalanda · Rajgir · Vaishali · Patna",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mahabodhi%20Temple%20%2C%20Bodh%20Gaya.jpg?width=1200",
  },
  {
    name: "Jharkhand",
    region: "East India",
    category: "Waterfalls & Nature",
    description: "Discover forest landscapes, waterfalls, hills and peaceful retreats.",
    places: "Ranchi · Netarhat · Deoghar · Hundru Falls · Betla National Park",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hundru%20Falls%2C%20Jharkhand%2C%20India.jpg?width=1200",
  },
  {
    name: "Odisha",
    region: "East India",
    category: "Temples & Beaches",
    description: "Explore ancient temples, golden beaches and beautiful natural reserves.",
    places: "Puri · Konark · Bhubaneswar · Chilika Lake · Gopalpur",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Konark%20Sun%20Temple%20%2C%20Konark%20%2C%20Odisha%20%2C%20India.jpg?width=1200",
  },
  {
    name: "West Bengal",
    region: "East India",
    category: "Hills & Heritage",
    description: "Experience Himalayan tea gardens, historic cities and coastal beauty.",
    places: "Darjeeling · Kolkata · Sundarbans · Kalimpong · Digha",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tea%20Garden%2C%20Darjeeling.jpg?width=1200",
  },

  // WEST INDIA
  {
    name: "Rajasthan",
    region: "West India",
    category: "Deserts & Heritage",
    description: "Experience royal palaces, colourful cities and desert adventures.",
    places: "Jaipur · Udaipur · Jaisalmer · Jodhpur · Pushkar",
   image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hawa%20Mahal%2C%20Jaipur%2C%20Rajasthan.JPG?width=1200",
  },
  {
    name: "Gujarat",
    region: "West India",
    category: "Culture & Wildlife",
    description: "Discover white deserts, historic temples, wildlife and vibrant traditions.",
    places: "Rann of Kutch · Somnath · Dwarka · Gir National Park · Statue of Unity",
   image: "https://commons.wikimedia.org/wiki/Special:FilePath/White%20Rann%20of%20Kutch.jpg?width=1200",
  },
  {
    name: "Maharashtra",
    region: "West India",
    category: "City & Nature",
    description: "Explore lively cities, hill stations, caves and beautiful coastlines.",
    places: "Mumbai · Pune · Lonavala · Mahabaleshwar · Ajanta Caves",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gateway%20Of%20India%2C%20Mumbai%2C%20Maharashtra.jpg?width=1200",
  },
  {
    name: "Goa",
    region: "West India",
    category: "Beaches & Relaxation",
    description: "Enjoy golden beaches, coastal scenery, vibrant markets and seaside experiences.",
    places: "North Goa · South Goa · Panaji · Palolem · Dudhsagar Falls",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Palolem%20Beach.jpg?width=1200",
  },
  {
    name: "Dadra & Nagar Haveli and Daman & Diu",
    region: "West India",
    category: "Beaches & Nature",
    description: "Discover quiet beaches, lakes, forests and coastal heritage.",
    places: "Diu · Daman · Silvassa · Devka Beach · Jampore Beach",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Diu%20Fort.JPG?width=1200",
  },

  // CENTRAL INDIA
  {
    name: "Madhya Pradesh",
    region: "Central India",
    category: "Wildlife & Heritage",
    description: "Explore ancient temples, tiger reserves, forts and historic cities.",
    places: "Khajuraho · Ujjain · Bhopal · Orchha · Kanha National Park",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Khajuraho%20Temples%2C%20MP.jpg?width=1200",
  },
  {
    name: "Chhattisgarh",
    region: "Central India",
    category: "Waterfalls & Forests",
    description: "Discover spectacular waterfalls, caves, forests and tribal culture.",
    places: "Chitrakote Falls · Jagdalpur · Tirathgarh Falls · Mainpat · Barnawapara",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Chitrakote%20Falls%2C%20Chhattisgarh.jpg?width=1200",
  },

  // NORTH-EAST INDIA
  {
    name: "Arunachal Pradesh",
    region: "North-East India",
    category: "Mountains & Culture",
    description: "Experience Himalayan valleys, monasteries and beautiful mountain villages.",
    places: "Tawang · Ziro Valley · Bomdila · Dirang · Namdapha National Park",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20Tawang%20Monastery.jpg?width=1200",
  },
  {
    name: "Assam",
    region: "North-East India",
    category: "Wildlife & Nature",
    description: "Explore tea gardens, river islands, wildlife and cultural heritage.",
    places: "Kaziranga · Guwahati · Majuli · Sivasagar · Manas National Park",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Indian%20one-horned%20rhinoceros%20in%20Kaziranga%20National%20Park.jpg?width=1200",
  },
  {
    name: "Manipur",
    region: "North-East India",
    category: "Lakes & Culture",
    description: "Discover scenic lakes, green hills and unique cultural traditions.",
    places: "Loktak Lake · Imphal · Ukhrul · Keibul Lamjao · Kangla Fort",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20Loktak%20Lake.jpg?width=1200",
  },
  {
    name: "Meghalaya",
    region: "North-East India",
    category: "Waterfalls & Nature",
    description: "Explore living root bridges, caves, waterfalls and misty hills.",
    places: "Shillong · Cherrapunji · Dawki · Mawlynnong · Mawsynram",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Living-Root-Bridge.jpg?width=1200",
  },
  {
    name: "Mizoram",
    region: "North-East India",
    category: "Hills & Nature",
    description: "Enjoy peaceful hill towns, green landscapes and scenic viewpoints.",
    places: "Aizawl · Reiek · Hmuifang · Vantawng Falls · Phawngpui",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Vantawng%20waterfall%20in%20Mizoram.JPG?width=1200",
  },
  {
    name: "Nagaland",
    region: "North-East India",
    category: "Culture & Hills",
    description: "Experience mountain villages, traditional festivals and scenic valleys.",
    places: "Kohima · Dzukou Valley · Mokokchung · Mon · Khonoma",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dzukou%20valley%20in%20the%20Nagaland-Manipur%20border.jpg?width=1200",
  },
  {
    name: "Tripura",
    region: "North-East India",
    category: "Heritage & Nature",
    description: "Discover royal palaces, ancient temples, lakes and green landscapes.",
    places: "Agartala · Neermahal · Udaipur · Unakoti · Jampui Hills",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Neermahal%20Palace%20on%20Rudrasagar%2001.jpg?width=1200",
  },
  {
    name: "Sikkim",
    region: "North-East India",
    category: "Mountains & Adventure",
    description: "Enjoy Himalayan views, monasteries, alpine lakes and mountain culture.",
    places: "Gangtok · Pelling · Lachung · Yumthang Valley · Gurudongmar Lake",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gurudongmar%20lake%2C%20Sikkim.jpg?width=1200",
  },
];

const filters = [
  "All Destinations",
  "North India",
  "South India",
  "East India",
  "West India",
  "Central India",
  "North-East India",
];

export default function IndiaDestinations() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All Destinations");
  const [sortBy, setSortBy] = useState("popular");

  const visibleDestinations = useMemo(() => {
    let results = destinations.filter((item) => {
      const searchText = [
        item.name,
        item.region,
        item.category,
        item.description,
        item.places,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(
        search.trim().toLowerCase()
      );

      const matchesFilter =
        activeFilter === "All Destinations" ||
        item.region === activeFilter;

      return matchesSearch && matchesFilter;
    });

    if (sortBy === "az") {
      results = [...results].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    return results;
  }, [search, activeFilter, sortBy]);

  return (
    <main className="india-destinations-page">
      <section className="india-explore-hero">
        <div className="india-explore-overlay" />

        <motion.div
          className="india-explore-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="india-explore-eyebrow">
            DISCOVER INDIA WITH GLOBAL WINGS
          </span>

          <h1>
            Explore Incredible
            <span> India.</span>
          </h1>

          <p>
            From the mighty Himalayas to beautiful beaches,
            discover India's destinations, culture and extraordinary
            travel experiences.
          </p>

          <a href="#india-destination-list" className="india-explore-btn">
            Explore Destinations <ArrowRight size={18} />
          </a>
        </motion.div>

        <div className="india-hero-caption">
          <Compass size={17} />
          <span>ONE COUNTRY. COUNTLESS EXPERIENCES.</span>
        </div>
      </section>

      <section
        className="india-destination-directory"
        id="india-destination-list"
      >
        <div className="india-directory-heading">
          <span>YOUR JOURNEY STARTS HERE</span>
          <h2>
            Discover the Beauty of
            <em> Incredible India.</em>
          </h2>
          <p>
            Find your next escape from our handpicked destinations
            across India. Every place has a story waiting to be explored.
          </p>
        </div>

        <div className="india-directory-controls">
          <div className="india-search-box">
            <Search size={19} />
            <input
              type="search"
              placeholder="Search states, cities or tourist places..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="india-sort-control">
            <button
              className={sortBy === "popular" ? "selected" : ""}
              onClick={() => setSortBy("popular")}
            >
              Featured
            </button>

            <button
              className={sortBy === "az" ? "selected" : ""}
              onClick={() => setSortBy("az")}
            >
              A–Z
            </button>
          </div>
        </div>

        <div className="india-filter-list">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="india-results-count">
          Showing {visibleDestinations.length} of {destinations.length} destinations
        </div>

        <div className="india-destination-grid">
          {visibleDestinations.map((item, index) => (
            <motion.article
              className="india-destination-card"
              key={item.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (index % 6) * 0.06 }}
            >
              <div className="india-card-image">
                <img
                  src={item.image}
                  alt={`${item.name} tourist destination in India`}
                  loading="lazy"
                />

                <span className="india-card-region">
                  {item.region}
                </span>
              </div>

              <div className="india-card-content">
                <span className="india-card-category">
                  {item.category}
                </span>

                <h3>{item.name}</h3>

                <p>{item.description}</p>

                <div className="india-card-places">
                  <MapPin size={15} />
                  <span>{item.places}</span>
                </div>

                <a
                  href={`/tour-packages?destination=${encodeURIComponent(item.name)}#tour-enquiry`}
                >
                  Plan Your Trip <ArrowUpRight size={17} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {visibleDestinations.length === 0 && (
          <div className="india-no-results">
            <h3>No destinations found</h3>
            <p>
              Try another state, city, tourist place or change your selected region.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setActiveFilter("All Destinations");
                setSortBy("popular");
              }}
            >
              Clear Search & Filters
            </button>
          </div>
        )}
      </section>

      <section className="india-destination-cta">
        <span>YOUR INDIA ADVENTURE STARTS HERE</span>

        <h2>Let's Plan Your Next Great Journey.</h2>

        <p>
          Tell us what you want to explore. Our travel team will
          help you plan a memorable Indian holiday.
        </p>

        <div className="india-cta-actions">
          <a href="/tour-packages#tour-enquiry">
            Plan My Trip <ArrowRight size={18} />
          </a>

          <a
            href="https://wa.me/918958540576"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} />
            WhatsApp Us
          </a>
        </div>
      </section>
    </main>
  );
}
