import React from "react";

export default function AboutUs() {
  return (
    <div className="w-full min-h-screen bg-[url('src/image/reddesign.gif')] bg-cover bg-center bg-no-repeat text-gray-800 px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-white mb-12">
          About Us
        </h1>

        {/* ✅ NGO Main Description */}
        <p className="text-white text-lg text-center max-w-3xl mx-auto mb-12">
          <span className="font-semibold text-yellow-400">OUR NGO </span> is a dedicated non-profit
          organization striving to uplift underprivileged communities by providing access to education,
          healthcare, and livelihood opportunities. Our core mission is to create a sustainable, inclusive
          society where every individual can live with dignity and purpose.
        </p>

        {/* ✅ Impact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-green-50 p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-green-800 mb-2">Education for All</h2>
            <p className="text-sm text-gray-700">
              Facilitating access to quality education by providing study materials, setting up learning centers, and supporting children in need.
            </p>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-blue-800 mb-2">Healthcare Initiatives</h2>
            <p className="text-sm text-gray-700">
              Organizing free medical camps, health awareness drives, and supporting basic healthcare infrastructure in rural areas.
            </p>
          </div>

          <div className="bg-yellow-50 p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-yellow-800 mb-2">Community Empowerment</h2>
            <p className="text-sm text-gray-700">
              Empowering women, youth, and marginalized groups through skill development and sustainable livelihood programs.
            </p>
          </div>
        </div>

        {/* ✅ Vision and Mission Section */}
        <div className="py-16 flex flex-col md:flex-row justify-between gap-10">
          {/* Vision */}
          <div className="md:w-1/2 bg-transparent border border-green-400 p-8 rounded-xl shadow-md">
            <h3 className="text-2xl font-semibold text-green-400 mb-4">Our Vision</h3>
            <p className="text-white/80 leading-relaxed">
              To build a society where every individual, regardless of their background, has equal opportunities
              to lead a healthy, educated, and dignified life. We envision a future driven by compassion,
              inclusivity, and collective growth.
            </p>
          </div>

          {/* Mission */}
          <div className="md:w-1/2 bg-transparent border border-blue-400 p-8 rounded-xl shadow-md">
            <h3 className="text-2xl font-semibold text-blue-400 mb-4">Our Mission</h3>
            <p className="text-white/80 leading-relaxed">
              Our mission is to actively address social inequalities by providing essential services in
              education, healthcare, and livelihood support. Through community-driven initiatives and strategic partnerships,
              we aim to uplift lives and foster sustainable development.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
