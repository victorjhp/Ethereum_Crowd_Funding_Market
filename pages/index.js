import React, { useEffect, useContext, useState } from "react";

// INTERNAL IMPORT
import { CrowdFundingContext } from "../Context/CrowdFunding";
import { Hero, Card, PopUp } from "../Components"; // ✅ Popup → PopUp (파일명 대문자 일치)

const Index = () => {
  const {
    titleData,
    getCampaigns,
    createCampaign,
    donate,
    getUserCampaigns,
    getDonations,
  } = useContext(CrowdFundingContext);

  const [allcampaign, setAllcampaign] = useState([]);
  const [usercampaign, setUsercampaign] = useState([]);

  useEffect(() => {
    const getCampaignData = getCampaigns();
    const userCampaignsData = getUserCampaigns();

    const fetchData = async () => {
      const allData = await getCampaignData;
      const UserData = await userCampaignsData;
      setAllcampaign(allData);
      setUsercampaign(UserData);
    };

    fetchData();
  }, []);

  const [openModal, setOpenModal] = useState(false); // ✅ openModel → openModal 수정
  const [donateToCampaign, setDonateToCampaign] = useState({});

  console.log(allcampaign);

  return (
    <>
      <Hero titleData={titleData} createCampaign={createCampaign} />

      <Card
        title="All Listed Campaign"
        allcampaign={allcampaign}
        setOpenModal={setOpenModal}
        setDonateToCampaign={setDonateToCampaign}
      />

      <Card
        title="Your Created Campaign"
        allcampaign={usercampaign}
        setOpenModal={setOpenModal}
        setDonateToCampaign={setDonateToCampaign}
      />

      {openModal && (
        <PopUp
          setOpenModal={setOpenModal}
          getDonations={getDonations}
          donateFunction={donate}
          campaignData={donateToCampaign}
        />
      )}
    </>
  );
};

export default Index;
