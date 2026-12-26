"use client";

import { useMemo, useState } from "react";
import type { CatalogItem } from "@/lib/catalog";
import CatalogGrid from "@/components/CatalogGrid";

export default function SearchCatalog({ items }: { items: CatalogItem[] }) {
	const [query, setQuery] = useState("");
	const filteredItems = useMemo(() => {
		const normalizedQuery = query.trim().toLocaleLowerCase();
		if (!normalizedQuery) return items;

		return items.filter((item) =>
			`${item.title} ${item.genre}`.toLocaleLowerCase().includes(normalizedQuery),
		);
	}, [items, query]);

	return (
		<div>
			<label htmlFor="catalog-search" className="sr-only">
				Search games and movies by title or genre
			</label>
			<div className="mb-6 flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-100">
				<svg
					aria-hidden="true"
					className="h-5 w-5 shrink-0 text-zinc-400"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.8"
				>
					<circle cx="10.8" cy="10.8" r="6.8" />
					<path strokeLinecap="round" d="m16 16 4.5 4.5" />
				</svg>
				<input
					id="catalog-search"
					type="search"
					value={query}
					onChange={(event) => setQuery(event.target.value)}
					placeholder="Search by title or genre..."
					className="min-w-0 flex-1 bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400"
				/>
				{query && (
					<button
						type="button"
						onClick={() => setQuery("")}
						className="rounded-lg px-2 py-1 text-xs font-semibold text-violet-700 hover:bg-violet-50 focus-visible:outline-2 focus-visible:outline-violet-600"
					>
						Clear
					</button>
				)}
			</div>

			<p className="mb-4 text-sm text-zinc-500" aria-live="polite">
				Showing {filteredItems.length} of {items.length} picks
			</p>

			{filteredItems.length === 0 ? (
				<div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-14 text-center">
					<p className="text-lg font-semibold text-zinc-900">No matches found</p>
					<p className="mt-2 text-sm text-zinc-500">Try another title or genre.</p>
				</div>
			) : (
				<CatalogGrid items={filteredItems} />
			)}
		</div>
	);
}