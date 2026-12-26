import Link from "next/link";

const navigation = [
	{ label: "Home", href: "/" },
	{ label: "Games", href: "/games" },
	{ label: "Movies", href: "/movies" },
	{ label: "About", href: "/about" },
	// { label: "Contact", href: "/contact" },
];

export default function Header() {
	return (
		<header className="border-b border-zinc-200 bg-white">
			<div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
				<Link
					href="/"
					className="text-xl font-bold tracking-tight text-zinc-950 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600">
					PixelHub<span className="text-violet-600">.</span>
				</Link>

				<nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-2">
					{navigation.map((item) => (
						<Link
							key={item.href}
							href={item.href}
							className="rounded-lg px-2.5 py-2 text-sm font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 sm:px-3">
							{item.label}
						</Link>
					))}
				</nav>
			</div>
		</header>
	);
}
