'use client'
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Footer from "../components/Footer"; // adjust the path if your Footer file is elsewhere
import Header from "../components/Header";

const heroSlides = [
  { src: "/Images/WEBSITE%20SLIDES-01.jpg", alt: "Casa Progetto website slide 1" },
  { src: "/Images/WEBSITE%20SLIDES-02.jpg", alt: "Casa Progetto website slide 2" },
  { src: "/Images/WEBSITE%20SLIDES-03.jpg", alt: "Casa Progetto website slide 3" },
  { src: "/Images/WEBSITE%20SLIDES-04.jpg", alt: "Casa Progetto website slide 4" },
  { src: "/Images/WEBSITE%20SLIDES-05.jpg", alt: "Casa Progetto website slide 5" },
];

const serviceCategories = [
  {
    number: "I",
    title: "Premium Marble, Natural Stone & Tile Solutions",
    image: "/Images/codex-clipboard-5b6db03f-4bbf-4037-8f07-a6c2598de337.jpg",
    description: "Premium marble, natural stone, and tile supply and installation solutions for residential, commercial, and architectural projects.",
    services: [
      "Supply and installation of premium and high-end marble.",
      "Natural stone, travertine, slate, and other architectural stone solutions.",
      "Premium floor and wall tiles.",
      "Designer tiles and decorative tile finishes.",
      "Customized stone cutting, finishing, and installation.",
    ],
  },
  {
    number: "II",
    title: "Interior & Architectural Solutions",
    image: "/Images/codex-clipboard-d7ccad46-9603-4658-928a-69e97a3d2621.jpg",
    description: "Comprehensive interior furnishing and architectural solutions designed to enhance the aesthetics, functionality, and comfort of every space.",
    services: [
      "Customized furniture and joinery.",
      "Interior fit-outs and architectural detailing.",
      "Sofa design and furnishing solutions.",
      "Curtains, blinds, and window treatments.",
      "Customized cabinetry and storage solutions.",
      "Door solutions and architectural door installations.",
      "Decorative and functional interior elements.",
    ],
  },
  {
    number: "III",
    title: "Home, Office & Commercial Renovation",
    image: "/Images/codex-clipboard-0bc1c77d-07d9-4dcc-8942-213199717a38.jpg",
    description: "Complete renovation and interior modification services for homes, offices, retail spaces, and commercial establishments.",
    services: [
      "Gypsum board partitions and wall installations.",
      "Gypsum false ceilings and decorative ceiling designs.",
      "Gypsum wall cladding and wall features.",
      "Glass partitions and office dividers.",
      "Carpet tile supply and installation.",
      "Electrical and plumbing works.",
      "CCTV camera and security system installations.",
      "Vanity units and bathroom countertops.",
      "Kitchen countertops and worktops.",
      "Complete residential and commercial renovation.",
    ],
  },
  {
    number: "IV",
    title: "Interior Designing & 3D Visualization",
    image: "/Images/codex-clipboard-746e3eea-dd27-488a-b20e-200063a71444.jpg",
    description: "Creative interior design solutions that help clients visualize their spaces before execution.",
    services: [
      "Residential and commercial interior design.",
      "Concept development and space planning.",
      "2D architectural and interior drawings.",
      "3D interior modelling and visualization.",
      "Photorealistic 3D rendering.",
      "Material selection and design proposals.",
      "Customized design concepts based on client requirements.",
    ],
  },
  {
    number: "V",
    title: "Kiosk Design, Branding & Logo Development",
    image: "/Images/codex-clipboard-5b6ab1e9-78cf-4291-811c-1fe16711e853.jpg",
    description: "Creative kiosk design and branding solutions for retail, exhibitions, commercial spaces, and promotional environments.",
    services: [
      "Customized kiosk design and development.",
      "Retail and exhibition kiosk concepts.",
      "3D kiosk modelling and visualization.",
      "Logo design and brand identity development.",
      "Customized branding and visual design solutions.",
    ],
  },
  {
    number: "VI",
    title: "Painting, Waterproofing, Epoxy Flooring & Swimming Pool Solutions",
    image: "/Images/codex-clipboard-4142cfdd-587b-43f1-b5be-0fce9e262c73.jpg",
    description: "Specialized finishing, surface protection, and waterproofing solutions that enhance durability and aesthetics.",
    services: [
      "Interior and exterior painting.",
      "Residential and commercial waterproofing solutions.",
      "Bathroom, terrace, and wet-area waterproofing.",
      "Epoxy flooring and protective floor coatings.",
      "Swimming pool tile supply and installation.",
      "Swimming pool finishing and tiling solutions.",
      "Surface preparation and protective treatments.",
    ],
  },
  {
    number: "VII",
    title: "Construction & Contracting",
    image: "/Images/codex-clipboard-aeb56725-6f25-4c4a-9f75-d77ec16f9b7c.jpg",
    description: "End-to-end construction and contracting services focused on quality execution, professional project management, and reliable workmanship.",
    services: [
      "Commercial and office construction.",
      "Civil and structural works.",
      "Interior and exterior construction works.",
      "Project coordination and execution.",
    ],
  },
];


const Homepage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [showAllFAQs, setShowAllFAQs] = useState(false); 
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const slideshowInterval = window.setInterval(() => {
      setActiveHeroSlide((current) => (current === 0 ? heroSlides.length - 1 : current - 1));
    }, 4000);

    return () => window.clearInterval(slideshowInterval);
  }, []);

  
  return (
    <div className="font-inter overflow-x-hidden" id="hmpg">
      {/* Navigation Header */}
      <Header />


      {/* Full-width hero slideshow */}
      <main className="relative w-full overflow-hidden pt-20 pb-6 sm:pt-24 sm:pb-8 lg:pt-8 lg:pb-12" style={{ backgroundColor: '#1A2B22' }}>
        <div
          className="relative mx-auto w-full overflow-hidden"
          style={{ aspectRatio: '2480 / 1754', maxWidth: 'min(100vw, 145vh, 1700px)' }}
          role="region"
          aria-label="Casa Progetto featured slides"
          aria-live="off"
        >
          {heroSlides.map((slide, index) => {
            const rawOffset = (index - activeHeroSlide + heroSlides.length) % heroSlides.length;
            const position = rawOffset > heroSlides.length / 2 ? rawOffset - heroSlides.length : rawOffset;
            const isVisible = Math.abs(position) <= 1;
            const mobileScale = position === 0 ? 1 : 0.25;
            const desktopScale = position === 0 ? 1 : 0.36;

            return (
              <div
                key={slide.src}
                aria-hidden={!isVisible}
                className="hero-carousel-card absolute left-1/2 top-1/2 aspect-[2480/1754] w-[78%] overflow-hidden rounded-lg shadow-2xl transition-all duration-[800ms] ease-in-out motion-reduce:transition-none lg:w-[70%]"
                style={{
                  '--mobile-shift': `${position * 63}%`,
                  '--desktop-shift': `${position * 71}%`,
                  '--mobile-scale': mobileScale,
                  '--desktop-scale': desktopScale,
                  opacity: isVisible ? 1 : 0,
                  zIndex: position === 0 ? 20 : isVisible ? 30 : 0,
                  filter: position === 0 ? 'brightness(1)' : 'brightness(0.72)',
                  pointerEvents: isVisible ? 'auto' : 'none',
                } as React.CSSProperties}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(min-width: 1024px) 70vw, 84vw"
                  priority={index === 0}
                  className="object-contain"
                />
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-center gap-3" role="group" aria-label="Choose a featured slide">
          {heroSlides.map((slide, index) => {
            const isActive = activeHeroSlide === index;

            return (
              <button
                key={`slide-dot-${slide.src}`}
                type="button"
                aria-label={`Show slide ${index + 1}`}
                aria-pressed={isActive}
                onClick={() => setActiveHeroSlide(index)}
                className={`h-3 w-3 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  isActive ? "bg-casa-yellow" : "bg-white/50 hover:bg-white/80"
                }`}
              />
            );
          })}
        </div>
      </main>




{/* About Section */}
<section
  className="text-white py-16 relative flex flex-1 overflow-hidden"
  id="about"
  style={{ backgroundColor: '#1A2B22' }}
>
  {/* Red accent bar - hidden on mobile, visible on lg+ */}
  <div className="absolute top-32 right-0 w-8 h-44 z-10 hidden lg:block" style={{ backgroundColor: "#A21D22" }}></div>

  <div className="flex flex-1 flex-col lg:flex-row items-center gap-12 max-w-7xl mx-auto px-4 w-full min-w-0">
    {/* Image Gallery (Desktop only) */}
    <div className="hidden lg:flex flex-1 gap-4 flex-wrap ml-0 lg:ml-28 relative z-20 -translate-x-0 lg:-translate-x-10 justify-center lg:justify-start">
      <Image
        src="/Images/Rectangle 11.png"
        alt="Marble Sample 1"
        width={170}
        height={227}
        className="max-w-40 h-auto object-cover rounded-lg"
      />
      <Image
        src="/Images/Rectangle 13.png"
        alt="Marble Sample 2"
        width={170}
        height={227}
        className="max-w-40 h-auto object-cover rounded-lg relative -top-5"
      />
      <Image
        src="/Images/Rectangle 12.png"
        alt="Marble Sample 3"
        width={170}
        height={227}
        className="max-w-40 h-auto object-cover rounded-lg"
      />
    </div>

   {/* Content */}
<div className="flex flex-1 lg:flex-1 flex-col max-w-3xl mx-auto translate-y-3 lg:translate-y-0 text-center lg:text-left">
  <h2 className="font-playfair text-casa-green text-sm sm:text-base mb-3 uppercase tracking-[0.18em]">About us</h2>

  <h1 className="font-playfair leading-tight mb-6 text-3xl sm:text-4xl lg:text-5xl">
    Crafting Spaces.
    <br />
    Defining Elegance.
  </h1>

  <h3 className="font-playfair text-xl sm:text-2xl text-casa-green mb-4">About Casa Progetto</h3>

  <div className="text-white/80 font-inter leading-relaxed text-sm sm:text-[15px] lg:text-base space-y-4">
    <p>
      Casa Progetto is a premium provider of marble, natural stone, tiles, furniture, interior design, renovation, and construction solutions. We specialize in transforming residential, commercial, and office spaces through quality materials, expert craftsmanship, and thoughtfully designed interiors.
    </p>
    <p>
      Our comprehensive range of services includes the supply and installation of premium marble, natural stones, travertine, slates, and designer tiles, along with customized furniture, gypsum partitions and ceilings, glass partitions, doors, and architectural interior solutions.
    </p>
    <p>
      From elegant living spaces and functional office interiors to swimming pool tile installations, waterproofing, renovation, and complete construction projects, we bring every element together under one roof.
    </p>
    <p>
      With a focus on quality, aesthetics, durability, and attention to detail, Casa Progetto delivers customized solutions that combine contemporary design with timeless elegance. Whether you are planning a new project, renovating an existing space, or looking for premium interior finishes, we turn your vision into beautifully crafted spaces.
    </p>
  </div>

  {/* Mobile-only: two Images side by side, centered, below the text */}
  <div className="mt-8 flex lg:hidden justify-center">
    <div className="grid grid-cols-2 gap-4 place-items-center">
      <Image
        src="/Images/Group 60.png"
        alt="Showcase 1"
        width={160}
        height={160}
        className="w-32 sm:w-36 h-auto object-contain"
      />
      <Image
        src="/Images/Group 62.png"
        alt="Showcase 2"
        width={160}
        height={160}
        className="w-32 sm:w-36 h-auto object-contain"
      />
    </div>
  </div>
</div>

  </div>
</section>


      {/* Services Section */}
      <section className="bg-[#F5F2EA] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8" id="services">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-playfair text-casa-green text-3xl sm:text-4xl lg:text-5xl text-center uppercase tracking-[0.08em] mb-8 sm:mb-12">
            Our Services
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
            {serviceCategories.map((category) => {
              const isExpanded = expandedService === category.number;
              const toggleService = () => {
                setExpandedService((current) => current === category.number ? null : category.number);
              };

              return (
                <article
                  key={category.number}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "touch") setExpandedService(category.number);
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType !== "touch") {
                      setExpandedService((current) => current === category.number ? null : current);
                    }
                  }}
                  className={`group relative cursor-pointer rounded-lg transition-all duration-300 ${isExpanded ? "z-30 scale-[1.01] shadow-2xl lg:scale-[1.04]" : "z-0 shadow-md"} lg:hover:z-30 lg:hover:scale-[1.04] lg:hover:shadow-2xl`}
                >
                  <button
                    type="button"
                    aria-label={`Show details for ${category.title}`}
                    aria-expanded={isExpanded}
                    onPointerDown={(event) => {
                      if (event.pointerType === "touch") toggleService();
                    }}
                    onBlur={() => setExpandedService((current) => current === category.number ? null : current)}
                    onClick={(event) => {
                      if (event.detail === 0) toggleService();
                    }}
                    className="relative block aspect-[4/3] w-full overflow-hidden rounded-lg text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-casa-yellow"
                  >
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 lg:group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14251C]/95 via-[#14251C]/20 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 p-5 font-playfair text-white text-lg sm:text-xl lg:text-2xl leading-snug">
                      {category.title}
                    </span>
                  </button>

                  <div className={`${isExpanded ? "block" : "hidden"} lg:absolute lg:inset-x-0 lg:top-full lg:z-40 lg:max-h-[70vh] lg:overflow-y-auto rounded-b-lg border border-t-0 border-[#E2DDD2] bg-[#F5F2EA] p-5 shadow-xl sm:p-6`}>
                    <p className="font-inter text-[#60665E] text-sm sm:text-[15px] leading-relaxed">
                      {category.description}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {category.services.map((service) => (
                        <li key={service} className="flex items-start gap-3 font-inter text-[#343A34] text-sm leading-relaxed">
                          <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-casa-yellow mt-[0.55em]" aria-hidden="true" />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="flex flex-1 py-6 pb-36 px-4 bg-casa-brown text-white" id="why-us">
        <div className="flex flex-1 mt-[100px] mr-[0px]">
          <div className="flex flex-1 justify-center">
            <div className="w-full max-w-7xl pl-4 lg:pl-28 xl:pl-38 pr-4 relative">
              {/* Flex container: left intro + right icons */}
              <div className="flex flex-col lg:flex-row justify-between gap-16 items-center lg:items-start">
                {/* LEFT: Paragraph Section */}
                <div className="flex flex-col w-full lg:w-[380px] items-center lg:items-start">
                  {/* Heading */}
                  <h1 className="text-[38px] sm:text-[46px] lg:text-[50px] mb-4 font-playfair leading-[1] text-center lg:text-left">
  Why Choose<br />
  <span className="text-white">Casa Progetto?</span>
</h1>

                  {/* Mobile Image */}
                  <div className="flex lg:hidden mb-6 justify-center">
                    <Image
                      src="/Images/Rectangle 25.png"
                      alt="Marble Sample"
                      width={300}
                      height={200}
                      className="object-cover shadow-lg rounded"
                    />
                  </div>

                  {/* Paragraphs */}
                  <p className="mb-4 text-white/80 font-inter text-[13px] leading-tight text-center lg:text-left">
                    At Casa Progetto, we are dedicated to providing world-class<br />
                    marble and construction solutions that combine beauty,<br />
                    functionality, and durability. Here’s why we are the trusted<br />
                    choice for clients across residential, commercial, and<br />
                    industrial projects:
                  </p>

                  <hr className="border-t-2 border-[#7B4B2A] my-4 w-full" />

                  <p className="text-white/80 font-inter text-[13px] leading-tight text-center lg:text-left">
                    At Casa Progetto, we don’t just build spaces, we create<br />
                    environments that inspire and endure. Partner with us for a<br />
                    seamless, stress-free experience and let’s turn your vision<br />
                    into reality.
                  </p>
                </div>

                {/* RIGHT: Icon + Text Features */}
                <div className="flex flex-1 flex-col w-full lg:w-[600px] text-[15px] lg:pl-12 xl:pl-20">
                  <div className="flex flex-col space-y-10 max-w-[500px] mx-auto lg:mx-0">
                    {/* Feature 1 */}
                    <div className="flex flex-col items-center lg:flex-row lg:items-start gap-4 text-center lg:text-left">
                      <div className="w-9 h-9 flex-shrink-0">
                        <Image src="/Images/Quality 1.png" alt="Quality" width={36} height={36} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-semibold mb-1 text-[16px]">High-Quality Materials</h3>
                        <p className="text-white/75 text-sm leading-tight">Only the finest marble and<br />construction materials</p>
                      </div>
                    </div>

                    {/* Feature 2 */}
                    <div className="flex flex-col items-center lg:flex-row lg:items-start gap-4 text-center lg:text-left">
                      <div className="w-9 h-9 flex-shrink-0">
                        <Image src="/Images/Asset 1 1.png" alt="Craftsmanship" width={36} height={36} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-semibold mb-1 text-[16px]">Expert Craftsmanship</h3>
                        <p className="text-white/75 text-sm leading-tight">A team of skilled professionals<br />with years of experience</p>
                      </div>
                    </div>

                    {/* Feature 3 */}
                    <div className="flex flex-col items-center lg:flex-row lg:items-start gap-4 text-center lg:text-left">
                      <div className="w-9 h-9 flex-shrink-0">
                        <Image src="/Images/Custom 1.png" alt="Custom" width={36} height={36} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-semibold mb-1 text-[16px]">Custom Solutions</h3>
                        <p className="text-white/75 text-sm leading-tight">Tailored designs to match<br />your style and needs</p>
                      </div>
                    </div>

                    {/* Feature 4 */}
                    <div className="flex flex-col items-center lg:flex-row lg:items-start gap-4 text-center lg:text-left">
                      <div className="w-9 h-9 flex-shrink-0">
                        <Image src="/Images/Layer 1.png" alt="Delivery" width={36} height={36} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-semibold mb-1 text-[16px]">On-Time Delivery</h3>
                        <p className="text-white/75 text-sm leading-tight">We value your time and meet<br />project deadlines</p>
                      </div>
                    </div>

                    {/* Feature 5 */}
                    <div className="flex flex-col items-center lg:flex-row lg:items-start gap-4 text-center lg:text-left">
                      <div className="w-9 h-9 flex-shrink-0">
                        <Image src="/Images/Layer 1 (1).png" alt="Affordable" width={36} height={36} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-semibold mb-1 text-[16px]">Affordable Luxury</h3>
                        <p className="text-white/75 text-sm leading-tight">Premium services at<br />competitive prices</p>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              {/* Desktop Version Images */}
              <div className="hidden lg:block">
                {/* Rectangle 24 */}
                <div className="absolute top-1/2 transform -translate-y-[100%] -right-4 lg:-right-8 xl:-right-12">
                  <Image
                    src="/Images/Rectangle 24.png"
                    alt="Marble Sample 1"
                    width={350}
                    height={300}
                    className="object-cover shadow-lg"
                  />
                </div>

                {/* Rectangle 25 */}
                <div className="absolute top-1/2 transform -translate-y-[-5%] -right-4 lg:-right-8 xl:-right-12">
                  <Image
                    src="/Images/Rectangle 25.png"
                    alt="Marble Sample 2"
                    width={350}
                    height={300}
                    className="object-cover shadow-lg"
                  />
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Welcome to Casa Progetto Section */}
      <section
        id="welcome"
        className="relative flex flex-1 bg-no-repeat bg-cover bg-center  h-[100vw] lg:h-[620px]"
        style={{
          backgroundImage: "url('/Images/Rectangle 29.png')",
        }}
      >
        {/* Desktop override background using media query */}
        <style jsx>{`
          @media (min-width: 1024px) {
            #welcome {
              background-image: url('/Images/Bg image.png') !important;
            }
          }
        `}</style>

        {/* ===== Mobile Content (centered in square box) ===== */}
        <div className="absolute inset-0 flex items-center justify-center lg:hidden">
          <div className="w-72 h-72 bg-white/50 flex flex-col items-center justify-center text-center p-4">
            <h2 className="text-casa-green text-sm mb-1 font-semibold uppercase">Store</h2>
            <h1 className="text-xl font-semibold text-gray-800 mb-1 font-playfair">Welcome to</h1>
            <h1 className="text-xl font-bold text-casa-green mb-1 font-playfair">Casa Progetto</h1>
            <p className="text-sm text-gray-700 mb-4 font-inter">Where Elegance Meets Functionality</p>
            <Link href="/store">
            <button className="bg-casa-green text-white px-4 py-2 text-sm rounded hover:bg-green-700 transition-colors">
              Visit Store
            </button>
            </Link>
          </div>
        </div>

        {/* ===== Desktop Content ===== */}
        <div className="hidden lg:flex flex-1 flex-col lg:flex-row items-center gap-10 max-w-7xl mx-auto py-50 px-4">
          {/* Left Image */}
          <div className="flex flex-1">
            <div className="flex gap-4">
              <div className="flex flex-col space-y-4">
                <div className="absolute top-[50px] z-20 w-[454px] h-[622px] flex items-center justify-center overflow-hidden ml-[170px]">
                  <Image 
                    src="/Images/Rectangle 29.png" 
                    alt="Marble Sample 1" 
                    width={454} 
                    height={622} 
                    className="w-full h-full object-cover" 
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Text Content */}
          <div className="flex flex-1 flex-col ml-[300px] text-left">
            <h2 className="text-casa-green text-xl mb-4 font-inter leading-[1]">Store</h2>
            <h1 className="text-5xl mb-6 text-gray-800 leading-[0.5] font-playfair">Welcome to</h1>
            <h1 className="text-5xl mb-6 text-casa-green leading-[0.5] font-playfair">Casa Progetto</h1>
            <p className="text-gray-600 leading-[0] mb-6 font-inter">Where Elegance Meets Functionality</p>
            <Link href="/store">
            <button className="bg-casa-green text-white px-1 py-3 w-36 hover:bg-green-700 transition-colors">
              Visit Store
            </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Client Testimonial Section */}
      <section className="py-24 px-4 text-white flex flex-1 relative" style={{ backgroundColor: '#1A2B22' }}>
        <div className="flex flex-1 flex-col max-w-7xl mx-auto">
          {/* ===== Mobile Version ===== */}
          <div className="flex lg:hidden flex-col items-center justify-center space-y-6 mt-8">
            {/* Centered Text Content in Square Box */}
            <div className="w-[300px] h-[300px] bg-white/10 p-4 text-center rounded flex flex-col items-center justify-center">
              <h3 className="text-casa-green text-base mb-2 font-inter">Testimonial</h3>
              <h1 className="text-2xl text-white font-playfair mb-3">Our Client Say&apos;s</h1>
              <div className="text-casa-green text-2xl mb-2 font-serif">“</div>
              <blockquote className="text-sm text-white italic mb-3">
                Top-quality service, professional team, and excellent craftsmanship!
              </blockquote>
              <p className="text-white text-sm">- Client Name 2</p>
            </div>

            {/* Mobile Image Below Content */}
            <Image 
              src="/Images/Rectangle 33.png" 
              alt="Marble Sample 2" 
              width={300} 
              height={300} 
              className="rounded shadow-lg object-cover"
            />
          </div>

          {/* ===== Desktop Version ===== */}
          <div className="hidden lg:flex flex-1 flex-row items-start gap-12">
            {/* Left Content */}
            <div className="flex-1 max-w-md mt-24 ml-24">
              <div className="text-left mb-8">
                <h3 className="text-casa-green text-lg mb-2 font-inter">Testimonial</h3>
                <h1 className="text-4xl lg:text-5xl text-white font-playfair">Our Client Say&apos;s</h1>
              </div>

              {/* Testimonial Box */}
              <div 
                className="p-6 hover:opacity-90 transition-all duration-300 cursor-pointer group w-[400px] h-[200px] flex-shrink-0 flex flex-col overflow-hidden"
                style={{ backgroundColor: '#304A2A' }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div className="text-xl text-casa-green mb-3 font-serif flex-shrink-0">&quot;</div>
                <blockquote className="text-xs lg:text-sm leading-tight mb-3 text-white/90 italic flex-1 overflow-hidden">
                  {!isHovered ? 
                    "Casa Progetto transformed our living space with elegant marble flooring and seamless partitions. Highly recommend!" :
                    "Top-quality service, professional team, and excellent craftsmanship!"
                  }
                </blockquote>
                <div className="text-white text-base flex-shrink-0">
                  <p>- {!isHovered ? "Client Name" : "Client Name 2"}</p>
                </div>
              </div>
            </div>

            {/* Rectangle 33 - Desktop Version Only */}
            <div className="hidden lg:block">
              <div className="absolute bottom-0 transform translate-y-[75px] z-20 w-[454px] h-[622px] flex items-center justify-center overflow-hidden ml-[40px]">
                <Image 
                  src="/Images/Rectangle 33.png" 
                  alt="Marble Sample 1" 
                  width={454} 
                  height={622} 
                  className="w-full h-full object-cover" 
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Any Question Section */}
      <section id="faq" className="bg-white py-32 px-4">
  <div className="mx-auto w-full max-w-4xl">
    <h6 className="text-casa-green text-xs mb-2 font-inter text-center lg:text-left lg:ml-[330px]">
      FAQ&apos;s
    </h6>
    <h1 className="text-3xl sm:text-4xl text-center mb-10 text-gray-800 font-playfair">
      Any Question?
    </h1>

    <div className="flex flex-col">
      {[
        {
          question: "What services does Casa Progetto offer?",
          answer:
            "Casa Progetto specializes in premium marble installations, interior design, glass partitions, gypsum partitions, 3D modeling, and comprehensive interior solutions for residential and commercial spaces.",
        },
        {
          question: "Do you offer customized interior solutions?",
          answer:
            "Yes, we provide fully customized solutions tailored to your specific needs, style preferences, and budget. Our team works closely with clients to create unique designs that reflect their vision.",
        },
        {
          question: "Can I visit your store to see material samples?",
          answer:
            "Absolutely! Our showroom features an extensive collection of marble samples, stone varieties, and design inspirations. Visit us to explore materials and discuss your project requirements with our experts.",
        },
        {
          question: "How do I get a price estimate for my project?",
          answer:
            "Contact us through our website, phone, or visit our showroom for a free consultation. We'll assess your requirements and provide a detailed quote based on materials, design complexity, and project scope.",
        },
      ].map((faq, index) => (
        <div key={index} className="border-t" style={{ borderTopColor: "#E8E8E8" }}>
          <button
            className="w-full flex justify-between items-center py-5 text-left focus:outline-none transition-colors hover:bg-gray-50 px-2 sm:px-3"
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
          >
            <h3 className="font-semibold text-base sm:text-lg text-gray-800 pr-4">
              {faq.question}
            </h3>
            <svg
              className={`w-5 h-5 text-gray-600 transform transition-transform duration-300 flex-shrink-0 ${
                activeIndex === index ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {activeIndex === index && (
            <div className="pb-5 pt-0 px-2 sm:px-3">
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base text-left sm:text-left">
                {faq.answer}
              </p>
            </div>
          )}
        </div>
      ))}

      {showAllFAQs &&
        [
          {
            question: "Do you offer custom cutting and finishing for marble?",
            answer:
              "Yes, we specialize in custom cutting, polishing, and edge finishing to suit your project needs. Whether it's for flooring, countertops, or wall cladding, our team ensures precision and quality craftsmanship.",
          },
          {
            question: "Can I get assistance in selecting the right stone for my project?",
            answer:
              "Absolutely! Our experts are available to guide you through the selection process, based on your design vision, durability requirements, and budget. We're here to help you make the best choice.",
          },
          {
            question: "Do you provide delivery and installation services?",
            answer:
              "Yes, we offer reliable delivery and professional installation services to ensure your materials are handled and placed with the utmost care and expertise.",
          },
        ].map((faq, index) => {
          const adjustedIndex = index + 4;
          return (
            <div key={adjustedIndex} className="border-t" style={{ borderTopColor: "#E8E8E8" }}>
              <button
                className="w-full flex justify-between items-center py-5 text-left focus:outline-none transition-colors hover:bg-gray-50 px-2 sm:px-3"
                onClick={() => setActiveIndex(activeIndex === adjustedIndex ? null : adjustedIndex)}
              >
                <h3 className="font-semibold text-base sm:text-lg text-gray-800 pr-4">
                  {faq.question}
                </h3>
                <svg
                  className={`w-5 h-5 text-gray-600 transform transition-transform duration-300 flex-shrink-0 ${
                    activeIndex === adjustedIndex ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {activeIndex === adjustedIndex && (
                <div className="pb-5 pt-0 px-2 sm:px-3">
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base text-left sm:text-left">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
    </div>

    <div className="flex justify-center mt-10">
    <button
  className="bg-black text-white px-5 py-3 w-40 hover:bg-gray-700 transition-colors text-sm sm:text-base"
  onClick={() => {
    if (showAllFAQs) {
      // Scroll to the top of the FAQ section
      document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" });
    }
    setShowAllFAQs(!showAllFAQs);
  }}
>
  {showAllFAQs ? "Show Less" : "View all FAQ's"}
</button>

    </div>
  </div>
</section>



      {/* Replace inline footer with Footer component */}
      <Footer />
    </div>
  );
};

export default Homepage;
