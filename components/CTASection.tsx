"use client";

import { ArrowRight, Phone, Mail, Calendar } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-900 via-primary-800 to-accent-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent-500 rounded-full filter blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-500 rounded-full filter blur-3xl animate-float" style={{ animationDelay: "1.5s" }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main CTA */}
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Vision Into Reality?
          </h2>
          <p className="text-xl text-gray-200 mb-12">
            Get started with a free consultation and see how our 3D visualization services can elevate your project
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#contact"
              className="group px-8 py-4 bg-white text-primary-600 font-bold rounded-lg shadow-2xl hover:shadow-white/20 transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-2 w-full sm:w-auto justify-center"
            >
              <Calendar size={20} />
              <span>Book Free Demo</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a
              href="tel:+1234567890"
              className="group px-8 py-4 bg-white/10 backdrop-blur-lg text-white font-bold rounded-lg border-2 border-white/30 hover:bg-white/20 transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-2 w-full sm:w-auto justify-center"
            >
              <Phone size={20} />
              <span>Call Now</span>
            </a>
          </div>

          {/* Value Props */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-white mb-2">Free</div>
              <div className="text-gray-200">Initial Consultation</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-white mb-2">5-7 Days</div>
              <div className="text-gray-200">Quick Delivery</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-white mb-2">100%</div>
              <div className="text-gray-200">Satisfaction Guarantee</div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-12 pt-12 border-t border-white/20">
            <p className="text-gray-300 mb-4">Prefer to reach out directly?</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href="mailto:info@aayamarts.com"
                className="flex items-center space-x-2 text-white hover:text-accent-300 transition-colors"
              >
                <Mail size={20} />
                <span>info@aayamarts.com</span>
              </a>
              <div className="hidden sm:block w-px h-6 bg-white/30"></div>
              <a
                href="tel:+1234567890"
                className="flex items-center space-x-2 text-white hover:text-accent-300 transition-colors"
              >
                <Phone size={20} />
                <span>+1 (234) 567-890</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
