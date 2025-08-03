import CampaignCard from '../component/Campaigncard';

export const CampaignPage = ({ campaigns, fundCampaign, withdrawFunds, account, Refund }) => {
  return (
    <div className="min-h-screen w-full py-12 px-6">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="relative w-28 h-28 mx-auto mb-8">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-50 animate-pulse"></div>
            <div className="relative w-28 h-28 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl">
              <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
            Active <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Campaigns</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover and support groundbreaking projects from innovators around the world
          </p>
        </div>

        {/* Campaigns Grid */}
        {campaigns.length === 0 ? (
          <div className="text-center py-20 w-full">
            <div className="relative bg-gray-800/50 backdrop-blur-xl rounded-3xl p-16 max-w-2xl mx-auto shadow-2xl border border-purple-500/30">
              <div className="relative w-32 h-32 mx-auto mb-8">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-500 to-gray-600 rounded-3xl blur-xl opacity-50 animate-pulse"></div>
                <div className="relative w-32 h-32 bg-gradient-to-br from-gray-500 to-gray-600 rounded-3xl flex items-center justify-center shadow-2xl">
                  <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                </div>
              </div>
              <h2 className="text-3xl font-black text-white mb-6">
                No Campaigns Available
              </h2>
              <p className="text-gray-300 mb-10 leading-relaxed text-lg">
                Be the first to create a campaign and launch your idea into the blockchain universe!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-2xl border border-purple-500/30">
                  Create Campaign
                </button>
                <button className="bg-gray-700/50 backdrop-blur-xl text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-600/50 transform hover:scale-105 transition-all duration-300 shadow-2xl border border-purple-500/30">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            {campaigns.map((campaign, index) => (
              <CampaignCard
                key={index}
                campaign={campaign}
                index={index}
                fundCampaign={fundCampaign}
                withdrawFunds={withdrawFunds}
                account={account}
                Refund={Refund}
              />
            ))}
          </div>
        )}

        {/* Stats Section */}
        {campaigns.length > 0 && (
          <div className="mt-20 relative bg-gray-800/50 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-purple-500/30 w-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 animate-pulse"></div>
            <div className="relative">
              <h3 className="text-3xl font-black text-white text-center mb-10">
                Platform <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Statistics</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="group">
                  <div className="text-4xl md:text-5xl font-black text-purple-400 mb-4 group-hover:scale-110 transition-transform">
                    {campaigns.length}
                  </div>
                  <div className="text-gray-300 font-bold text-lg">Total Campaigns</div>
                </div>
                <div className="group">
                  <div className="text-4xl md:text-5xl font-black text-green-400 mb-4 group-hover:scale-110 transition-transform">
                    {campaigns.filter(c => c.completed).length}
                  </div>
                  <div className="text-gray-300 font-bold text-lg">Completed</div>
                </div>
                <div className="group">
                  <div className="text-4xl md:text-5xl font-black text-pink-400 mb-4 group-hover:scale-110 transition-transform">
                    {campaigns.filter(c => !c.completed).length}
                  </div>
                  <div className="text-gray-300 font-bold text-lg">Active</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
