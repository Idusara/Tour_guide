import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const defaultBanners = [
  '/Images/img8.jpg',
  '/Images/img14.jpg',
  '/Images/img11.jpg',
  '/Images/img10.jpg',
  '/Images/img13.webp'
];

export const destinationsData = [
  {
    id: 'sigiriya',
    name: 'Sigiriya',
    img: '/Images/img10.jpg',
    subtitle: 'Ancient Rock Fortress of Sri Lanka',
    description: 'An ancient rock fortress and palace ruin of historical and archaeological significance, dominated by a massive column of rock.'
  },
  {
    id: 'ella',
    name: 'Ella',
    img: '/Images/img11.jpg',
    subtitle: 'The Mountain Paradise of Sri Lanka',
    description: 'A cozy, beautiful hill country town famous for its lush tea plantations, breathtaking views, hiking spots, and colonial train bridge.'
  },
  {
    id: 'nuwaraeliya',
    name: 'Nuwara Eliya',
    img: '/Images/img12.jpg',
    subtitle: 'Little England of Sri Lanka',
    description: 'Famous for its cool climate, colonial-era architecture, tea factories, scenic golf course, and Gregory Lake views.'
  },
  {
    id: 'hortonplains',
    name: 'Horton Plains',
    img: '/Images/img13.webp',
    subtitle: 'Scenic World\'s End National Park',
    description: 'A protected area in the central highlands covered by montane grassland and cloud forest, ending in the sheer World\'s End precipice.'
  },
  {
    id: 'pinnawala',
    name: 'Pinnawala',
    img: '/Images/img14.jpg',
    subtitle: 'Elephant Orphanage Sanctuary',
    description: 'An orphanage, nursery and captive breeding ground for wild Asian elephants, situated northwest of the town of Kegalle.'
  },
  {
    id: 'sripada',
    name: 'Adam\'s Peak (Sri Pada)',
    img: '/Images/img14.webp',
    subtitle: 'The Sacred Footprint Mountain',
    description: 'A tall conical mountain famous for the Sri Pada "sacred footprint" rock formation near the summit, visited by pilgrims.'
  },
  {
    id: 'mirissa',
    name: 'Mirissa',
    img: '/Images/img15.jpg',
    subtitle: 'Tropical Beach & Whale Watching',
    description: 'A gorgeous beach destination famous for whale watching, clean golden sand beaches, marine wildlife, and lively sunset nightlife.'
  },
  {
    id: 'unawatuna',
    name: 'Unawatuna',
    img: '/Images/img16.jpg',
    subtitle: 'Tranquil Blue Bay & Beach Resorts',
    description: 'A beautiful coastal town famous for its crescent-shaped beach, palm trees, coral reef snorkeling, and relaxing seaside restaurants.'
  },
  {
    id: 'kandy',
    name: 'Kandy',
    img: '/Images/img1.jpeg',
    subtitle: 'Cultural Capital of Sri Lanka',
    description: 'Home of the Temple of the Tooth Relic, surrounded by mountains, tea plantations, biodiverse rainforests, and Kandy Lake.'
  }
];

const Home = () => {
  const navigate = useNavigate();
  const [slides, setSlides] = useState(defaultBanners);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto transition slides
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(slideInterval);
  }, [slides.length]);

  const handleBannerUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const newImageUrl = URL.createObjectURL(file);
      setSlides((prev) => [...prev, newImageUrl]);
      setCurrentSlide(slides.length); // Switch to the newly uploaded slide
    }
  };

  return (
    <div className="fade-in-el">
      {/* Dynamic Slide Banner */}
      <section className="hero-slider">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide})` }}
          />
        ))}
        
        <div className="hero-overlay">
          <h1 className="hero-title">Meet Your Local Guide</h1>
          <p className="hero-subtitle">Authentic experiences with local experts who know your destination best.</p>
        </div>

        <div className="slider-dots">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>

        <label htmlFor="banner-upload" className="upload-banner-control">
          <i className="fas fa-camera"></i> Upload Custom Banner
          <input
            id="banner-upload"
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleBannerUpload}
          />
        </label>
      </section>

      {/* Destinations List */}
      <section className="page-container destinations-section">
        <h2 className="section-title">Popular Destinations</h2>
        
        <div className="destinations-grid">
          {destinationsData.map((dest) => (
            <div
              key={dest.id}
              className="destination-card glass-panel fade-in-el"
              onClick={() => navigate(`/places/${dest.id}`)}
            >
              <img src={dest.img} alt={dest.name} className="destination-card-img" />
              <div className="destination-card-content">
                <h3 className="destination-card-title">{dest.name}</h3>
                <p className="destination-card-desc">{dest.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
