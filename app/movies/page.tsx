import CatalogGrid from "@/components/CatalogGrid";
import { catalog } from "@/lib/catalog";

const movies = catalog.filter((item) => item.type === "movie");

export default function MoviesPage() {
	return (
		<main className="flex-1 bg-zinc-50 px-5 py-12 sm:px-8 sm:py-16">
			<div className="mx-auto max-w-6xl">
				<p className="text-sm font-semibold tracking-wide text-violet-700">Lights down</p>
				<div className="mt-2 flex flex-wrap items-end justify-between gap-4">
					<div>
						<h1 className="text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl">Movies</h1>
						<p className="mt-3 max-w-xl text-base leading-7 text-zinc-600">
							Browse stories for your next movie night.
						</p>
					</div>
					<span className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-600">
						{movies.length} movies
					</span>
				</div>
				<div className="mt-8">
					<CatalogGrid items={movies} />
				</div>
			</div>
		</main>
	);
}