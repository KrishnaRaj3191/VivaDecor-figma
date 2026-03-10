import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import NewsletterSubscription from "@/components/NewsLetter";
import ProcessSection from "@/components/ProcessSection";
import Services from "@/components/Services";
import InteriorSection from "@/components/Services2";
import Testimonials from "@/components/Testimonia";



export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero/>
      <Services/>
      <InteriorSection/>
      <ProcessSection/>
      <Testimonials/>
      <NewsletterSubscription/>
      <Footer/>
    </main>
  );
}
