"use client";

import { useState, useEffect } from "react";
import { Phone, X, MessageCircle } from "lucide-react";

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Expanded Menu */}
      {isExpanded && (
        <div className="mb-4 space-y-3 animate-slide-up">
          <a
            href="#contact"
            onClick={() => setIsExpanded(false)}
            className="flex items-center space-x-3 bg-white rounded-full shadow-2xl px-6 py-4 hover:shadow-primary-500/50 transform hover:scale-105 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-gradient-to-r from-primary-600 to-accent-600 rounded-full flex items-center justify-center">
              <MessageCircle className="text-white" size={24} />
            </div>
            <div className="text-left">
              <div className="font-bold text-gray-900">Book a Demo</div>
              <div className="text-sm text-gray-600">Schedule consultation</div>
            </div>
          </a>

          <a
            href="tel:+1234567890"
            className="flex items-center space-x-3 bg-white rounded-full shadow-2xl px-6 py-4 hover:shadow-green-500/50 transform hover:scale-105 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center">
              <Phone className="text-white" size={24} />
            </div>
            <div className="text-left">
              <div className="font-bold text-gray-900">Call Now</div>
              <div className="text-sm text-gray-600">Get instant support</div>
            </div>
          </a>
        </div>
      )}

      {/* Main Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-16 h-16 bg-gradient-to-r from-primary-600 to-accent-600 rounded-full shadow-2xl flex items-center justify-center hover:shadow-primary-500/50 transform hover:scale-110 transition-all duration-300 ${
          isExpanded ? "rotate-45" : ""
        }`}
      >
        {isExpanded ? (
          <X className="text-white" size={28} />
        ) : (
          <Phone className="text-white" size={28} />
        )}
      </button>

      {/* Pulse Animation Ring */}
      {!isExpanded && (
        <div className="absolute inset-0 rounded-full bg-primary-600 animate-ping opacity-20"></div>
      )}
    </div>
  );
}
