import React from "react";

export const AboutPage = () => {
  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-32 px-6 text-center">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-pink-900/50 to-indigo-900/50"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-10 left-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-bounce"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-spin"></div>
          </div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="mb-12">
            <div className="relative w-32 h-32 mx-auto mb-8">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-50 animate-pulse"></div>
              <div className="relative w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl">
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tight">
            About <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              CrowdFundX
            </span>
          </h1>
          
          <p className="text-2xl md:text-3xl max-w-4xl mx-auto text-gray-300 leading-relaxed">
            The future of decentralized crowdfunding. 
            <span className="text-purple-400 font-bold"> Empowering dreams through blockchain technology.</span>
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 px-6 w-full">
        <div className="max-w-6xl mx-auto w-full">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8">
              Our <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Story</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              CrowdFundX is a revolutionary decentralized crowdfunding platform that empowers individuals to raise money for their dreams, causes, or innovations. Built with cutting-edge blockchain technology, we ensure transparent transactions, smart contracts, and trustless interactions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-20 w-full">
            {/* Mission */}
            <div className="group relative bg-gray-800/50 backdrop-blur-xl p-10 rounded-3xl border border-purple-500/30 hover:border-purple-500/60 transition-all duration-500 hover:scale-105 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-2xl">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black mb-4 text-white">Our Mission</h3>
                <p className="text-gray-300 leading-relaxed">
                  To democratize fundraising and remove middlemen, enabling anyone across the globe to contribute or raise funds securely and transparently. We believe in the power of community-driven funding and the blockchain revolution.
                </p>
              </div>
            </div>

            {/* Blockchain */}
            <div className="group relative bg-gray-800/50 backdrop-blur-xl p-10 rounded-3xl border border-purple-500/30 hover:border-purple-500/60 transition-all duration-500 hover:scale-105 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-2xl">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black mb-4 text-white">Why Blockchain?</h3>
                <p className="text-gray-300 leading-relaxed">
                  With Ethereum smart contracts, funds are locked and only accessible when campaign goals are met. Every transaction is recorded and verifiable on the blockchain, ensuring complete transparency and trust.
                </p>
              </div>
            </div>

            {/* Impact */}
            <div className="group relative bg-gray-800/50 backdrop-blur-xl p-10 rounded-3xl border border-purple-500/30 hover:border-purple-500/60 transition-all duration-500 hover:scale-105 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-2xl">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black mb-4 text-white">Global Impact</h3>
                <p className="text-gray-300 leading-relaxed">
                  We aim to support causes from rural education to healthcare campaigns, giving everyone equal access to financial support regardless of their location or background. Building a better world, one campaign at a time.
                </p>
              </div>
            </div>

            {/* Community */}
            <div className="group relative bg-gray-800/50 backdrop-blur-xl p-10 rounded-3xl border border-purple-500/30 hover:border-purple-500/60 transition-all duration-500 hover:scale-105 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-2xl">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-black mb-4 text-white">Join Our Community</h3>
                <p className="text-gray-300 leading-relaxed">
                  Be a part of a decentralized future. Fund ideas you believe in, or start your own campaign to create real-world impact. Together, we can build a better world through blockchain technology.
                </p>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="relative bg-gray-800/50 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-purple-500/30 w-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 animate-pulse"></div>
            <div className="relative">
              <h3 className="text-4xl font-black text-center text-white mb-16">
                Platform <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Features</span>
              </h3>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-2xl">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-black text-white mb-3">Secure Smart Contracts</h4>
                  <p className="text-gray-300 text-sm">All transactions are secured by Ethereum smart contracts</p>
                </div>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-2xl">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-black text-white mb-3">Transparent Tracking</h4>
                  <p className="text-gray-300 text-sm">Real-time progress tracking and transparent fund management</p>
                </div>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-2xl">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-black text-white mb-3">Instant Payments</h4>
                  <p className="text-gray-300 text-sm">Direct ETH payments with instant confirmation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-gradient-to-r from-purple-900/50 to-pink-900/50 w-full">
        <div className="max-w-5xl mx-auto text-center text-white">
          <h2 className="text-5xl md:text-6xl font-black mb-8">
            Ready to <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Launch</span>?
          </h2>
          <p className="text-xl mb-12 text-gray-300 max-w-3xl mx-auto">
            Join thousands of creators and supporters who are already using CrowdFundX to bring their ideas to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-2xl border border-purple-500/30">
              Start Your Campaign
            </button>
            <button className="bg-gray-800/50 backdrop-blur-xl text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-gray-700/50 transform hover:scale-105 transition-all duration-300 shadow-2xl border border-purple-500/30">
              Browse Campaigns
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900/80 backdrop-blur-xl text-white py-16 px-6 w-full border-t border-purple-500/30">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <span className="text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">CrowdFundX</span>
          </div>
          <p className="text-gray-400 mb-8 text-lg">
            Empowering the future through decentralized crowdfunding
          </p>
          <div className="border-t border-purple-500/30 pt-8">
            <p className="text-gray-500">&copy; 2025 CrowdFundX. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
