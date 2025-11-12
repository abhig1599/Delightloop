'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from './navbar';

const HeroSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(20);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleMessageSubmit = () => {
    if (message.trim()) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsModalOpen(false);
        setMessage('');
        setIsSubmitted(false);
      }, 2000);
    }
  };

  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/Bg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      ></div>
      {/* Background decorative elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-radial from-purple-500/30 via-transparent to-transparent opacity-40"></div>
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><filter id="blur"><feGaussianBlur in="SourceGraphic" stdDeviation="3"/></filter></defs><rect x="20" y="20" width="40" height="40" fill="rgba(255,255,255,0.05)" rx="10" filter="url(%23blur)"/><circle cx="70" cy="70" r="20" fill="rgba(255,255,255,0.03)" filter="url(%23blur)"/></svg>')`,
            backgroundSize: '300px 300px'
          }}
        ></div>
      </div>

      {/* Navigation Bar Component */}
      <Navbar />

      {/* Main Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-4 sm:px-4 py-8 sm:py-12 md:py-20 pt-20 sm:pt-24 md:pt-32">
        <div className="w-full max-w-2xl space-y-6 sm:space-y-8 md:space-y-2">
          {/* Header Content */}
          <div className="text-center space-y-2 sm:space-y-4 md:space-y-6 animate-fadeInDown ">
            <h1 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">
              Hello Shashwat!
            </h1>
            <p className="text-xs sm:text-sm md:text-[16px] text-white/90 leading-relaxed max-w-2xl mx-auto px-2">
              Every Color Tells A Story — And So Does Every Connection. This Color Astrology Book Is Our Way Of Letting You Feel What A Truly Personal Gift Can Be — The Kind Delightloop Helps You Create.
            </p>
          </div>

          {/* Video Section */}
          <div className="w-full max-w-3xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            <div className="relative bg-black/40 border-4 sm:border-6 md:border-8 border-white rounded-2xl sm:rounded-3xl overflow-hidden aspect-video hover:border-white/60 hover:shadow-2xl transition-all duration-300 hover:scale-105 group cursor-pointer">
              {/* Video Player */}
              <div className="w-full h-full bg-linear-to-br from-purple-900 to-purple-800 flex items-center justify-center">
                {/* Placeholder for video - replace with actual video */}
                <div className="text-white text-center">
                  <p className="text-sm sm:text-lg">Video Player</p>
                </div>
              </div>

              {/* Play Button */}
              <button 
                className="absolute inset-0 flex items-center justify-center z-20 group"
                onClick={() => setIsPlaying(!isPlaying)}
                aria-label="Play video"
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-white/25 border-2 sm:border-3 border-white rounded-full flex items-center justify-center backdrop-blur-md hover:bg-white/40 hover:scale-110 active:scale-95 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-white/50">
                  <svg 
                    className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white ml-1" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </button>

              {/* Video Controls */}
              <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent px-2 sm:px-4 py-2 sm:py-3 z-10">
                <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
                  {/* Play Button */}
                  <button className="text-white hover:scale-125 active:scale-95 transition-transform duration-200 shrink-0">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>

                  {/* Progress Bar */}
                  <div 
                    className="flex-1 h-1 bg-white/20 rounded-full cursor-pointer hover:h-1.5 transition-all"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setProgress((e.clientX - rect.left) / rect.width * 100);
                    }}
                  >
                    <div 
                      className="h-full bg-white rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>

                  {/* Volume Button */}
                  <button className="text-white hover:scale-125 active:scale-95 transition-transform duration-200 shrink-0">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.26 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                    </svg>
                  </button>

                  {/* Settings Button */}
                  <button className="text-white hover:scale-125 active:scale-95 transition-transform duration-200 shrink-0">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.14,12.94c0.04,-0.3 0.06,-0.61 0.06,-0.94c0,-0.32 -0.02,-0.64 -0.07,-0.94l2.03,-1.58c0.18,-0.14 0.23,-0.41 0.12,-0.64l-1.92,-3.32c-0.12,-0.22 -0.37,-0.29 -0.59,-0.22l-2.39,0.96c-0.5,-0.38 -1.03,-0.7 -1.62,-0.94L14.4,2.81c-0.04,-0.24 -0.24,-0.41 -0.48,-0.41h-3.84c-0.24,0 -0.43,0.17 -0.47,0.41L9.25,5.35C8.66,5.59 8.12,5.92 7.63,6.29L5.24,5.33c-0.22,-0.08 -0.47,0 -0.59,0.22L2.74,8.87C2.62,9.08 2.66,9.34 2.86,9.48l2.03,1.58C4.84,11.36 4.8,11.69 4.8,12s0.02,0.64 0.07,0.94l-2.03,1.58c-0.18,0.14 -0.23,0.41 -0.12,0.64l1.92,3.32c0.12,0.22 0.37,0.29 0.59,0.22l2.39,-0.96c0.5,0.38 1.03,0.7 1.62,0.94l0.36,2.54c0.05,0.24 0.24,0.41 0.48,0.41h3.84c0.24,0 0.44,-0.17 0.47,-0.41l0.36,-2.54c0.59,-0.24 1.13,-0.56 1.62,-0.94l2.39,0.96c0.22,0.08 0.47,0 0.59,-0.22l1.92,-3.32c0.12,-0.22 0.07,-0.5 -0.12,-0.64L19.14,12.94zM12,15.6c-1.98,0 -3.6,-1.62 -3.6,-3.6s1.62,-3.6 3.6,-3.6s3.6,1.62 3.6,3.6S13.98,15.6 12,15.6z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Buttons Section */}
          <div className="w-full space-y-2 sm:space-y-3 animate-fadeInUp" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
            {/* First Row - Two Buttons Side by Side (Desktop), Full Width (Mobile) */}
            <div className="w-full flex flex-col md:flex-row gap-2 sm:gap-3 md:gap-4">
              {/* Primary Button */}
              <Link href="/preview" className="w-full md:w-1/2">
                <button className="w-full h-12 sm:h-14 py-2 sm:py-3 px-4 sm:px-6 bg-[#6941C6] text-white font-semibold rounded-lg text-sm sm:text-base md:text-lg hover:from-purple-300 hover:to-purple-400 hover:-translate-y-1 hover:shadow-2xl active:-translate-y-0.5 transition-all duration-300 transform">
                  DelightLoop 2.0 Intro
                </button>
              </Link>

              {/* Secondary Button */}
              <button className="w-full md:w-1/2 h-12 sm:h-14 py-2 sm:py-3 px-4 sm:px-6 bg-[#332060] text-white font-semibold rounded-lg text-sm sm:text-base md:text-lg border-2 border-white/20 hover:border-white/40 hover:-translate-y-1 hover:shadow-2xl active:-translate-y-0.5 transition-all duration-300 transform">
                Book A Meeting
              </button>
            </div>

            {/* Full Width Button */}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full h-12 sm:h-14 py-2 sm:py-3 px-4 sm:px-6 bg-transparent text-[#332060] rounded-lg text-sm sm:text-base md:text-lg border-2 border-[#6941C6] hover:bg-white/10 hover:-translate-y-1 hover:shadow-2xl active:-translate-y-0.5 transition-all duration-300 transform">
              Leave Your Message To Host
            </button>
          </div>
        </div>
      </div>

      {/* Message Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm animate-fadeInUp">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-fadeInUp">
            {!isSubmitted ? (
              <>
                {/* Modal Header */}
                <div className="bg-linear-to-r from-purple-600 to-purple-800 p-6 text-white">
                  <h2 className="text-2xl font-bold">Share Your Message</h2>
                  <p className="text-purple-100 text-sm mt-1">We'd love to hear from you!</p>
                </div>

                {/* Modal Body */}
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Your Message</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      className="w-full h-32 p-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none resize-none text-gray-700"
                    />
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="bg-gray-50 px-6 py-4 flex gap-3">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-2 px-4 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold rounded-lg transition-all duration-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleMessageSubmit}
                    disabled={!message.trim()}
                    className="flex-1 py-2 px-4 bg-[#6941C6] hover:bg-[#5a35a0] disabled:bg-gray-400 text-white font-semibold rounded-lg transition-all duration-300"
                  >
                    Send Message
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Success Message */}
                <div className="p-12 text-center space-y-4 animate-fadeInUp">
                  <div className="text-6xl mb-4">✨</div>
                  <h3 className="text-2xl font-bold text-gray-900">Thank You!</h3>
                  <p className="text-gray-600 text-lg">Thanks for your contribution!</p>
                  <p className="text-sm text-gray-500">We appreciate your feedback and will get back to you soon.</p>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Tailwind Animation Styles */}
      <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInDown {
          animation: fadeInDown 0.8s ease-out;
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        @supports (background: radial-gradient(from 30% at center, red, blue)) {
          .bg-gradient-radial {
            background: radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.3) 0%, transparent 50%), 
                        radial-gradient(circle at 80% 20%, rgba(147, 51, 234, 0.2) 0%, transparent 50%);
          }
        }

        @media (max-width: 640px) {
          .animate-pulse {
            animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;