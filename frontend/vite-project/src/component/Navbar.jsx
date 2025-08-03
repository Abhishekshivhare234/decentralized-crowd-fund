import { NavLink } from "react-router-dom";
import { useState } from "react";

export const Navbar = ({ account, connectWallet, balance, isLoading }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-900/80 backdrop-blur-xl border-b border-purple-500/30 shadow-2xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-30 animate-pulse"></div>
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              CrowdFundX
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `relative px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  isActive 
                    ? "text-purple-400 bg-purple-500/20 shadow-lg border border-purple-500/30" 
                    : "text-gray-300 hover:text-purple-400 hover:bg-purple-500/10"
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/home"
              className={({ isActive }) =>
                `relative px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  isActive 
                    ? "text-purple-400 bg-purple-500/20 shadow-lg border border-purple-500/30" 
                    : "text-gray-300 hover:text-purple-400 hover:bg-purple-500/10"
                }`
              }
            >
              Create
            </NavLink>

            <NavLink
              to="/campaigns"
              className={({ isActive }) =>
                `relative px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  isActive 
                    ? "text-purple-400 bg-purple-500/20 shadow-lg border border-purple-500/30" 
                    : "text-gray-300 hover:text-purple-400 hover:bg-purple-500/10"
                }`
              }
            >
              Campaigns
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `relative px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  isActive 
                    ? "text-purple-400 bg-purple-500/20 shadow-lg border border-purple-500/30" 
                    : "text-gray-300 hover:text-purple-400 hover:bg-purple-500/10"
                }`
              }
            >
              About
            </NavLink>
          </div>

          {/* Wallet Section */}
          <div className="flex items-center space-x-4">
            {account ? (
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-xl font-medium text-sm shadow-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    <span>Connected</span>
                  </div>
                </div>
                <div className="bg-gray-800/60 backdrop-blur-sm border border-purple-500/30 rounded-xl px-4 py-2 shadow-lg">
                  <p className="text-sm font-mono text-gray-300">
                    {account.slice(0, 6)}...{account.slice(-4)}
                  </p>
                  <p className="text-xs text-purple-400 font-semibold">
                    {balance} ETH
                  </p>
                </div>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                disabled={isLoading}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none border border-purple-500/30"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Connecting...</span>
                  </div>
                ) : (
                  "Connect Wallet"
                )}
              </button>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-xl text-gray-300 hover:bg-purple-500/10 hover:text-purple-400 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-800/95 backdrop-blur-xl border-t border-purple-500/30 rounded-b-3xl shadow-2xl">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <NavLink
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-xl font-medium transition-colors ${
                    isActive 
                      ? "text-purple-400 bg-purple-500/20 border border-purple-500/30" 
                      : "text-gray-300 hover:text-purple-400 hover:bg-purple-500/10"
                  }`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/home"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-xl font-medium transition-colors ${
                    isActive 
                      ? "text-purple-400 bg-purple-500/20 border border-purple-500/30" 
                      : "text-gray-300 hover:text-purple-400 hover:bg-purple-500/10"
                  }`
                }
              >
                Create
              </NavLink>
              <NavLink
                to="/campaigns"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-xl font-medium transition-colors ${
                    isActive 
                      ? "text-purple-400 bg-purple-500/20 border border-purple-500/30" 
                      : "text-gray-300 hover:text-purple-400 hover:bg-purple-500/10"
                  }`
                }
              >
                Campaigns
              </NavLink>
              <NavLink
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-xl font-medium transition-colors ${
                    isActive 
                      ? "text-purple-400 bg-purple-500/20 border border-purple-500/30" 
                      : "text-gray-300 hover:text-purple-400 hover:bg-purple-500/10"
                  }`
                }
              >
                About
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
