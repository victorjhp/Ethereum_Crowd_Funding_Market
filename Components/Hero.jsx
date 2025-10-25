import React, { useState, useEffect } from "react";

const Hero = ({ titleData, createCampaign }) => {
  const [campaign, setCampaign] = useState({
    title: "",
    description: "",
    amount: "",
    deadline: "",
  });

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const createNewCampaign = async (e) => {
    e.preventDefault();
    try {
      await createCampaign(campaign);
    } catch (error) {
      console.log("Error while creating campaign", error);
    }
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative overflow-hidden">
      {/* 🟢 배경 */}
      <div
        className="absolute inset-0 transition-transform duration-300"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x * 100}% ${
            mousePosition.y * 100
          }%, rgba(30,30,40,1), rgba(10,10,15,1))`,
        }}
      ></div>

      {/* 🟢 별빛 효과 */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(60)].map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white opacity-40"
            style={{
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              boxShadow: `0 0 ${Math.random() * 6 + 2}px rgba(255,255,255,0.8)`,
              animation: `twinkle ${
                Math.random() * 5 + 3
              }s infinite ease-in-out`,
            }}
          ></span>
        ))}
      </div>

      {/* 🟢 메인 콘텐츠 */}
      <div className="relative bg-opacity-75 backdrop-blur-sm">
        <div className="relative px-4 py-16 mx-auto overflow-hidden sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
          <div className="flex flex-col items-center justify-between lg:flex-row text-white">
            <div className="w-full max-w-xl mb-12 xl:mb-0 xl:pr-16 xl:w-7/12">
              <h2 className="max-w-lg mb-6 font-sans text-4xl font-extrabold tracking-tight sm:text-5xl leading-tight">
                Yale Crypto Fundraiser <br className="hidden md:block" />
                <span className="text-teal-400">Crowd Funding</span>
              </h2>
              <p className="max-w-xl mb-4 text-base text-gray-300 md:text-lg">
                Join us in revolutionizing fundraising through blockchain!
              </p>

              <a
                href="/"
                aria-label=""
                className="inline-flex items-center font-semibold transition-colors duration-200 text-teal-300 hover:text-teal-100"
              >
                Learn more
                <svg
                  className="inline-block w-3 ml-2"
                  fill="currentColor"
                  viewBox="0 0 12 12"
                >
                  <path d="M9.707,5.293l-5-5A1,1,0,0,0,3.293,1.707L7.586,6,3.293,10.293a1,1,0,1,0,1.414,1.414l5-5A1,1,0,0,0,9.707,5.293Z" />
                </svg>
              </a>
            </div>

            {/* 캠페인 생성 폼 */}
            <div className="w-full max-w-xl xl:px-8 xl:w-5/12">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-7 sm:p-10 border border-gray-700">
                <h3 className="mb-4 text-xl font-semibold text-center sm:mb-6 sm:text-2xl text-white">
                  Campaign
                </h3>
                <form onSubmit={createNewCampaign}>
                  {[
                    {
                      id: "title",
                      label: "Title",
                      placeholder: "Campaign Title",
                    },
                    {
                      id: "description",
                      label: "Description",
                      placeholder: "Campaign Description",
                    },
                    {
                      id: "amount",
                      label: "Target Amount",
                      placeholder: "ETH 0.05",
                    },
                  ].map((f) => (
                    <div key={f.id} className="mb-4">
                      <label
                        htmlFor={f.id}
                        className="inline-block mb-1 font-medium text-gray-200"
                      >
                        {f.label}
                      </label>
                      <input
                        id={f.id}
                        placeholder={f.placeholder}
                        required
                        type="text"
                        onChange={(e) =>
                          setCampaign({ ...campaign, [f.id]: e.target.value })
                        }
                        className="flex-grow w-full h-12 px-4 bg-white/5 border border-gray-500 rounded-lg text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
                      />
                    </div>
                  ))}

                  <div className="mb-4">
                    <label
                      htmlFor="deadline"
                      className="inline-block mb-1 font-medium text-gray-200"
                    >
                      Deadline
                    </label>
                    <input
                      id="deadline"
                      type="date"
                      required
                      onChange={(e) =>
                        setCampaign({ ...campaign, deadline: e.target.value })
                      }
                      className="flex-grow w-full h-12 px-4 bg-white/5 border border-gray-500 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center w-full h-12 px-6 font-medium tracking-wide text-white bg-gradient-to-r from-teal-400 to-blue-600 rounded-lg shadow-md hover:scale-105 transition-transform duration-300"
                  >
                    Create Campaign
                  </button>
                </form>
                <p className="mt-3 text-xs text-gray-400 text-center">
                  Create your campaign for raising funds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🌌 별빛 애니메이션 */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
};

export default Hero;
