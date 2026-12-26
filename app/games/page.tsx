import CatalogGrid from "@/components/CatalogGrid";
import { catalog } from "@/lib/catalog";

const games = catalog.filter((item) => item.type === "game");

export default function GamesPage() {
	return (
		<main className="flex-1 bg-zinc-50 px-5 py-12 sm:px-8 sm:py-16">
			<div className="mx-auto max-w-6xl">
				<p className="text-sm font-semibold tracking-wide text-violet-700">Press start</p>
				<div className="mt-2 flex flex-wrap items-end justify-between gap-4">
					<div>
						<h1 className="text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl">Games</h1>
						<p className="mt-3 max-w-xl text-base leading-7 text-zinc-600">
							Find an adventure, race, or new world to explore.
						</p>
					</div>
					<span className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-600">
						{games.length} games
					</span>
				</div>
				<div className="mt-8">
					<CatalogGrid items={games} />
				</div>
			</div>
		</main>
	);
}