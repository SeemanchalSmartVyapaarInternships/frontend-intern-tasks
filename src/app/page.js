import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Stats from "./components/Stats";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
return ( <main className="relative min-h-screen overflow-x-hidden bg-[#0B1120] text-white">


  {/* Background Effects */}
  <div className="fixed inset-0 -z-10 overflow-hidden">

    {/* Glow 1 */}
    <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full"></div>

    {/* Glow 2 */}
    <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full"></div>

    {/* Grid Pattern */}
    <div
      className="
        absolute
        inset-0
        opacity-[0.03]
        bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
        bg-[size:50px_50px]
      "
    />
  </div>

  <Navbar />
  <Hero />
  <Features />
  <Stats />
  <CTA />
  <Footer />

</main>


);
}
