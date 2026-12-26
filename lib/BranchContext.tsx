'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { branches, type Branch } from '../data/branches';

type BranchContextType = { selected: Branch; select: (id: Branch['id']) => void };

const BranchContext = createContext<BranchContextType | undefined>(undefined);

const byId = (id: string) => branches.find((b) => b.id === id);

/** One selected clinic, shared by the week strip, clinic cards, timings and visit planner. */
export function BranchProvider({ children }: { children: React.ReactNode }) {
	const [selected, setSelected] = useState<Branch>(branches[0]);

	// Links such as /#dadu open that clinic's tab.
	useEffect(() => {
		const syncFromHash = () => {
			const branch = byId(window.location.hash.slice(1));
			if (branch) setSelected(branch);
		};
		syncFromHash();
		window.addEventListener('hashchange', syncFromHash);
		return () => window.removeEventListener('hashchange', syncFromHash);
	}, []);

	return (
		<BranchContext.Provider value={{ selected, select: (id) => setSelected(byId(id) ?? branches[0]) }}>
			{children}
		</BranchContext.Provider>
	);
}

export function useBranch() {
	const context = useContext(BranchContext);
	if (!context) throw new Error('useBranch must be used within a BranchProvider');
	return context;
}
