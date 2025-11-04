"use client";

import { useEffect, useRef } from "react";
import { Box, Building2, Glasses, Printer, Layout, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Box,
    title: "3D Walkthrough",
    description: "Immersive virtual tours that bring your architectural designs to life. Perfect for showcasing properties before construction.",
    features: [
      "High-quality photorealistic rendering",
      "Interactive navigation experience",
      "Multiple viewing angles",
      "Day & night lighting options"
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Layout,
    title: "3D Blueprint & Floor Plans",
    description: "Detailed technical drawings and 3D floor plans that make understanding spatial layouts effortless for clients and stakeholders.",
    features: [
      "Accurate dimensions & measurements",
      "Furniture placement visualization",
      "Multiple floor levels",
      "Customizable design options"
    ],
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Building2,
    title: "Building Elevation",
    description: "Stunning exterior visualizations showcasing your building's architecture from all angles with realistic materials and lighting.",
    features: [
      "Front, side & rear elevations",
      "Material & texture detailing",
      "Landscaping integration",
      "Environmental context"
    ],
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Glasses,
    title: "VR Demo Experience",
    description: "Cutting-edge virtual reality demonstrations that let clients walk through properties in an immersive, interactive environment.",
    features: [
      "Full 360° VR experience",
      "Real-time interaction",
      "Oculus & HTC Vive support",
      "Customizable environments"
    ],
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Printer,
    title: "3D Printing Services",
    description: "Physical scale models of your projects for presentations, marketing, and client approvals with precise architectural details.",
    features: [
      "Multiple scale options",
      "High-precision printing",
      "Durable materials",
      "Fast turnaround time"
    ],
    color: "from-indigo-500 to-blue-500",
  },
  {
    icon: Building2,
    title: "Complete Project Solutions",
    description: "End-to-end visualization services for complexes, apartments, and societies with comprehensive marketing materials.",
    features: [
      "Marketing brochures",
      "Website integration",
      "Social media content",
      "Presentation materials"
    ],
    color: "from-pink-500 to-rose-500",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="section-title">
            Our <span className="gradient-text">Premium Services</span>
          </h2>
          <p className="section-subtitle">
            Comprehensive 3D visualization solutions tailored for real estate developers, architects, and property marketers
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="card p-8 group animate-on-scroll"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="text-white" size={32} />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>

              {/* Description */}
              <p className="text-gray-600 mb-6">{service.description}</p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-gray-700">
                    <span className="text-primary-600 mt-1">✓</span>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                className="inline-flex items-center space-x-2 text-primary-600 font-semibold group-hover:text-primary-700 transition-colors"
              >
                <span>Get Started</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center animate-on-scroll">
          <div className="inline-block bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-8 md:p-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl">
              We offer tailored packages for large-scale projects and ongoing partnerships. Let's discuss your specific requirements.
            </p>
            <a href="#contact" className="btn-primary inline-block">
              Request Custom Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
