import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const testimonials = [
  {
    quote: "Skaff money host makes it so easy to invest and grow my savings. I've never felt more in control of my money.",
    name: "John Doe",
    role: "Investor",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    quote: "The platform is incredibly user-friendly and the returns are exactly as promised. Highly recommend!",
    name: "Sarah Johnson",
    role: "Business Owner",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    quote: "Withdrawing funds through local agents is so convenient. Great service and support!",
    name: "Michael Chen",
    role: "Freelancer",
    image: "https://randomuser.me/api/portraits/men/15.jpg"
  }
];

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      style={{
        width: "100%",
        maxWidth: "1200px",
        margin: "0 auto",
        boxSizing: "border-box",
        padding: "64px 32px 0 32px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 48,
          alignItems: "center",
          marginBottom: 64,
          width: "100%",
        }}
      >
        {/* Left: Headline and navigation */}
        <div>
          <h2
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "#fff",
              marginBottom: 12,
              lineHeight: 1.2,
            }}
          >
            Trusted by <span style={{ fontWeight: 800 }}>Everyday Investors</span>
          </h2>
          <p
            style={{
              color: "#d1d5db",
              marginBottom: 32,
              maxWidth: 400,
              fontSize: 17,
            }}
          >
            Hear from the people who use Skaff to invest, earn, and withdraw with
            confidence.
          </p>
          <div style={{ display: "flex", alignItems: "center", columnGap: 16 }}>
            <button
              onClick={prevTestimonial}
              style={{
                width: 40,
                height: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                background: "#1e293b",
                border: "1px solid #334155",
                color: "#94a3b8",
                transition: "color 0.2s, background 0.2s",
                fontSize: 18,
                cursor: "pointer",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.background = "#334155";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.color = "#94a3b8";
                e.currentTarget.style.background = "#1e293b";
              }}
            >
              <ChevronLeft style={{ width: 20, height: 20 }} />
            </button>
            <button
              onClick={nextTestimonial}
              style={{
                width: 40,
                height: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                background: "#1e293b",
                border: "1px solid #334155",
                color: "#94a3b8",
                transition: "color 0.2s, background 0.2s",
                fontSize: 18,
                cursor: "pointer",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.background = "#334155";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.color = "#94a3b8";
                e.currentTarget.style.background = "#1e293b";
              }}
            >
              <ChevronRight style={{ width: 20, height: 20 }} />
            </button>
          </div>
        </div>
        {/* Right: Testimonial */}
        <div>
          <blockquote
            style={{
              color: "#fff",
              fontSize: 20,
              fontWeight: 500,
              marginBottom: 16,
              display: "flex",
              flexDirection: "column",
              rowGap: 16,
              lineHeight: 1.5,
            }}
          >
            <span
              style={{
                fontSize: 40,
                color: "#60a5fa",
                fontWeight: 700,
                lineHeight: 1,
              }}
            >
              "
            </span>
            {testimonials[currentTestimonial].quote}
          </blockquote>
          <div style={{ display: "flex", alignItems: "center", marginTop: 16 }}>
            <img
              src={testimonials[currentTestimonial].image}
              alt={testimonials[currentTestimonial].name}
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                marginRight: 12,
                border: "4px solid #60a5fa",
              }}
            />
            <div>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: 16 }}>
                {testimonials[currentTestimonial].name}
              </div>
              <div style={{ color: "#94a3b8", fontSize: 14 }}>
                {testimonials[currentTestimonial].role}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* CTA Section */}
      <div style={{ textAlign: "center", marginTop: 32 }}>
        <h3
          style={{
            fontSize: 24,
            fontWeight: 600,
            color: "#fff",
            marginBottom: 24,
          }}
        >
          Ready to grow your money with ease?
        </h3>
        <Link
          to="/auth/signup"
          style={{
            padding: "12px 32px",
            borderRadius: 12,
            background: "#fff",
            color: "#0f172a",
            fontWeight: 600,
            textDecoration: "none",
            fontSize: 16,
            transition: "background 0.2s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = "#e5e7eb")}
          onMouseOut={(e) => (e.currentTarget.style.background = "#fff")}
        >
          Get Started
        </Link>
      </div>
    </section>
  );
};

export default TestimonialsSection;