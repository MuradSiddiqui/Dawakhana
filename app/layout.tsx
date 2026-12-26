import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '../lib/LanguageContext';
import { BranchProvider } from '../lib/BranchContext';
import localFont from 'next/font/local';
import StructuredData from '../components/StructuredData';
import { Analytics } from '@vercel/analytics/next';

// Fonts are stored in the project (all under the SIL Open Font License), so builds never wait on Google Fonts.
const alexandria = localFont({ src: './fonts/alexandria-latin.woff2', weight: '400 700', display: 'swap', variable: '--font-alexandria' });
const hanken = localFont({ src: './fonts/hanken-grotesk-latin.woff2', weight: '400 700', display: 'swap', variable: '--font-hanken' });
// Naskh face for the Quranic verse.
const amiri = localFont({ src: './fonts/amiri-arabic-bold.woff2', weight: '700', display: 'swap', variable: '--font-quran', adjustFontFallback: false });
const notoNastaliqUrdu = localFont({ src: './fonts/noto-nastaliq-urdu-arabic.woff2', weight: '400 700', display: 'swap', variable: '--font-urdu', adjustFontFallback: false });

const siteUrl = 'https://dawakhanaa.pk';

export const metadata: Metadata = {
	title: {
		default: 'Mufeed e aam Dawakhana - Best Dawakhana in Pakistan | Karachi, Hyderabad, Mirpurkhas, Dadu',
		template: '%s | Mufeed e aam Dawakhana',
	},
	description: 'Mufeed e aam Dawakhana - Leading healthcare clinic in Sindh, Pakistan. Providing compassionate medical care, treatment services, and consultation in Karachi, Hyderabad, Mirpurkhas, and Dadu. مفید عام دواخانہ - بہترین طبی خدمات',
	keywords: [
		'Dawakhana',
		'Mufeed e aam Dawakhana',
		'دواخانہ',
		'مفید عام دواخانہ',
		'Best Dawakhana in Pakistan',
		'Dawakhana in Sindh',
		'Dawakhana in Karachi',
		'Dawakhana in Hyderabad',
		'Dawakhana in Mirpurkhas',
		'Dawakhana in Dadu',
		'Herbal Medicine Pakistan',
		'Traditional Medicine Sindh',
		'جڑی بوٹیوں کی دوائی',
		'روایتی ادویات',
		'Clinic in Karachi',
		'Clinic in Hyderabad',
		'Clinic in Mirpurkhas',
		'Clinic in Dadu',
		'Healthcare Pakistan',
		'Medical clinic Sindh',
		'Doctor consultation Pakistan',
		'Treatment center Pakistan',
		'Best dawakhana in Pakistan',
		'Sindh medical clinic',
		'Pakistan healthcare',
		'Urdu dawakhana',
		'Traditional medicine Pakistan',
		'Herbal treatment Pakistan',
		'Natural medicine Sindh',
		'دوا خانہ کراچی',
		'دوا خانہ حیدرآباد',
		'دوا خانہ میرپورخاص',
		'دوا خانہ دادو',
	],
	authors: [{ name: 'Mufeed e aam Dawakhana' }],
	creator: 'Mufeed e aam Dawakhana',
	publisher: 'Mufeed e aam Dawakhana',
	metadataBase: new URL(siteUrl),
	icons: {
		icon: [
			{ url: '/favicon.ico', sizes: 'any' },
			{ url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
		],
		shortcut: '/favicon.ico',
		apple: [
			{ url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
		],
	},
	alternates: {
		canonical: '/',
		languages: {
			'en-PK': '/',
			'ur-PK': '/',
		},
	},
	openGraph: {
		title: 'Mufeed e aam Dawakhana - Best Medical Clinic in Pakistan',
		description: 'Leading healthcare clinic in Sindh, Pakistan. Providing compassionate medical care in Karachi, Hyderabad, Mirpurkhas, and Dadu. مفید عام دواخانہ',
		url: siteUrl,
		siteName: 'Mufeed e aam Dawakhana',
		locale: 'en_PK',
		type: 'website',
		images: [
			{
				url: '/logo.png',
				width: 1200,
				height: 630,
				alt: 'Mufeed e aam Dawakhana Logo',
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Mufeed e aam Dawakhana - Best Medical Clinic in Pakistan',
		description: 'Leading healthcare clinic in Sindh, Pakistan. Medical care in Karachi, Hyderabad, Mirpurkhas, and Dadu.',
		images: ['/logo.png'],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
	verification: {
		google: 'your-google-verification-code', // Add your Google Search Console verification code
	},
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" className={`${alexandria.variable} ${hanken.variable} ${amiri.variable} ${notoNastaliqUrdu.variable}`} suppressHydrationWarning>
			<head>
				<StructuredData />
				<link rel="icon" href="/favicon.ico" sizes="any" />
				<link rel="icon" href="/android-chrome-192x192.png" sizes="192x192" type="image/png" />
				<link rel="shortcut icon" href="/favicon.ico" />
				<link rel="apple-touch-icon" href="/android-chrome-192x192.png" />
				<link rel="manifest" href="/site.webmanifest" />
				<meta name="theme-color" content="#0f472c" />
				<meta name="msapplication-TileColor" content="#0f472c" />
				<meta name="geo.region" content="PK-SD" />
				<meta name="geo.placename" content="Sindh, Pakistan" />
			</head>
			<body suppressHydrationWarning>
				<LanguageProvider>
					<BranchProvider>{children}</BranchProvider>
				</LanguageProvider>
				<Analytics />
			</body>
		</html>
	);
} 