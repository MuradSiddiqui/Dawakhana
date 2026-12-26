'use client';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { branches } from '../data/branches';
import { branchPhotos } from '../data/photos';
import { useBranch } from '../lib/BranchContext';
import { useLanguage } from '../lib/LanguageContext';
import { useNow } from '../lib/useNow';
import StatusLine from './StatusLine';

export default function BranchesGrid() {
	const { t } = useLanguage();
	const { select } = useBranch();
	const now = useNow();

	return (
		<div className="container-site">
			<h2 className="section-title">{t('branches.title')}</h2>
			<p className="mt-3 text-lg text-ink-soft">{t('branches.subtitle')}</p>

			{/* On wide screens the hovered or focused clinic opens up and the others make room. */}
			<ul className="mt-6 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:flex lg:h-[30rem]">
				{branches.map((branch) => (
					<li key={branch.id} className="reveal h-60 min-w-0 transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] sm:h-80 lg:h-full lg:flex-1 lg:focus-within:grow-[1.9] lg:hover:grow-[1.9]">
						<a href={`/#${branch.id}`} onClick={() => select(branch.id)} className="group relative block h-full overflow-clip rounded-3xl bg-leaf-900 shadow-card focus-visible:rounded-3xl">
							<Image
								fill
								sizes="(min-width: 1024px) 40vw, 50vw"
								src={branchPhotos[branch.id][0]}
								alt={`Mufeed e aam Dawakhana ${branch.city} branch - Medical clinic in ${branch.city}, Sindh`}
								className="object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-105"
							/>
							<span className="absolute inset-0 bg-gradient-to-t from-leaf-950 from-15% via-leaf-950/85 via-45% to-transparent to-80%" aria-hidden="true" />
							<span className="absolute inset-x-0 bottom-0 block p-4 text-white sm:p-6">
								<span className="block font-display text-xl sm:text-2xl font-semibold">{t(`cities.${branch.id}`)}</span>
								<span className="mt-1 block text-sm sm:text-base"><StatusLine branch={branch} now={now} tone="dark" /></span>
								<span className="mt-3 hidden items-center gap-2 whitespace-nowrap sm:inline-flex text-white/85 underline-offset-4 group-hover:underline">
									{t('status.viewDetails')}
									<ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" aria-hidden="true" />
								</span>
							</span>
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}
