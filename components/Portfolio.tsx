"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Eye, ArrowRight, Building2, Home, Building } from "lucide-react";

const portfolioItems = [
  {
    id: 1,
    title: "Luxury Apartment Complex",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    description: "360° walkthrough with VR integration for premium apartments",
    icon: Building2,
    services: ["3D Walkthrough", "VR Demo", "Floor Plans"],
  },
  {
    id: 2,
    title: "Modern Villa Elevation",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
    description: "Photorealistic exterior visualization with landscaping",
    icon: Home,
    services: ["Building Elevation", "3D Renders"],
  },
  {
    id: 3,
    title: "Commercial Plaza",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    description: "Complete visualization suite for shopping complex",
    icon: Building,
    services: ["3D Walkthrough", "Elevation", "3D Prints"],
  },
  {
    id: 4,
    title: "Residential Society",
    category: "Society",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
    description: "Master plan visualization with amenities showcase",
    icon: Building2,
    services: ["Master Planning", "3D Walkthrough"],
  },
  {
    id: 5,
    title: "Penthouse Interior",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
    description: "Luxury interior 3D visualization and VR experience",
    icon: Home,
    services: ["Interior Design", "VR Demo"],
  },
  {
    id: 6,
    title: "Township Development",
    category: "Township",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
    description: "Large-scale residential township with 3D printed model",
    icon: Building,
    services: ["3D Walkthrough", "3D Prints", "Master Plan"],
  },
];

const categories = ["All", "Residential", "Commercial", "Society", "Interior", "Township"];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filteredItems, setFilteredItems] = useState(portfolioItems);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedCategory === "All") {
      setFilteredItems(portfolioItems);
    } else {
      setFilteredItems(portfolioItems.filter(item => item.category === selectedCategory));
    }
  }, [selectedCategory]);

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
    <section id="portfolio" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 animate-on-scroll">
          <h2 className="section-title">
            Our <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="section-subtitle">
            Explore our collection of stunning 3D visualizations and completed projects
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-on-scroll">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="card overflow-hidden group animate-on-scroll"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex space-x-2">
                      <button className="flex-1 bg-white text-primary-600 py-2 px-4 rounded-lg font-semibold hover:bg-primary-50 transition-colors flex items-center justify-center space-x-2">
                        <Eye size={18} />
                        <span>View</span>
                      </button>
                      <button className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center space-x-2">
                        <Play size={18} />
                        <span>Demo</span>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <item.icon className="text-primary-600" size={24} />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>

                {/* Services Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.services.map((service, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  className="inline-flex items-center space-x-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors"
                >
                  <span>Get Similar Project</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center animate-on-scroll">
          <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Bring Your Project to Life?
            </h3>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who trusted us with their architectural visualization needs
            </p>
            <a
              href="#contact"
              className="inline-block px-8 py-4 bg-white text-primary-600 font-bold rounded-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Start Your Project Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
