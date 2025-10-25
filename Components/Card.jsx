import React from "react";

const Card = ({ allcampaign, setOpenModel, setDonate, title }) => {
  const daysLeft = (deadline) => {
    const difference = new Date(deadline).getTime() - Date.now();
    const remainingDays = Math.ceil(difference / (1000 * 3600 * 24));
    return remainingDays > 0 ? remainingDays : 0;
  };

  return (
    <div className="relative py-20 px-6 md:px-16 text-white overflow-hidden bg-gradient-to-b from-[#0a0f1f] via-[#111827] to-[#1a1f2e]">
      {/* ⭐ 배경: 은은한 별빛 효과 */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(25,45,80,0.7),_rgba(10,15,30,1))]"></div>
      <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

      {/* 제목 */}
      <h2 className="relative text-center text-3xl font-bold mb-12 bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]">
        {title}
      </h2>

      {/* 카드 리스트 */}
      <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {allcampaign.length === 0 ? (
          <p className="text-center text-gray-400 col-span-full">
            No campaigns found.
          </p>
        ) : (
          allcampaign.map((campaign, i) => (
            <div
              key={i}
              onClick={() => {
                setDonate(campaign);
                setOpenModel(true);
              }}
              className="cursor-pointer backdrop-blur-lg bg-white/5 border border-white/10 hover:border-teal-400 rounded-2xl shadow-md hover:shadow-teal-400/40 transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* 이미지 */}
              <div className="relative">
                <img
                  src={`https://images.unsplash.com/photo-${Math.floor(
                    1500 + Math.random() * 1000
                  )}?q=80&w=900&auto=format&fit=crop`}
                  alt={campaign.title}
                  className="object-cover w-full h-56 rounded-t-2xl opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent rounded-t-2xl"></div>
                <div className="absolute bottom-3 left-4 text-sm font-semibold text-teal-300">
                  {daysLeft(campaign.deadline)} days left
                </div>
              </div>

              {/* 카드 내용 */}
              <div className="p-5">
                <h3 className="text-xl font-bold mb-2 text-white">
                  {campaign.title}
                </h3>
                <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                  {campaign.description}
                </p>

                <div className="flex justify-between text-sm text-gray-400">
                  <span>
                    🎯{" "}
                    <span className="font-semibold text-teal-300">Target:</span>{" "}
                    {campaign.target} ETH
                  </span>
                  <span>
                    💰{" "}
                    <span className="font-semibold text-blue-400">Raised:</span>{" "}
                    {campaign.amountCollected} ETH
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* 텍스트 줄 제한 */}
      <style>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;  
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default Card;
