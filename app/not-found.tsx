import Header from '../components/Header';
import Footer from '../components/Footer';

export default function NotFound() {
	return (
		<>
			<Header />
			<main id="main" className="relative isolate">
				<div className="girih absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
				<div className="container-site flex min-h-[70vh] flex-col items-center justify-center text-center">
					<h1 className="section-title">Page Not Found</h1>
					<p className="mt-3 text-lg text-ink-soft">The page you're looking for doesn't exist.</p>
					<a href="/" className="btn btn-primary mt-8">Go Home</a>
				</div>
			</main>
			<Footer />
		</>
	);
}
