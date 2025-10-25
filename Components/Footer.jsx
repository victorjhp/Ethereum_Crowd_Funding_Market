import React from "react";

const Footer = () => {
  const productList = ["Market", "ERC20 Token", "Donation"];
  const contactList = [
    "jihwan.park@yale.edu",
    "info@example.com",
    "Contact us",
  ];
  const usefulLinks = ["Home", "About us", "Company Bio"];

  return (
    <footer className="text-center text-white bg-gray-900 lg:text-left">
      <div className="mx-6 py-10 text-center md:text-left">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="mb-4 flex flex-col items-center md:items-start">
            <h6 className="mb-2 font-semibold uppercase">
              Yale Crypto Fundraising
            </h6>
            <p className="text-gray-300 text-sm">
              Here you can use rows and columns to organize your footer content.
              Lorem ipsum dolor sit amet, elit.
            </p>
          </div>

          {/* Products */}
          <div>
            <h6 className="mb-4 flex justify-center font-semibold uppercase md:justify-start">
              Products
            </h6>
            {productList.map((el, i) => (
              <p className="mb-4" key={i + 1}>
                <a
                  href="#!"
                  className="text-gray-400 hover:text-white transition"
                >
                  {el}
                </a>
              </p>
            ))}
          </div>

          {/* Useful Links */}
          <div>
            <h6 className="mb-4 flex justify-center font-semibold uppercase md:justify-start">
              Useful Links
            </h6>
            {usefulLinks.map((el, i) => (
              <p className="mb-4" key={i + 1}>
                <a
                  href="#!"
                  className="text-gray-400 hover:text-white transition"
                >
                  {el}
                </a>
              </p>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h6 className="mb-4 flex justify-center font-semibold uppercase md:justify-start">
              Contact
            </h6>
            {contactList.map((el, i) => (
              <p className="mb-4" key={i + 1}>
                <a
                  href="#!"
                  className="text-gray-400 hover:text-white transition"
                >
                  {el}
                </a>
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gray-800 p-6 text-center">
        <span>© 2024 Copyright:</span>
        <a
          className="font-semibold text-teal-400 ml-1"
          href="https://tailwind-elements.com/"
        >
          Yale Crypto Fundraising
        </a>
      </div>
    </footer>
  );
};

export default Footer;
