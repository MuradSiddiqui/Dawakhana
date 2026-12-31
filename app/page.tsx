import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import BranchesGrid from '../components/BranchesGrid';
import TimingsAndMaps from '../components/TimingsAndMaps';
import VisitPlanner from '../components/VisitPlanner';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import FloatingButtons from '../components/FloatingButtons';
import EventGif from '../components/EventGif';
import NewYearGreeting from '../components/NewYearGreeting';

export default function Page() {
	return (
		<>
			{/* Event GIF - Configure in lib/eventGifConfig.ts */}
			<EventGif />
			<NewYearGreeting />			<Header />
			<main id="main">
				<section id="home">
					<Hero />
				</section>
				<section id="about" className="py-14 sm:py-20 lg:py-32">
					<About />
				</section>
				<section id="branches" className="pb-14 sm:pb-20 lg:pb-32">
					<BranchesGrid />
				</section>
				<section id="timings-maps" className="bg-leaf-50 py-14 sm:py-20 lg:py-28">
					<TimingsAndMaps />
				</section>
				<section id="visit">
					<VisitPlanner />
				</section>
				<section id="contact" className="py-14 sm:py-20 lg:py-32">
					<Contact />
				</section>
			</main>
			<Footer />
			<FloatingButtons />
		</>
	);
}
