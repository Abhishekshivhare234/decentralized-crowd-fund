import React from "react";
import { useNavigate } from "react-router-dom";

export const Home = () => {
  const navigate = useNavigate();

  const handleLaunchClick = () => {
    navigate("/home");
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-32 px-6 text-center w-full">
        <div className="absolute inset-0 w-full">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-pink-900/50 to-indigo-900/50 w-full"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-10 left-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-bounce"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-spin"></div>
          </div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <div className="mb-12">
            <div className="relative w-32 h-32 mx-auto mb-8">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-50 animate-pulse"></div>
              <div className="relative w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl">
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              CrowdFundX
            </span>
          </h1>
          
          <p className="text-2xl md:text-3xl max-w-4xl mx-auto mb-12 text-gray-300 leading-relaxed">
            The future of decentralized crowdfunding is here. 
            <span className="text-purple-400 font-bold"> Fund dreams. Build tomorrow.</span>
          </p>
          
          <button 
            onClick={handleLaunchClick}
            className="group relative bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-6 px-12 rounded-2xl text-xl hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-2xl border border-purple-500/30 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 animate-pulse"></div>
            <span className="relative flex items-center space-x-3">
              <span>Launch Your Campaign</span>
              <svg className="w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 relative w-full">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Why Choose <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">CrowdFundX</span>?
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Experience the next generation of crowdfunding with cutting-edge blockchain technology
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 w-full">
            {/* Feature 1 */}
            <div className="group relative bg-gray-800/50 backdrop-blur-xl p-8 rounded-3xl border border-purple-500/30 hover:border-purple-500/60 transition-all duration-500 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-2xl">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Create Campaigns</h3>
                <p className="text-gray-300 leading-relaxed">
                  Launch your ideas into the blockchain universe. Our platform makes it effortless to create, manage, and scale your crowdfunding campaigns.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group relative bg-gray-800/50 backdrop-blur-xl p-8 rounded-3xl border border-purple-500/30 hover:border-purple-500/60 transition-all duration-500 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-2xl">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Discover Projects</h3>
                <p className="text-gray-300 leading-relaxed">
                  Explore groundbreaking projects from innovators worldwide. Support causes that matter and be part of the revolution.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="group relative bg-gray-800/50 backdrop-blur-xl p-8 rounded-3xl border border-purple-500/30 hover:border-purple-500/60 transition-all duration-500 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-2xl">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Secure Blockchain</h3>
                <p className="text-gray-300 leading-relaxed">
                  Built on Ethereum smart contracts. Every transaction is transparent, secure, and immutable. Trust the blockchain.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-purple-900/50 to-pink-900/50 w-full">
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="group">
              <div className="text-5xl md:text-6xl font-black text-purple-400 mb-4 group-hover:scale-110 transition-transform">
                100+
              </div>
              <div className="text-gray-300 text-xl font-semibold">Active Campaigns</div>
            </div>
            <div className="group">
              <div className="text-5xl md:text-6xl font-black text-pink-400 mb-4 group-hover:scale-110 transition-transform">
                50K+
              </div>
              <div className="text-gray-300 text-xl font-semibold">ETH Raised</div>
            </div>
            <div className="group">
              <div className="text-5xl md:text-6xl font-black text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                10K+
              </div>
              <div className="text-gray-300 text-xl font-semibold">Supporters</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 w-full">
        <div className="max-w-5xl mx-auto text-center w-full">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-8">
            Ready to <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Launch</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Join the revolution of decentralized crowdfunding. Create, fund, and build the future together.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={handleLaunchClick}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-5 rounded-2xl font-bold text-xl hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-2xl border border-purple-500/30"
            >
              Start Your Campaign
            </button>
            <button 
              onClick={() => navigate('/campaigns')}
              className="bg-gray-800/50 backdrop-blur-xl text-white px-10 py-5 rounded-2xl font-bold text-xl hover:bg-gray-700/50 transform hover:scale-105 transition-all duration-300 shadow-2xl border border-purple-500/30"
            >
              Browse Campaigns
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900/80 backdrop-blur-xl text-white py-16 px-6 w-full border-t border-purple-500/30">
        <div className="max-w-6xl mx-auto text-center w-full">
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

