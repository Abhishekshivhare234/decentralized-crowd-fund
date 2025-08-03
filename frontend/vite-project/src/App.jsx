import { useState, useEffect } from "react";
import { ethers } from "ethers";
import crowdfundingABI from "./abi/crowdfundingABI.json";
import { Navbar } from "./component/Navbar";
import CreateCampaign from "./component/CreateCampaign";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { CampaignPage } from "./pages/CampaignPage";
import { SearchBar } from "./component/SearchBar";
import { Home } from "./pages/Home";
import { AboutPage } from "./pages/AboutPage";

const CONTRACT_ADDRESS = "0xbc04d5292d14968598359b841f665b5e59027cc2";

function App() {
  const [account, setAccount] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const [contract, setContract] = useState(null);
  const [balance, setBalance] = useState("0");
  const [ensName, setEnsName] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", (accounts) => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          fetchBalance(accounts[0]);
        } else {
          setAccount(null);
          setBalance("0");
          setEnsName(null);
        }
      });

      window.ethereum.on("chainChanged", () => window.location.reload());
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener("accountsChanged", connectWallet);
        window.ethereum.removeListener("chainChanged", window.location.reload);
      }
    };
  }, []);

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("MetaMask not detected");
      return;
    }
    try {
      setIsLoading(true);
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      setAccount(address);
      fetchBalance(address);

      const crowdfundingContract = new ethers.Contract(
        CONTRACT_ADDRESS,
        crowdfundingABI,
        signer
      );
      setContract(crowdfundingContract);
      loadCampaigns(crowdfundingContract);
    } catch (error) {
      console.log("User denied account access", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchBalance = async (address) => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const balance = await provider.getBalance(address);
      const bal = ethers.formatUnits(balance, 18);
      console.log(bal);
      setBalance(Math.round(bal * 100000) / 100000);
    } catch (error) {
      console.log("Error fetching balance or ENS name:", error);
    }
  };

  const loadCampaigns = async (contract) => {
    try {
      const campaignsData = await contract.getCampaign();
      const formattedCampaigns = campaignsData[0].map((_, i) => ({
        creator: campaignsData[0][i],
        title: campaignsData[1][i],
        description: campaignsData[2][i],
        goal: ethers.formatEther(campaignsData[3][i]),
        balance: ethers.formatEther(campaignsData[4][i]),
        completed: campaignsData[5][i],
      }));
      setCampaigns(formattedCampaigns);
    } catch (error) {
      console.error("Error loading campaigns:", error);
    }
  };

  const createCampaign = async (newCampaign) => {
    if (!contract) return;
    try {
      setIsLoading(true);
      const goalInWei = ethers.parseEther(newCampaign.goal);
      const tx = await contract.createCampaign(
        newCampaign.title,
        newCampaign.description,
        goalInWei
      );
      await tx.wait();
      loadCampaigns(contract);
    } catch (error) {
      console.log("Error creating campaign:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fundCampaign = async (campaignId, amount) => {
    if (!contract) return console.log("Contract not found");
    try {
      setIsLoading(true);
      const amountInWei = ethers.parseEther(amount);
      const tx = await contract.fund(campaignId, { value: amountInWei });
      await tx.wait();
      loadCampaigns(contract);
      console.log(`Campaign ${campaignId} funded successfully with ${amount} ETH`);
    } catch (error) {
      console.log("Error funding campaign:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const withdrawFunds = async (campaignId) => {
    if (!contract || !account) return console.log("Contract or account not found");

    try {
      setIsLoading(true);
      const campaign = campaigns[campaignId];
      if (campaign.creator.toLowerCase() !== account.toLowerCase()) {
        alert("Only the campaign creator can withdraw funds");
        return;
      }
      const tx = await contract.withdraw(campaignId);
      await tx.wait();
      loadCampaigns(contract);
      console.log(`Campaign ${campaignId} withdrawn successfully`);
    } catch (error) {
      console.error("Withdrawal error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const Refund = async (campaignId) => {
    if (!contract || !account) return console.log("Contract or account not found");

    try {
      setIsLoading(true);
      const tx = await contract.refund(campaignId);
      await tx.wait();
      loadCampaigns(contract);
      console.log(`Campaign ${campaignId} refunded successfully`);
    } catch (error) {
      console.error("Refund error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-bounce"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-spin"></div>
        </div>
      </div>

      <Router>
        <div className="relative z-10 w-full">
          <Navbar 
            account={account} 
            connectWallet={connectWallet} 
            balance={balance}
            isLoading={isLoading}
          />
          
          {/* Loading Overlay */}
          {isLoading && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
              <div className="bg-gray-800/90 backdrop-blur-md rounded-3xl p-8 flex flex-col items-center space-y-6 border border-purple-500/30">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-purple-500/30 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-purple-500 rounded-full animate-spin"></div>
                </div>
                <p className="text-white font-medium text-lg">Processing transaction...</p>
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          )}

          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/home"
              element={
                account ? (
                  <div className="min-h-screen w-full py-12 px-4">
                    <div className="w-full max-w-6xl mx-auto">
                      <CreateCampaign createCampaign={createCampaign} />
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] w-full px-4">
                    <div className="bg-gray-800/50 backdrop-blur-xl shadow-2xl rounded-3xl p-12 max-w-md w-full text-center border border-purple-500/30">
                      <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <h2 className="text-3xl font-bold text-white mb-4">Connect Your Wallet</h2>
                      <p className="text-gray-300 mb-8 leading-relaxed">
                        To create and manage campaigns, please connect your MetaMask wallet first.
                      </p>
                      <button
                        onClick={connectWallet}
                        disabled={isLoading}
                        className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none border border-purple-500/30"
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
                    </div>
                  </div>
                )
              }
            />

            <Route
              path="/campaigns"
              element={
                <CampaignPage 
                  campaigns={campaigns} 
                  fundCampaign={fundCampaign} 
                  withdrawFunds={withdrawFunds} 
                  Refund={Refund}
                  account={account}
                />
              }
            />

            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
