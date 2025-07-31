import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useResponsive } from "../../hooks/useResponsive";

const testimonials = [
  {
    quote:
      "Skaff money host makes it so easy to invest and grow my savings. I've never felt more in control of my money.",
    name: "John Doe",
    title: "Investor",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  // Add more testimonials as needed
];

const TestimonialsSection = () => {
  const [index, setIndex] = useState(0);
  const { isMobile, isTablet } = useResponsive();
  const testimonial = testimonials[index];

  // Layout logic
  const isStacked = isMobile || isTablet;

  return (
    <section
      style={{
        width: "100%",
        maxWidth: 1200,
        margin: "0 auto",
        boxSizing: "border-box",
        padding: isMobile
          ? "32px 12px 24px 12px"
          : isTablet
          ? "48px 20px 32px 20px"
          : "64px 32px 64px 32px",
        display: "flex",
        flexDirection: isStacked ? "column" : "row",
        alignItems: isStacked ? "stretch" : "flex-start",
        gap: isMobile ? 24 : isTablet ? 32 : 64,
        overflowX: "hidden",
      }}
    >
      {/* Left panel or heading */}
      <div
        style={{
          flex: isStacked ? "none" : 1,
          marginBottom: isStacked ? 24 : 0,
          textAlign: isStacked ? "center" : "left",
        }}
      >
        <h2
          style={{
            fontSize: isMobile ? 20 : isTablet ? 24 : 28,
            fontWeight: 700,
            color: "#fff",
            marginBottom: isMobile ? 8 : 16,
            lineHeight: 1.2,
          }}
        >
          Trusted by <br /> Everyday Investors
        </h2>
        <p
          style={{
            color: "#d1d5db",
            fontSize: isMobile ? 14 : 16,
            marginBottom: isMobile ? 16 : 24,
            maxWidth: 320,
            marginLeft: isStacked ? "auto" : 0,
            marginRight: isStacked ? "auto" : 0,
          }}
        >
          Hear from the people who use Skaff to invest, earn, and withdraw with
          confidence.
        </p>
        {/* Carousel navigation */}
        <div
          style={{
            display: "flex",
            justifyContent: isStacked ? "center" : "flex-start",
            gap: 12,
            marginBottom: isStacked ? 16 : 0,
          }}
        >
          <button
            aria-label="Previous testimonial"
            onClick={() =>
              setIndex((prev) =>
                prev === 0 ? testimonials.length - 1 : prev - 1
              )
            }
            style={{
              background: "#1e293b",
              border: "none",
              borderRadius: "50%",
              width: 40,
              height: 40,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              cursor: "pointer",
              opacity: 0.85,
              transition: "background 0.2s, opacity 0.2s",
            }}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            aria-label="Next testimonial"
            onClick={() =>
              setIndex((prev) =>
                prev === testimonials.length - 1 ? 0 : prev + 1
              )
            }
            style={{
              background: "#1e293b",
              border: "none",
              borderRadius: "50%",
              width: 40,
              height: 40,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              cursor: "pointer",
              opacity: 0.85,
              transition: "background 0.2s, opacity 0.2s",
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      {/* Testimonial content */}
      <div
        style={{
          flex: isStacked ? "none" : 2,
          background: "#181c2f",
          borderRadius: 16,
          padding: isMobile ? 18 : isTablet ? 28 : 40,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          boxSizing: "border-box",
          width: isStacked ? "100%" : "auto",
          maxWidth: isStacked ? "100%" : 600,
          margin: isStacked ? "0 auto" : 0,
        }}
      >
        <p
          style={{
            color: "#fff",
            fontSize: isMobile ? 16 : isTablet ? 18 : 20,
            fontWeight: 500,
            lineHeight: 1.5,
            marginBottom: isMobile ? 16 : 24,
            textAlign: "center",
            wordBreak: "break-word",
            width: "100%",
            maxWidth: "100%",
          }}
        >
          {testimonial.quote}
        </p>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: isMobile ? 16 : 24,
          }}
        >
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            style={{
              width: isMobile ? 40 : 56,
              height: isMobile ? 40 : 56,
              borderRadius: "50%",
              marginBottom: 8,
              objectFit: "cover",
            }}
          />
          <span
            style={{
              color: "#fff",
              fontWeight: 600,
              fontSize: isMobile ? 14 : 16,
            }}
          >
            {testimonial.name}
          </span>
          <span style={{ color: "#94a3b8", fontSize: isMobile ? 12 : 14 }}>
            {testimonial.title}
          </span>
        </div>
        {/* CTA */}
        <div
          style={{
            width: "100%",
            textAlign: "center",
            marginTop: isMobile ? 8 : 16,
          }}
        >
          <h3
            style={{
              color: "#fff",
              fontSize: isMobile ? 16 : 20,
              fontWeight: 600,
              marginBottom: isMobile ? 10 : 16,
            }}
          >
            Ready to grow your money with ease?
          </h3>
          <button
            style={{
              padding: isMobile ? "10px 20px" : "12px 32px",
              borderRadius: 8,
              background: "#fff",
              color: "#0f172a",
              fontWeight: 600,
              fontSize: isMobile ? 15 : 16,
              border: "none",
              outline: "none",
              cursor: "pointer",
              transition: "background 0.2s, color 0.2s",
              width: isMobile ? "100%" : "auto",
              margin: "0 auto",
              display: "inline-block",
            }}
          >
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
