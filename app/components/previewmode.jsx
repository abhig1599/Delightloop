'use client';

import React, { useState } from 'react';
import Navbar from './navbar';

const PreviewMode = () => {
  const [currentTab, setCurrentTab] = useState('overview');

  return (
    <section className="relative w-full min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      {/* Navigation Bar Component */}
      <Navbar />

      {/* Main Content */}
      <div className="relative z-10 w-full pt-20 sm:pt-24 md:pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          {/* Course Header Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
            {/* Course Image */}
            <div className="md:col-span-2">
              <div className="relative w-full aspect-video bg-linear-to-br from-purple-500 to-purple-700 rounded-2xl overflow-hidden shadow-lg">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-6xl mb-4">🎨</div>
                    <p className="text-xl font-semibold">Color Astrology Book Preview</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Course Info Card */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-32">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">DelightLoop 2.0</h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Instructor</p>
                    <p className="text-lg text-gray-900 font-medium">Pinkesh Shah</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Duration</p>
                    <p className="text-lg text-gray-900 font-medium">1h 27m</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Level</p>
                    <p className="text-lg text-gray-900 font-medium">Beginner Friendly</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 font-semibold">Rating</p>
                    <p className="text-lg text-gray-900 font-medium">⭐⭐⭐⭐⭐ (4.9/5)</p>
                  </div>
                  <button className="w-full bg-[#6941C6] hover:bg-[#5a35a0] text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:shadow-lg">
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="bg-white rounded-xl shadow-md mb-8 overflow-hidden">
            <div className="flex flex-col sm:flex-row border-b border-gray-200">
              <button
                onClick={() => setCurrentTab('overview')}
                className={`flex-1 py-4 px-6 text-center font-semibold transition-all duration-300 ${
                  currentTab === 'overview'
                    ? 'text-[#6941C6] border-b-2 border-[#6941C6] bg-purple-50'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setCurrentTab('curriculum')}
                className={`flex-1 py-4 px-6 text-center font-semibold transition-all duration-300 ${
                  currentTab === 'curriculum'
                    ? 'text-[#6941C6] border-b-2 border-[#6941C6] bg-purple-50'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Curriculum
              </button>
              <button
                onClick={() => setCurrentTab('reviews')}
                className={`flex-1 py-4 px-6 text-center font-semibold transition-all duration-300 ${
                  currentTab === 'reviews'
                    ? 'text-[#6941C6] border-b-2 border-[#6941C6] bg-purple-50'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Reviews
              </button>
            </div>

            {/* Tab Content */}
            <div className="p-6 md:p-8">
              {/* Overview Tab */}
              {currentTab === 'overview' && (
                <div className="space-y-6 animate-fadeInUp">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">About This Course</h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Discover the magical world of color astrology through our comprehensive DelightLoop 2.0 course. Learn how colors influence our emotions, personalities, and destinies based on ancient astrological wisdom combined with modern personalization techniques.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      This course is designed to help you create truly personal gifts that resonate with the recipient's unique color profile. Whether you're a beginner or experienced in astrology, this course will guide you through every step of the personalization journey.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">What You'll Learn</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-3">
                        <span className="text-[#6941C6] font-bold text-lg">✓</span>
                        <span className="text-gray-700">Understanding color psychology and its connection to astrology</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-[#6941C6] font-bold text-lg">✓</span>
                        <span className="text-gray-700">Personalizing gifts based on zodiac signs and birth charts</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-[#6941C6] font-bold text-lg">✓</span>
                        <span className="text-gray-700">Creating meaningful color palettes for different personalities</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-[#6941C6] font-bold text-lg">✓</span>
                        <span className="text-gray-700">Practical techniques for implementing color astrology</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-[#6941C6] font-bold text-lg">✓</span>
                        <span className="text-gray-700">Building a successful personalization business</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Course Features</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                        <p className="font-semibold text-gray-900">📚 87 High-Quality Lessons</p>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                        <p className="font-semibold text-gray-900">🎓 Certification Included</p>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                        <p className="font-semibold text-gray-900">💬 Lifetime Community Access</p>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                        <p className="font-semibold text-gray-900">🔄 Lifetime Updates</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Curriculum Tab */}
              {currentTab === 'curriculum' && (
                <div className="space-y-4 animate-fadeInUp">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Course Curriculum</h3>
                  
                  {[1, 2, 3, 4, 5].map((section) => (
                    <div key={section} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                      <div className="bg-gray-50 p-4 cursor-pointer hover:bg-gray-100">
                        <h4 className="font-bold text-gray-900">Section {section}: Module Title</h4>
                        <p className="text-sm text-gray-600 mt-1">8 lessons • 1h 45m</p>
                      </div>
                      <div className="p-4 border-t border-gray-200 space-y-2">
                        <p className="text-gray-700">📺 Lesson 1: Introduction to the Module</p>
                        <p className="text-gray-700">📺 Lesson 2: Key Concepts and Principles</p>
                        <p className="text-gray-700">📺 Lesson 3: Practical Application</p>
                        <p className="text-gray-700">📝 Quiz: Test Your Knowledge</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Reviews Tab */}
              {currentTab === 'reviews' && (
                <div className="space-y-6 animate-fadeInUp">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Student Reviews</h3>
                  
                  {[1, 2, 3].map((review) => (
                    <div key={review} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="font-bold text-gray-900">Sarah Johnson</p>
                          <p className="text-sm text-gray-600">Verified Student</p>
                        </div>
                        <div className="text-lg">⭐⭐⭐⭐⭐</div>
                      </div>
                      <p className="text-gray-700">
                        This course completely changed how I approach gift-giving! The color astrology concepts are beautifully explained, and the practical examples make it easy to apply. Highly recommended for anyone interested in personalization and astrology.
                      </p>
                      <p className="text-sm text-gray-500 mt-3">Posted 2 months ago</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-linear-to-r from-purple-600 to-purple-800 rounded-2xl p-8 text-center text-white shadow-lg">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Start Your Journey?</h3>
            <p className="text-purple-100 mb-6 text-lg">Join thousands of students learning the art of color astrology</p>
            <button className="bg-white hover:bg-gray-100 text-purple-600 font-bold py-3 px-8 rounded-lg transition-all duration-300 hover:shadow-xl">
              Enroll Now - Limited Time Offer
            </button>
          </div>
        </div>
      </div>

      {/* Tailwind Animation Styles */}
      <style jsx>{`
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

        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default PreviewMode;
