import React, { useState } from "react";

const CampaignCard = ({ campaign, index, fundCampaign, withdrawFunds, account, Refund }) => {
  const [amount, setAmount] = useState("");

  const handleFundCampaign = () => {
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
      alert("Please enter a valid amount.");
      return;
    }
    fundCampaign(index, amount);
    setAmount(""); // Clear input after funding
  };

  return (
    <div className="bg-white shadow-md rounded-xl p-6 border border-gray-200 transition hover:shadow-lg">
      <h3 className="text-xl font-bold text-blue-700 mb-1">{campaign.title}</h3>
      <p className="text-gray-700 mt-2">{campaign.description}</p>
      <p className="text-blue-500 font-semibold mt-2">🎯 Goal: {campaign.goal} ETH</p>
      <p className="text-blue-700">💰 Balance: {campaign.balance} ETH</p>
      <p className="text-gray-700 text-sm font-mono">
        📍 Address: {campaign.creator.slice(0, 6)}...{campaign.creator.slice(-4)}
      </p>
      <p className={campaign.completed ? "text-green-600" : "text-yellow-500 font-semibold"}>
        {campaign.completed ? "✅ Goal met!" : "⏳ Not completed"}
      </p>

      {!campaign.completed && (
        <div className="mt-4">
          <input
            type="text"
            placeholder="Amount (ETH)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500  "
          />
          <button
            onClick={handleFundCampaign}
            className="mt-2 w-full bg-blue-600 text-white py-2 rounded-md border border-blue-700 hover:bg-blue-700 hover:text-white transition duration-300 font-semibold"
          >
            Fund Campaign
          </button>

          {/* Show refund button only if refund is available */}
          {!campaign.completed && parseFloat(campaign.balance) > 0 && (
            <button
              onClick={() => Refund(index)}
              className="mt-2 w-full bg-yellow-500 text-white py-2 rounded-md border border-yellow-500 hover:bg-yellow-600 hover:text-white transition duration-300 font-semibold"
            >
              Refund
            </button>
          )}
        </div>
      )}

      {campaign.completed ? (
        <p className="text-green-600 font-bold mt-4">Campaign completed!</p>
      ) : parseFloat(campaign.balance) >= parseFloat(campaign.goal) ? (
        <button
          onClick={() => withdrawFunds(index)}
          className="mt-2 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300 font-semibold"
        >
          Withdraw Funds
        </button>
      ) : null}
    </div>
  );
};

export default CampaignCard;
