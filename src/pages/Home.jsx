import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Recruiters from "../components/Recruiters";
import Research from "../components/Research";
import News from "../components/News";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

function Home() {
  return (
    <main className="w-full overflow-x-hidden bg-[#081028] text-white">

      <Navbar />

      <Hero />

      

        <Stats />

        <Recruiters />

        <Research />

        <News />

        <Testimonials />

      

      <Footer />

    </main>
  );
}

export default Home;