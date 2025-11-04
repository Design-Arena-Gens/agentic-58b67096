"use client";

import { useEffect, useRef } from "react";
import { MessageSquare, FileText, Palette, Eye, CheckCircle, Rocket } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "Initial Consultation",
    description: "Share your project requirements, goals, and vision with our team",
    duration: "Day 1",
  },
  {
    icon: FileText,
    title: "Proposal & Planning",
    description: "Receive detailed proposal with timeline, pricing, and project scope",
    duration: "Day 1-2",
  },
  {
    icon: Palette,
    title: "Design & Modeling",
    description: "Our experts create initial 3D models and design concepts",
    duration: "Day 2-4",
  },
  {
    icon: Eye,
    title: "Review & Feedback",
    description: "Review the draft and provide feedback for refinements",
    duration: "Day 4-5",
  },
  {
    icon: CheckCircle,
    title: "Finalization",
    description: "Final touches and quality checks to ensure perfection",
    duration: "Day 6-7",
  },
  {
    icon: Rocket,
    title: "Delivery",
    description: "Receive all files and formats ready for your marketing needs",
    duration: "Day 7",
  },
];

export default function Process() {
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
    <section id="process" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="section-title">
            Our <span className="gradient-text">Simple Process</span>
          </h2>
          <p className="section-subtitle">
            From concept to completion in just 7 days with our streamlined workflow
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block relative animate-on-scroll">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary-200 via-accent-200 to-primary-200 transform -translate-y-1/2"></div>

          <div className="grid grid-cols-6 gap-4 relative">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-accent-600 rounded-full flex items-center justify-center mb-6 shadow-xl relative z-10 hover:scale-110 transition-transform duration-300">
                  <step.icon className="text-white" size={32} />
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 w-full">
                  <div className="text-sm font-bold text-primary-600 mb-2">{step.duration}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden space-y-8 animate-on-scroll">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-accent-600 rounded-full flex items-center justify-center shadow-xl">
                  <step.icon className="text-white" size={24} />
                </div>
                {index < steps.length - 1 && (
                  <div className="w-1 h-full bg-gradient-to-b from-primary-200 to-accent-200 my-2"></div>
                )}
              </div>
              <div className="flex-1 pb-8">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="text-sm font-bold text-primary-600 mb-2">{step.duration}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 animate-on-scroll">
          <a href="#contact" className="btn-primary inline-block">
            Start Your Project Now
          </a>
        </div>
      </div>
    </section>
  );
}
