import React, { useState, useRef, useMemo } from 'react'; // Import useRef and useMemo
import './Home.css'; // For custom styles and scroll configuration
import icon from '../assets/icon.png';

// --- 1. Define Testimonial Data ---
const testimonials = [
  {
    id: 1,
    quote: "Golio is one of the BEST web designers I've ever worked with professionally. I am a repeat customer who continues to work with Zakir because of his talent/skills, great customer service, work ethic, and attention to detail.",
    name: "Annette Black",
    title: "Chief Chairman",
    company: "Netflix",
    companyLogo: "NETFLIX",
    bgColorClass: 'testimonial-netflix-bg',
    textColorClass: 'company-text-netflix',
  },
  {
    id: 2,
    quote: "This guy is true professional and very experienced in migration and server configuration. He was able to complete my order in time and as per agreed scope. Highly recommend!",
    name: "Annette Black",
    title: "Chief Chairman",
    company: "Google",
    companyLogo: "Google",
    bgColorClass: 'testimonial-google-bg',
    textColorClass: 'company-text-google',
  },
  {
    id: 3,
    quote: "Working with Golio was a great experience, understanding person, fast response time dose his work with honestly, experienced, a problem solver. Gives it it's all. I highly recommend him for providing beyond of high quality service.",
    name: "Annette Black",
    title: "CEO",
    company: "YouTube",
    companyLogo: "YouTube",
    bgColorClass: 'testimonial-youtube-bg',
    textColorClass: 'company-text-youtube',
  },
  {
    id: 4,
    quote: "Less than 24h turn around. Easy communication. Did exactly as offered, all around a perfect experience.",
    name: "Annette Black",
    title: "CEO",
    company: "Amazon",
    companyLogo: "Amazon",
    bgColorClass: 'testimonial-amazon-bg',
    textColorClass: 'company-text-amazon',
  },
  {
    id: 5,
    quote: "Did exactly as offered, all around a perfect experience. This is a fifth card to ensure scrolling is visible.",
    name: "Annette Black",
    title: "CEO",
    company: "OtherCo",
    companyLogo: "OtherCo",
    bgColorClass: 'testimonial-other-bg',
    textColorClass: 'company-text-other',
  },
];

const Home = () => {
  const scrollRef = useRef(null);
  const cardWidth = 350; 
  const gap = 24; // 1.5rem gap (for g-4)
  const scrollAmount = cardWidth + gap;

  // Create a cyclic list: original list + a few duplicated cards at the end
  const cyclicTestimonials = useMemo(() => {
    // Duplicate the first two cards for a smooth transition back to the start
    const duplicatedCards = testimonials.slice(0, 2).map(item => ({
      ...item,
      id: item.id + '_clone', // Unique key for React
    }));
    return [...testimonials, ...duplicatedCards];
  }, []);

  const scrollTestimonials = (direction) => {
    if (scrollRef.current) {
      const currentScroll = scrollRef.current.scrollLeft;
      const maxScroll = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;

      if (direction === 'next') {
        // Check if we are approaching the duplicated end section
        if (currentScroll + scrollAmount >= maxScroll) {
          // Temporarily scroll to the end
          scrollRef.current.scrollLeft += scrollAmount;
          // Wait for the animation to finish (or just a short delay) and snap back
          setTimeout(() => {
            // Snap back to the beginning of the original data (past the first item)
            scrollRef.current.scrollLeft = 0; 
          }, 300); // 300ms delay for visual effect
        } else {
          // Normal scroll forward
          scrollRef.current.scrollLeft += scrollAmount;
        }
      } else {
        // Previous scroll
        if (currentScroll <= 0) {
          // If at the start, jump to the start of the duplicated section (end of list)
          scrollRef.current.scrollLeft = maxScroll - scrollAmount;
        } else {
          // Normal scroll backward
          scrollRef.current.scrollLeft -= scrollAmount;
        }
      }
    }
  };

  return (
    <section className="testimonial-section py-5">
      <div className="container-fluid">
        {/* Header and Controls */}
        <div className="row align-items-center mb-5 px-3 px-md-5">
          <div className="col-md-8">
            <h2 className="display-5 fw-bold">What client says</h2>
            <p className="lead text-muted">
              Bootstrap code with a well-organized Figma file to design & develop your next websites in minutes.
            </p>
          </div>
          <div className="col-md-4 text-md-end d-flex justify-content-end">
            {/* Previous Button */}
            <button
              className="btn btn-outline-dark rounded-circle me-2 custom-btn-size"
              onClick={() => scrollTestimonials('prev')}
              aria-label="Previous Testimonial"
            >
              &#8592;
            </button>
            {/* Next Button */}
            <button
              className="btn btn-primary rounded-circle custom-btn-size"
              onClick={() => scrollTestimonials('next')}
              aria-label="Next Testimonial"
            >
              &#8594;
            </button>
          </div>
        </div>

        {/* -------------------------------------------------------------------------------------------------- */}
        {/* Horizontal Scroll Cards Container */}
        {/* -------------------------------------------------------------------------------------------------- */}

        <div 
          className="d-flex testimonial-scroll-wrapper"
          ref={scrollRef} 
        >
          {/* Map over the CYCLIC list */}
          {cyclicTestimonials.map((testimonial) => (
            <div 
              className="flex-shrink-0 testimonial-card-wrapper" 
              key={testimonial.id}
              style={{ width: cardWidth + 'px' }} 
            >
              {/* Card Structure */}
              <div className={`p-4 shadow-sm h-100 border-0 rounded-4 testimonial-card ${testimonial.bgColorClass}`}>
                
                {/* Profile and Title */}
                <div className="d-flex align-items-center mb-3">
                  <img
                    src={icon}
                    alt={testimonial.name}
                    className="rounded-circle me-3"
                    style={{ width: '40px', height: '40px' }}
                  />
                  <div>
                    <p className="mb-0 fw-bold">{testimonial.name}</p>
                    <small className="text-muted">{testimonial.title} of {testimonial.company}</small>
                  </div>
                </div>

                {/* Quote Text */}
                <p className="testimonial-quote">
                  "{testimonial.quote}"
                </p>

                {/* Company Logo/Name */}
                <div className={`mt-4 fw-bold fs-5 ${testimonial.textColorClass}`}>
                  {testimonial.companyLogo}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;