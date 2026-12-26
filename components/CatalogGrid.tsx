import type { CatalogItem } from "@/lib/catalog";

export default function CatalogGrid({ items }: { items: CatalogItem[] }) {
	return (
		<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{items.map((item) => (
				<article
					key={item.id}
					className="group rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg"
				>
					<div className="flex items-start justify-between gap-3">
						<div>
							<span className="inline-flex rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-bold tracking-wide text-violet-700 uppercase">
								{item.type}
							</span>
							<h2 className="mt-3 text-lg font-bold leading-snug tracking-tight text-zinc-900">
								{item.title}
							</h2>
						</div>
						<span
							className="shrink-0 rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs font-bold text-amber-800"
							aria-label={`Rating ${item.rating} out of 10`}
						>
							<span aria-hidden="true">★ </span>{item.rating.toFixed(1)}
						</span>
					</div>
					<p className="mt-2 text-xs font-semibold text-zinc-500">{item.genre}</p>
					<p className="mt-4 text-sm leading-6 text-zinc-600">{item.summary}</p>
				</article>
			))}
		</div>
	);
}