import React from 'react';
import { useParams, Link } from 'react-router-dom';

const placeDetails = {
  sigiriya: {
    name: 'Sigiriya',
    subtitle: 'Ancient Rock Fortress of Sri Lanka',
    bgImg: '/Images/img10.jpg',
    features: [
      {
        title: 'Natural Wonder',
        icon: 'fa-mountain',
        items: [
          'Massive 200m high geological column of rock',
          'Surrounded by extensive gardens, reservoirs, and ancient structures',
          'Panoramic 360-degree views of the surrounding tropical forests',
          'Water gardens and fountains that still function today'
        ]
      },
      {
        title: 'Activities',
        icon: 'fa-hiking',
        items: [
          'Climbing: Scale the 1,200 steps to the summit plateau',
          'Mirror Wall: Read historic graffiti and poems left by visitors',
          'Frescoes: View the ancient colorful ceiling wall paintings of maidens',
          'Museum: Learn about architectural wonders in the visitor center'
        ]
      },
      {
        title: 'Local Experience',
        icon: 'fa-utensils',
        items: [
          'Cultural tours in traditional bullock carts',
          'Authentic spicy village rice and curry served on clay pots',
          'Eco-friendly luxury jungle chalets nearby',
          'Traditional woodcarving shops and souvenirs'
        ]
      }
    ],
    gallery: ['/img/lion.jpg', '/Images/img10.jpg', '/img/dambulla.jpg']
  },
  ella: {
    name: 'Ella',
    subtitle: 'The Mountain Paradise of Sri Lanka',
    bgImg: '/Images/img11.jpg',
    features: [
      {
        title: 'Natural Beauty',
        icon: 'fa-mountain',
        items: [
          'Stunning mountain views and lush greenery',
          'Famous Nine Arch Bridge - a marvel of colonial engineering',
          'Ella Rock - offering panoramic views of the valley',
          'Ravana Falls - a majestic waterfall with historical significance'
        ]
      },
      {
        title: 'Activities',
        icon: 'fa-hiking',
        items: [
          'Trekking: Hike to Ella Rock and Little Adam\'s Peak',
          'Train Journey: Experience the famous scenic Kandy to Ella train ride',
          'Waterfalls: Visit Ravana Falls and Diyaluma Falls',
          'Tea Plantations: Tour local tea estates and factories'
        ]
      },
      {
        title: 'Local Experience',
        icon: 'fa-utensils',
        items: [
          'Local Cuisine: Authentic Sri Lankan dishes and fresh estate tea',
          'Accommodation: Cozy guesthouses with misty mountain views',
          'Culture: Experience the warm hospitality of hill country villages',
          'Shopping: Buy local spices, handicrafts, and Ceylon tea souvenirs'
        ]
      }
    ],
    gallery: ['/img/ella.jpg', '/Images/img11.jpg', '/img/waterfal.jpg']
  },
  nuwaraeliya: {
    name: 'Nuwara Eliya',
    subtitle: 'Little England of Sri Lanka',
    bgImg: '/Images/img12.jpg',
    features: [
      {
        title: 'Scenic Landscapes',
        icon: 'fa-mountain',
        items: [
          'Cool misty climate with temperatures averaging 16°C',
          'Rolling hills covered in vibrant green tea bushes',
          'Gregory Lake - a peaceful lake in the center of town',
          'Hakgala Botanical Gardens - home to exotic roses and ferns'
        ]
      },
      {
        title: 'Activities',
        icon: 'fa-hiking',
        items: [
          'Boating: Rent a jet-ski or swan boat on Gregory Lake',
          'Golfing: Play a round at the historic 18-hole Nuwara Eliya Golf Club',
          'Tea Factory Tour: Discover how Ceylon tea is harvested and processed',
          'Hiking: Trek through Galway\'s Land National Park'
        ]
      },
      {
        title: 'Local Experience',
        icon: 'fa-utensils',
        items: [
          'High Tea: Afternoon high tea at the grand colonial-era hotels',
          'Strawberry Farm: Hand-pick fresh organic strawberries and cream',
          'English Manor Stays: Rest in brick fireplaces and timber lodges',
          'Local Market: Explore colorful flower bazaars and knitwear shops'
        ]
      }
    ],
    gallery: ['/img/Nuwaraeliya.jpg', '/Images/img12.jpg', '/img/waterfal.jpg']
  },
  hortonplains: {
    name: 'Horton Plains',
    subtitle: 'Scenic World\'s End National Park',
    bgImg: '/Images/img13.webp',
    features: [
      {
        title: 'Untouched Wilderness',
        icon: 'fa-leaf',
        items: [
          'High altitude cloud forests and wet path grasslands',
          'World\'s End: A sheer cliff dropping down over 880 meters',
          'Baker\'s Falls: A majestic waterfall crashing over black rocks',
          'Rich biodiversity with endemic sambar deer and leopards'
        ]
      },
      {
        title: 'Activities',
        icon: 'fa-hiking',
        items: [
          'Hiking: Accomplish the famous 9.5km loop trail hike',
          'Wildlife Safari: Photograph wild deer herds grazing at dawn',
          'Bird Watching: Spot rare endemic birds like yellow-eared bulbuls',
          'Nature Trails: Explore misty pools and highland marsh reservoirs'
        ]
      },
      {
        title: 'Local Experience',
        icon: 'fa-bed',
        items: [
          'Camp under the stars in specified conservation zones',
          'Warm local ginger tea served in cozy resting chalets',
          'Conservation guide talks about high-altitude cloud forests',
          'Experience dramatic weather shifts from bright sun to heavy mist'
        ]
      }
    ],
    gallery: ['/img/hortain.jpg', '/Images/img13.webp', '/img/waterfal.jpg']
  },
  pinnawala: {
    name: 'Pinnawala',
    subtitle: 'Elephant Orphanage Sanctuary',
    bgImg: '/Images/img14.jpg',
    features: [
      {
        title: 'Wildlife Conservation',
        icon: 'fa-paw',
        items: [
          'Home to one of the largest herds of captive elephants globally',
          'Focus on orphan care, medical rehabilitation, and breeding',
          'Located near the tranquil Maha Oya river bank',
          'Daily river baths where the entire herd cools off'
        ]
      },
      {
        title: 'Activities',
        icon: 'fa-video',
        items: [
          'River Bathing: Watch the elephants march and play in the water',
          'Bottle Feeding: Witness baby elephants drinking milk from keepers',
          'Eco Crafts: Learn how dung is recycled to make premium paper',
          'Elephant Walks: Walk alongside elephants under keeper supervision'
        ]
      },
      {
        title: 'Local Experience',
        icon: 'fa-hotel',
        items: [
          'Enjoy riverfront dining while watching elephants bathe',
          'Stay at eco-lodges overlooking the river path',
          'Local crafts: Handcrafted wooden elephant carvings',
          'Interaction with local caretakers and mahouts'
        ]
      }
    ],
    gallery: ['/Images/img14.jpg', '/img/anuuu.jpg', '/img/delf.jpg']
  },
  sripada: {
    name: 'Adam\'s Peak (Sri Pada)',
    subtitle: 'The Sacred Footprint Mountain',
    bgImg: '/Images/img14.webp',
    features: [
      {
        title: 'Spiritual Heritage',
        icon: 'fa-dharmachakra',
        items: [
          'Sacred mountain footprint revered across multiple faiths',
          'Active pilgrimage site with a history spanning over 1000 years',
          'Surrounded by a dense, beautiful wilderness sanctuary',
          'Distinct cone peak shape rising above the clouds'
        ]
      },
      {
        title: 'Activities',
        icon: 'fa-hiking',
        items: [
          'Night Climb: Ascend 5,500 stone stairs under illuminated pathways',
          'Sunrise: Witness the famous triangular shadow cast on the clouds',
          'Bathing: Cleanse in the cool natural streams before climbing',
          'Temple: Ring the mountaintop bell to mark your successful climb'
        ]
      },
      {
        title: 'Local Experience',
        icon: 'fa-coffee',
        items: [
          'Taste hot local snacks: Roti, chickpeas, and ginger tea',
          'Warm up at night-rest shops scattered along the path',
          'Rest in basic hostels designed for mountain climbers',
          'Experience traditional spiritual drumming and chanting'
        ]
      }
    ],
    gallery: ['/img/adamspeak.jpg', '/Images/img14.webp', '/img/ella.jpg']
  },
  mirissa: {
    name: 'Mirissa',
    subtitle: 'Tropical Beach & Whale Watching',
    bgImg: '/Images/img15.jpg',
    features: [
      {
        title: 'Coastal Splendor',
        icon: 'fa-water',
        items: [
          'Pristine golden sandy beaches with tropical coconut palms',
          'Famous Coconut Tree Hill - a scenic dome land over the ocean',
          'Warm Indian Ocean waters full of coral reefs',
          'Rich marine ecosystem home to sea turtles and blue whales'
        ]
      },
      {
        title: 'Activities',
        icon: 'fa-umbrella-beach',
        items: [
          'Whale Watching: Sail on tour boats to spot massive Blue Whales',
          'Snorkeling: Swim alongside giant green sea turtles in the bay',
          'Surfing: Catch waves at the popular Mirissa beach surf breaks',
          'Hiking: Climb the stairs of Parrot Rock for harbor views'
        ]
      },
      {
        title: 'Local Experience',
        icon: 'fa-utensils',
        items: [
          'Beachside Dining: Fresh seafood barbecues served right on the beach',
          'Nightlife: Lively bars with live music and cocktails under palm trees',
          'Coconut Water: Sip fresh king coconuts from local beach vendors',
          'Hostel/Resort Stays: Stay in boutique hotels overlooking the ocean'
        ]
      }
    ],
    gallery: ['/Images/img15.jpg', '/img/galle.jpg', '/img/delf.jpg']
  },
  unawatuna: {
    name: 'Unawatuna',
    subtitle: 'Tranquil Blue Bay & Beach Resorts',
    bgImg: '/Images/img16.jpg',
    features: [
      {
        title: 'Beach Life',
        icon: 'fa-sun',
        items: [
          'Calm, safe waters protected by double coral reefs',
          'Beautiful semi-circular crescent bay with calm tides',
          'Jungle Beach - a hidden forest-fringed beach path',
          'Japanese Peace Pagoda: A white stupa overlooking Galle harbor'
        ]
      },
      {
        title: 'Activities',
        icon: 'fa-swimmer',
        items: [
          'Scuba Diving: Explore deep shipwrecks and coral walls',
          'Jet-skiing: Speed across the bay on water crafts',
          'Yoga: Attend wellness workshops and meditation centers',
          'Turtle Hatchery: Visit nearby sanctuaries rescuing baby turtles'
        ]
      },
      {
        title: 'Local Experience',
        icon: 'fa-glass-martini-alt',
        items: [
          'Enjoy authentic Sri Lankan crab curry by the water',
          'Stay at trendy boutique guest villas and seaside hotels',
          'Explore local jewelry stores and hand-dyed sarong shops',
          'Relax at beach lounge chairs under umbrella shades'
        ]
      }
    ],
    gallery: ['/Images/img16.jpg', '/img/galle.jpg', '/img/waterfal.jpg']
  },
  kandy: {
    name: 'Kandy',
    subtitle: 'Cultural Capital of Sri Lanka',
    bgImg: '/Images/img1.jpeg',
    features: [
      {
        title: 'Cultural Heritage',
        icon: 'fa-monument',
        items: [
          'Sacred Temple of the Tooth Relic (Sri Dalada Maligawa)',
          'Kandy Lake: A beautiful scenic lake in the heart of the city',
          'Surrounded by misty green peaks of the Knuckles mountain range',
          'Peradeniya Royal Botanical Gardens - over 147 acres of orchids'
        ]
      },
      {
        title: 'Activities',
        icon: 'fa-hiking',
        items: [
          'Temple Visit: Attend puja ceremony offerings in the gold temple',
          'Cultural Show: Watch traditional fire-walking and Kandyan dancing',
          'Botanical Walk: Photograph giant bamboo and double-coconut palms',
          'Hike: Climb up to the giant Bahirawakanda Buddha statue'
        ]
      },
      {
        title: 'Local Experience',
        icon: 'fa-coffee',
        items: [
          'Sample local sweets: Kokis, Kevum, and freshly brewed hill tea',
          'Stay in hillside villas with panoramic forest valley views',
          'Shop for authentic silk sarees, brassware, and gems',
          'Explore the bustling street markets and tea shops'
        ]
      }
    ],
    gallery: ['/img/anuuu.jpg', '/Images/img1.jpeg', '/img/colombo.jpg']
  }
};

const PlaceDetail = () => {
  const { id } = useParams();
  const detail = placeDetails[id?.toLowerCase()];

  if (!detail) {
    return (
      <div className="page-container" style={{ textAlign: 'center', padding: '100px 0' }}>
        <h2>Destination Not Found</h2>
        <p style={{ margin: '20px 0', color: 'var(--text-secondary)' }}>We couldn't find the destination you requested.</p>
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </div>
    );
  }

  return (
    <div className="fade-in-el">
      {/* Detail Hero Section */}
      <section className="place-hero" style={{ backgroundImage: `url(${detail.bgImg})` }}>
        <div className="place-hero-overlay"></div>
        <div className="place-hero-content">
          <h1>{detail.name}</h1>
          <p className="subtitle" style={{ color: '#e2e8f0', fontSize: '1.25rem', marginTop: '10px' }}>
            {detail.subtitle}
          </p>
        </div>
      </section>

      {/* Detail Info Grid */}
      <div className="page-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <Link to="/places" className="btn btn-ghost" style={{ padding: '8px 16px' }}>
            <i className="fas fa-arrow-left"></i> Back to Places
          </Link>
          <Link to="/booking" state={{ destination: detail.name }} className="btn btn-primary">
            <i className="fas fa-calendar-check"></i> Book a Tour Guide
          </Link>
        </div>

        <div className="place-info-grid">
          {detail.features.map((feat, idx) => (
            <div key={idx} className="place-info-card glass-panel fade-in-el">
              <h2>
                <i className={`fas ${feat.icon}`}></i> {feat.title}
              </h2>
              <ul>
                {feat.items.map((item, itemIdx) => (
                  <li key={itemIdx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Gallery */}
        <section className="place-gallery">
          <h2 className="section-title">Photo Gallery</h2>
          <div className="gallery-grid">
            {detail.gallery.map((imgUrl, imgIdx) => (
              <div key={imgIdx} className="gallery-img-container glass-panel">
                <img src={imgUrl} alt={`${detail.name} view ${imgIdx + 1}`} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default PlaceDetail;
