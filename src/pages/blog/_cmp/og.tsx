import type { CollectionEntry } from "astro:content";
import { site } from "~/constants";
import { dateToIsoDate } from "~/lib/date-utils";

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
				opacity="0.16"
			>
				{Array.from({ length: 10 }, (_, i) => (
					<path
						key={i}
						d={`M 0 -20 C 240 ${-100 + i * 36} 360 ${195 - i * 32} 530 ${120 + i * 7} S 720 ${125 + i * 10} 840 ${170 + i * 18}`}
					/>
				))}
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
