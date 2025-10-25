import "../styles/globals.css";
import { CrowdFundingProvider } from "../Context/CrowdFunding"; // ✅ default import
import NavBar from "../Components/NavBar";
import Footer from "../Components/Footer";

export default function App({ Component, pageProps }) {
  return (
    <CrowdFundingProvider>
      <NavBar />
      <Component {...pageProps} />
      <Footer />
    </CrowdFundingProvider>
  );
}
