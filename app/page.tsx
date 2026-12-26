import SearchCatalog from "@/components/SearchCatalog";
import { catalog } from "@/lib/catalog";

export default function HomePage() {
	return (
		<main className="flex-1 bg-zinc-50 px-5 py-12 sm:px-8 sm:py-16">
			<div className="mx-auto max-w-6xl">
				<section className="mb-10">
					<p className="text-sm font-semibold tracking-wide text-violet-700">Your next favorite starts here</p>
					<h1 className="mt-2 text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl">
						Welcome to PixelHub
					</h1>
					<p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600">
						Explore hand-picked games and movies, then search by title or genre to find something for your next free night.
					</p>
				</section>

				<section aria-labelledby="catalog-heading">
					<div className="mb-5 flex flex-wrap items-end justify-between gap-3">
						<div>
						<p className="text-xs font-bold tracking-[0.14em] text-zinc-500 uppercase">The collection</p>
						<h2 id="catalog-heading" className="mt-1 text-2xl font-bold tracking-tight text-zinc-900">
							Find your next pick
						</h2>
						</div>
						<span className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-600">
							{catalog.length} picks
						</span>
					</div>
					<SearchCatalog items={catalog} />
				</section>
			</div>
		</main>
	);
}