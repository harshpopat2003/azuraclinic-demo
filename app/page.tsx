import ActionBar from "@/components/ActionBar";
import Book from "@/components/Book";
import Clinic from "@/components/Clinic";
import Concerns from "@/components/Concerns";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Proof from "@/components/Proof";
import SmoothScroll from "@/components/SmoothScroll";
import Team from "@/components/Team";
import Technology from "@/components/Technology";
import Visit from "@/components/Visit";

/**
 * Section order is a motion decision as much as an editorial one.
 *
 * The two scroll-hijacking scenes — the pinned device coverflow and the
 * sticky journey stack — are deliberately separated by Clinic's parallax
 * and Team's plain grid, so the page never grabs the scrollbar twice in
 * a row. Clinic also breaks up Visit and Team, which are both light and
 * would otherwise run together.
 *
 * Editorially it follows the order a patient's questions arrive in:
 * what do you treat → what are you treating me with → what happens to
 * me → where do I go → who's doing it → why should I believe you →
 * book → and the things I'm still too unsure to ask.
 */
export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Concerns />
        <Technology />
        <Visit />
        <Clinic />
        <Team />
        <Proof />
        <Book />
        <Faq />
      </main>
      <Footer />
      <ActionBar />
    </>
  );
}
