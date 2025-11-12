import React, { useState, useEffect } from "react";
import Search from "../Search/Search";

// --- The Hero Component ---
const Hero = () => {
  // State for the typewriter effect
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  // Array of words to be typed
  const wordsToType = ["Futures Dream", "the Perfect Home", "a New Beginning"];

  useEffect(() => {
    const currentWord = wordsToType[wordIndex];
    // Adjust typing speed
    const typeSpeed = isDeleting ? 75 : 150;

    const handleTyping = () => {
      // Determine the new text
      setText(currentText => 
        isDeleting 
          ? currentWord.substring(0, currentText.length - 1) 
          : currentWord.substring(0, currentText.length + 1)
      );

      // Switch between typing and deleting
      if (!isDeleting && text === currentWord) {
        // Pause at the end of the word
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        // Move to the next word
        setWordIndex((prevIndex) => (prevIndex + 1) % wordsToType.length);
      }
    };

    const timer = setTimeout(handleTyping, typeSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex]);

  return (
    <>
      {/* CSS for animations and new font */}
      <style>{`
        /* Import a fun, rounded font */
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap');
        
        .blinking-cursor {
          border-right: 4px solid #60a5fa; /* Tailwind's blue-400 */
          animation: blink 1s step-end infinite;
        }
        @keyframes blink {
          from, to { border-color: transparent }
          50% { border-color: #60a5fa; }
        }

        /* Fade in and slide up animation */
        @keyframes fadeInUp {
          from { 
            opacity: 0; 
            transform: translateY(20px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }

        .animate-entrance {
          animation: fadeInUp 1s ease-out forwards;
        }

        /* Hover effect for the title */
        .hero-title {
          transition: text-shadow 0.3s ease;
        }
        .hero-title:hover {
          text-shadow: 0 0 20px rgba(96, 165, 250, 0.6); /* Subtle blue glow */
        }

        /* Hover effect for the search container */
        .search-hover-scale {
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .search-hover-scale:hover {
          transform: scale(1.05);
        }
      `}</style>

      <section 
        className="relative h-[60vh] md:h-[70vh] w-full flex items-center justify-center text-white"
        style={{ fontFamily: "'Nunito', sans-serif" }}
      >
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop')" }}
          onError={(e) => { e.target.style.backgroundImage = 'url(https://placehold.co/2070x1000/334155/94a3b8?text=Modern+House)'; e.target.style.backgroundColor = '#334155'; }}
        ></div>
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black opacity-40"></div>
        
        {/* Content Container with Entrance Animation */}
        <div className="relative z-10 text-center px-4 animate-entrance">
          {/* Title with Hover Glow */}
          <h1 className="hero-title text-4xl md:text-6xl font-bold mb-4 h-24 md:h-32 cursor-default">
            Connecting People With <br className="md:hidden" />
            <span className="text-blue-300">{text}</span>
            <span className="blinking-cursor"></span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
            Find The Perfect Property For You.
          </p>

          {/* Search Component with Hover Scale Effect */}
          <div className="mt-8 flex justify-center search-hover-scale">
            <Search />
          </div>
          
        </div>
      </section>
    </>
  );
};

// --- Icons for new sections ---
const CardSearchIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);
const ChatIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);
const PercentIcon = ({ className = "w-8 h-8" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8a3 3 0 100-6 3 3 0 000 6zM8 16a3 3 0 100-6 3 3 0 000 6z" />
  </svg>
);
const BedIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" /></svg>
);
const BathIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
);
const AreaIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v4m0 0h-4m4 0l-5-5" /></svg>
);
const BuildingIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v16h16V4H4zm4 0v16m4 0V4m4 0v16M4 8h16M4 12h16M4 16h16" />
  </svg>
);

// --- 1. Three-Card Section ---
const ThreeCardSection = () => (
  <div className="container mx-auto px-6 py-12 -mt-20 relative z-10">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Card 1 */}
      <div className="bg-white rounded-xl shadow-lg p-6 flex items-center space-x-4 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
        <div className="p-3 bg-gray-100 rounded-full">
          <CardSearchIcon className="text-gray-800" />
        </div>
        <span className="text-lg font-semibold text-gray-800">Temukan Rumah Impianmu</span>
      </div>
      {/* Card 2 */}
      <div className="bg-white rounded-xl shadow-lg p-6 flex items-center space-x-4 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
        <div className="p-3 bg-gray-100 rounded-full">
          <ChatIcon className="text-gray-800" />
        </div>
        <span className="text-lg font-semibold text-gray-800">Klik Konsultasi Gratis</span>
      </div>
      {/* Card 3 */}
      <div className="bg-white rounded-xl shadow-lg p-6 flex items-center space-x-4 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
        <div className="p-3 bg-gray-100 rounded-full">
          <PercentIcon className="text-gray-800" />
        </div>
        <div>
          <span className="text-lg font-semibold text-gray-800">KPR Rate Terbaik</span>
          <p className="text-sm text-gray-500">Gratis BI Checking</p>
        </div>
      </div>
    </div>
  </div>
);

// --- 2. Location Grid Section ---
const LocationGrid = () => {
  const locations = [
    { name: "Jakarta Selatan", price: "1.5 M - 20 M+" },
    { name: "Kabupaten Tangerang", price: "300 Juta - 5 M+" },
    { name: "Jakarta Barat", price: "2 M - 20 M+" },
    { name: "Tangerang Selatan", price: "500 Juta - 20 M+" },
    { name: "Depok", price: "300 Juta - 2 M+" },
    { name: "Kota Tangerang", price: "900 Juta - 10 M+" },
    { name: "Jakarta Timur", price: "1 M - 20 M+" },
    { name: "Jakarta Utara", price: "1.5 M - 20 M+" },
    { name: "Bogor", price: "300 Juta - 5 M+" },
    { name: "Cibubur", price: "1 M - 20 M+" },
  ];

  return (
    <div className="container mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Temukan Properti Impianmu Disini</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {locations.map((loc) => (
          <div key={loc.name} className="bg-white rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-2xl hover:bg-gray-50 cursor-pointer">
            <h3 className="text-xl font-semibold text-gray-800">{loc.name}</h3>
            <p className="text-gray-500 text-sm mt-1">Harga Mulai</p>
            <p className="text-lg font-bold text-blue-700 mt-1">{loc.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- 3. Featured Properties Section ---
const FeaturedProperties = () => {
  const properties = [
    {
      id: 1,
      title: 'VILLA TANARA',
      price: '1-2M',
      location: 'Kota Tangerang',
      beds: '2, 3, 4, 5',
      baths: '2',
      lt: 84,
      lb: 100,
      imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'STELLAR PASSION OF LIVING',
      price: '1,4-2M+',
      location: 'Kota Tangerang Selatan',
      beds: '2, 3',
      baths: '2',
      lt: 60,
      lb: 70,
      imageUrl: 'https://images.unsplash.com/photo-1512917774080-b3b3676b7e50?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 3,
      title: 'WIDARI VILLAGE',
      price: '300 JT - 1 M',
      location: 'Kabupaten Tangerang',
      beds: '1, 2, 3',
      baths: '1, 2',
      lt: 60,
      lb: 35,
      imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1974&auto=format&fit=crop'
    },
    {
      id: 4,
      title: 'GREEN VIBES RESIDENCE',
      price: '800 JT - 1.5 M',
      location: 'Depok',
      beds: '3',
      baths: '2',
      lt: 72,
      lb: 80,
      imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop'
    }
  ];

  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Properti Terbaru</h2>
        <div className="flex overflow-x-auto space-x-6 pb-6 -mx-6 px-6">
          {properties.map(prop => (
            <div key={prop.id} className="flex-shrink-0 w-[320px] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
              <div className="relative h-56">
                <img className="h-full w-full object-cover" src={prop.imageUrl} alt={prop.title} />
              </div>
              <div className="p-4">
                <p className="text-lg font-bold text-blue-700">{prop.price}</p>
                <h3 className="text-xl font-semibold text-gray-800 mt-1 truncate">{prop.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{prop.location}</p>
                <div className="flex flex-wrap items-center text-sm text-gray-600 mt-3 border-t pt-3">
                  <span className="flex items-center mr-3"><BedIcon className="mr-1" /> {prop.beds}</span>
                  <span className="flex items-center mr-3"><BathIcon className="mr-1" /> {prop.baths}</span>
                  <span className="flex items-center mr-3"><AreaIcon className="mr-1" /> LT: {prop.lt}</span>
                  <span className="flex items-center"><BuildingIcon className="mr-1" /> LB: {prop.lb}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <button className="text-blue-700 font-semibold text-lg transition-all duration-300 hover:tracking-wider">
            Lihat Semua Properti &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};

// --- 4. KPR Calculator CTA ---
const KprCalculatorCta = () => {
  const bankLogos = [
    'PermataBank', 'PaninBank', 'OCBC', 'mandiri', 'danamon', 'CIMB NIAGA', 'Bank BTN', 'BTN Syariah', 'BSI', 'BANK BRI', 'BNI', 'BCA'
  ];

  return (
    <div className="bg-blue-50 py-16">
      <div className="container mx-auto px-6">
        <div className="bg-white rounded-xl shadow-lg p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2 grid grid-cols-4 gap-4">
            {bankLogos.map(bank => (
              <div key={bank} className="bg-gray-100 p-4 rounded-lg flex justify-center items-center h-20 shadow-sm">
                <span className="text-gray-500 font-semibold text-xs text-center">{bank}</span>
              </div>
            ))}
          </div>
          <div className="md:col-span-1 text-center md:text-left">
            <h3 className="text-2xl font-bold text-gray-800">Kalkulator KPR</h3>
            <p className="text-gray-600 mt-2 mb-4">Simulasi KPR sesuai bank, hitung biaya Cicilan & Angsuran properti impianmu.</p>
            <button className="bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:bg-blue-800">
              Lakukan Perhitungan KPR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
