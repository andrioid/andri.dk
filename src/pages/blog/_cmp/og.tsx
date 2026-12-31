import type { CollectionEntry } from "astro:content";
import { site } from "~/constants";
import { dateToIsoDate } from "~/lib/date-utils";

/** One continuous cursive stroke, lifting the pen only for the acute accent. */
function wavePath(i: number) {
	return `M 80 -40
		C 200 ${-45 + i * 36} 276 ${205 - i * 15} 400 66
		C 448 12 490 22 482 49
		C 471 16 418 34 398 86
		C 374 148 443 146 492 32
		C 447 166 486 143 553 58
		C 580 24 561 24 536 72
		C 494 155 598 137 613 61
		C 624 5 546 31 589 64
		C 655 115 728 ${128 - i * 6} 890 ${108 + i * 6}
		S 1100 180 1260 130
		M 580 12 l 27 -23`;
}

type PostProps = { post: CollectionEntry<"blog">; compact?: boolean };

export function OgPostCard({ post, compact = false }: PostProps) {
	const { date, description, title } = post.data;

	return (
		<div
			tw={
				compact
					? "w-full h-full flex flex-col text-white px-12 py-8 gap-5"
					: "w-full h-full flex flex-col justify-between text-white px-16 py-12"
			}
			style={{
				backgroundImage:
					"linear-gradient(115deg, #071426, #0b223c 65%, #103e65)",
			}}
		>
			<svg
				tw="absolute top-0 right-0"
				width="800"
				height="350"
				fill="none"
				stroke="#59b4ff"
				strokeWidth="2"
				strokeLinecap="round"
				opacity="0.43"
			>
				<g
					transform={
						compact
							? "translate(165 13) scale(0.53)"
							: "translate(-40 20) scale(0.88)"
					}
				>
					{Array.from({ length: compact ? 4 : 6 }, (_, i) => (
						<path
							transform={`translate(${(compact ? i * 2 : i) * 3} ${i * 1.2})`}
							key={i}
							d={wavePath(compact ? i * 2 : i)}
						/>
					))}
				</g>
			</svg>
			<div tw="flex items-center justify-between text-3xl">
				<span tw="font-bold">andri.dk</span>
				<span tw="text-2xl text-slate-300">{dateToIsoDate(date)}</span>
			</div>
			<div tw={compact ? "flex flex-col gap-2" : "flex flex-col gap-6"}>
				<h1
					tw="m-0 font-bold tracking-tight"
					style={{
						fontSize: compact ? 48 : title.length > 50 ? 62 : 72,
						lineHeight: 1.05,
					}}
				>
					{title}
				</h1>
				<p
					tw="m-0 text-slate-300"
					style={{ fontSize: compact ? 28 : 34, lineHeight: 1.3 }}
				>
					{description}
				</p>
			</div>
			{!compact && (
				<div
					tw="flex items-center justify-between pt-7"
					style={{ borderTop: "1px solid rgba(255,255,255,0.22)" }}
				>
					<div tw="flex items-center gap-4 text-3xl font-semibold">
						<img
							src="avatar"
							alt="avatar"
							tw="h-16 w-16 rounded-full"
						/>
						{site.author}
					</div>
					<div tw="flex gap-5 text-2xl" style={{ color: "#8acdff" }}>
						{post.data.tags?.map((tag) => (
							<span key={tag}>#{tag}</span>
						))}
					</div>
				</div>
			)}
		</div>
	);
}
