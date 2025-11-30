import React, { useState, useEffect } from "react";
import Web3Modal from "web3modal";
import { ethers } from "ethers";

import { crowdFundingAddress, crowdFundingABI } from "./constants";

const fetchContract = (signerOrProvider) =>
  new ethers.Contract(crowdFundingAddress, crowdFundingABI, signerOrProvider);

export const CrowdFundingContext = React.createContext();

export const CrowdFundingProvider = ({ children }) => {
  const titleData = "Crowd Funding Contract";
  const [currentAccount, setCurrentAccount] = useState("");

  const checkIfWalletIsConnected = async () => {
    try {
      if (!window.ethereum) {
        console.log("Please install MetaMask wallet");
        return;
      }

      const accounts = await window.ethereum.request({
        method: "eth_accounts",
      });

      if (accounts.length) {
        setCurrentAccount(accounts[0]);
      } else {
        console.log("No accounts found");
      }
    } catch (error) {
      console.log("Something went wrong while connecting to wallet", error);
    }
  };

  const connectWallet = async () => {
    try {
      if (!window.ethereum) return console.log("Please install MetaMask");

      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      setCurrentAccount(accounts[0]);
    } catch (error) {
      console.log("Something went wrong while connecting to wallet", error);
    }
  };

  useEffect(() => {
    checkIfWalletIsConnected();
  }, []);

  const createCampaign = async (campaign) => {
    const { title, description, deadline, amount } = campaign;
    const web3Modal = new Web3Modal();
    const connection = await web3Modal.connect();
    const provider = new ethers.BrowserProvider(connection);
    const signer = await provider.getSigner();
    const contract = fetchContract(signer);

    try {
      const transaction = await contract.createCampaign(
        currentAccount,
        title,
        description,
        ethers.parseUnits(amount, 18),
        new Date(deadline).getTime()
      );

      await transaction.wait();
      console.log("✅ Campaign created successfully!", transaction);
    } catch (error) {
      console.log("❌ Error creating campaign", error);
    }
  };

  const getCampaigns = async () => {
    try {
      const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
      const contract = fetchContract(provider);
      const campaigns = await contract.getCampaigns();

      const parsedCampaigns = campaigns.map((c, i) => ({
        owner: c.owner,
        title: c.title,
        description: c.description,
        target: ethers.formatUnits(c.target.toString(), "ether"),
        deadline: Number(c.deadline),
        amountCollected: ethers.formatUnits(
          c.amountCollected.toString(),
          "ether"
        ),
        pId: i,
      }));

      return parsedCampaigns;
    } catch (error) {
      console.error("❌ Error fetching campaigns:", error);
      return [];
    }
  };

  const getUserCampaigns = async () => {
    if (typeof window === "undefined" || !window.ethereum) {
      console.error("⚠️ MetaMask not found or window not defined");
      return [];
    }

    const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
    const contract = fetchContract(provider);

    const allCampaigns = await contract.getCampaigns();
    const accounts = await window.ethereum.request({ method: "eth_accounts" });
    const currentUser = accounts[0];

    const filtered = allCampaigns.filter((c) => c.owner === currentUser);

    return filtered.map((c, i) => ({
      owner: c.owner,
      title: c.title,
      description: c.description,
      target: ethers.formatUnits(c.target.toString(), "ether"),
      deadline: Number(c.deadline),
      amountCollected: ethers.formatUnits(
        c.amountCollected.toString(),
        "ether"
      ),
      pId: i,
    }));
  };

  const donate = async (pId, amount) => {
    const web3Modal = new Web3Modal();
    const connection = await web3Modal.connect();
    const provider = new ethers.BrowserProvider(connection);
    const signer = await provider.getSigner();
    const contract = fetchContract(signer);

    const tx = await contract.donateToCampaign(pId, {
      value: ethers.parseUnits(amount, 18),
    });
    await tx.wait();

    location.reload();
  };

  const getDonations = async (pId) => {
    const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
    const contract = fetchContract(provider);

    const donations = await contract.getDonators(pId);
    const count = donations[0].length;

    const parsed = [];
    for (let i = 0; i < count; i++) {
      parsed.push({
        donator: donations[0][i],
        donation: ethers.formatUnits(donations[1][i].toString(), "ether"),
      });
    }

    return parsed;
  };

  return (
    <CrowdFundingContext.Provider
      value={{
        titleData,
        currentAccount,
        connectWallet,
        createCampaign,
        getCampaigns,
        getUserCampaigns,
        donate,
        getDonations,
      }}
    >
      {children}
    </CrowdFundingContext.Provider>
  );
};
