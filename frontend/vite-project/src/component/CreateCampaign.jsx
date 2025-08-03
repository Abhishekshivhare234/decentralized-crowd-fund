import { useState } from "react";

const CreateCampaign = ({ createCampaign }) => {
  const [newCampaign, setNewCampaign] = useState({
    title: "",
    description: "",
    goal: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newCampaign.title || !newCampaign.description || !newCampaign.goal) {
      alert("Please fill in all fields");
      return;
    }
    
    setIsSubmitting(true);
    try {
      await createCampaign(newCampaign);
      setNewCampaign({ title: "", description: "", goal: "" });
    } catch (error) {
      console.error("Error creating campaign:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      <div className="relative bg-gray-800/50 backdrop-blur-xl shadow-2xl rounded-3xl p-10 border border-purple-500/30 overflow-hidden w-full">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 animate-pulse"></div>
        
        <div className="relative w-full">
          <div className="text-center mb-10">
            <div className="relative w-24 h-24 mx-auto mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl blur-lg opacity-50 animate-pulse"></div>
              <div className="relative w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
            </div>
            <h2 className="text-4xl font-black text-white mb-4">
              Create Your <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Campaign</span>
            </h2>
            <p className="text-gray-300 text-lg">
              Launch your idea into the blockchain universe
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 w-full">
            <div className="w-full">
              <label className="block text-sm font-bold text-purple-400 mb-3">
                Campaign Title
              </label>
              <input
                type="text"
                placeholder="Enter your campaign title"
                value={newCampaign.title}
                onChange={(e) => setNewCampaign({ ...newCampaign, title: e.target.value })}
                className="w-full p-4 border border-purple-500/30 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 bg-gray-700/50 backdrop-blur-sm text-white placeholder-gray-400"
                required
              />
            </div>

            <div className="w-full">
              <label className="block text-sm font-bold text-purple-400 mb-3">
                Description
              </label>
              <textarea
                placeholder="Describe your campaign and what you want to achieve"
                value={newCampaign.description}
                onChange={(e) => setNewCampaign({ ...newCampaign, description: e.target.value })}
                className="w-full p-4 border border-purple-500/30 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 bg-gray-700/50 backdrop-blur-sm text-white placeholder-gray-400 resize-none"
                rows="4"
                required
              />
            </div>

            <div className="w-full">
              <label className="block text-sm font-bold text-purple-400 mb-3">
                Funding Goal (ETH)
              </label>
              <div className="relative w-full">
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  placeholder="0.00"
                  value={newCampaign.goal}
                  onChange={(e) => setNewCampaign({ ...newCampaign, goal: e.target.value })}
                  className="w-full p-4 pr-12 border border-purple-500/30 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 bg-gray-700/50 backdrop-blur-sm text-white placeholder-gray-400"
                  required
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                  <span className="text-purple-400 font-bold">ETH</span>
                </div>
              </div>
            </div>

            <div className="pt-6 w-full">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-5 px-8 rounded-2xl font-bold text-xl hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none border border-purple-500/30 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 animate-pulse"></div>
                {isSubmitting ? (
                  <div className="relative flex items-center justify-center space-x-3">
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Creating Campaign...</span>
                  </div>
                ) : (
                  <span className="relative">Create Campaign</span>
                )}
              </button>
            </div>
          </form>

          {/* Tips Section */}
          <div className="mt-10 p-8 bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-2xl border border-purple-500/30 w-full">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <svg className="w-6 h-6 text-purple-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Tips for a Successful Campaign
            </h3>
            <ul className="text-gray-300 space-y-3">
              <li className="flex items-start">
                <span className="text-purple-400 mr-3 font-bold">•</span>
                Be clear and specific about your goals
              </li>
              <li className="flex items-start">
                <span className="text-purple-400 mr-3 font-bold">•</span>
                Explain how the funds will be used
              </li>
              <li className="flex items-start">
                <span className="text-purple-400 mr-3 font-bold">•</span>
                Set a realistic funding goal
              </li>
              <li className="flex items-start">
                <span className="text-purple-400 mr-3 font-bold">•</span>
                Share your campaign with your network
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateCampaign;
