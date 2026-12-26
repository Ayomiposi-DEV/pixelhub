import Link from "next/link";

export default function Footer() {
	return (
		<footer className="border-t border-zinc-200 bg-white">
			<div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:flex-row sm:px-8 sm:text-left">
				<p className="text-sm text-zinc-500">
					<span className="font-semibold text-zinc-800">PixelHub</span> — discover your next favorite.
				</p>
				<p className="text-xs text-zinc-500">
					Built for game and movie fans. <Link href="/about" className="underline decoration-zinc-300 underline-offset-4 hover:text-violet-700">About PixelHub</Link>
				</p>
			</div>
		</footer>
	);
}