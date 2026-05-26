import Header from "./components/Header";
import Hero from "./components/Hero";
import WhyChooseUs from "./components/WhyChooseUs";
import AboutUs from "./components/AboutUs";
import Services from "./components/Services";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Partners from "./components/Partners";
import CallBack from "./components/CallBack";
import JobsNews from "./components/JobsNews";
import MapSection from "./components/MapSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <AboutUs />
        <Services />
        <Features />
        <Testimonials />
        <Partners />
        <JobsNews />
        <CallBack />
        <MapSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
