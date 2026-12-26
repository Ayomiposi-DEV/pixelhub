import Link from "next/link";

export default function AboutPage() {
	return (
		<main className="flex flex-1 items-center bg-zinc-50 px-5 py-12 sm:px-8 sm:py-16">
			<div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-center">
				<section>
					<p className="text-sm font-semibold tracking-wide text-violet-700">A little about us</p>
					<h1 className="mt-2 text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl">
						About This Site
					</h1>
					<p className="mt-5 max-w-xl text-base leading-7 text-zinc-600">
						PixelHub is a small discovery guide for game and movie fans. Browse a hand-picked collection, check ratings, and find something new to play or watch.
					</p>
					<Link
						href="/"
						className="mt-7 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-violet-600"
					>
						<span aria-hidden="true">←</span> Back to Home
					</Link>
				</section>

				<aside className="relative overflow-hidden rounded-3xl border border-violet-100 bg-white p-7 shadow-sm sm:p-9">
					<div aria-hidden="true" className="absolute -top-16 right-[-2rem] h-40 w-40 rounded-full bg-violet-100/80 blur-2xl" />
					<div className="relative">
						<span className="inline-flex rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold tracking-wide text-violet-700 uppercase">
							PixelHub favorite
						</span>
						<p className="mt-7 text-sm font-semibold text-zinc-500">My #1 Pick</p>
						<h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950">Hades II</h2>
						<div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-500">
							<span>Game</span><span aria-hidden="true">·</span><span>Action · Adventure</span><span aria-hidden="true">·</span>
							<span className="text-amber-700">★ 9.2 / 10</span>
						</div>
						<p className="mt-5 text-sm leading-6 text-zinc-600">
							Battle mythical foes in a fast-paced journey through the Underworld—a stylish pick for anyone craving an action-packed adventure.
						</p>
					</div>
				</aside>
			</div>
		</main>
	);
}