import { BundledLanguage, BundledTheme, HighlighterGeneric } from "shiki";
import { container, ContainerNode, text } from "takumi-js/helpers";

const DEFAULT_FONT_SIZE = 32;
const DEFAULT_LINE_HEIGHT = 1.3;

export function codesnippetToImageContainer({
	code,
	description,
	lang,
	theme = "github-dark",
	highlighter,
}: {
	code: string;
	description?: string;
	lang: BundledLanguage;
	theme?: string;
	highlighter: HighlighterGeneric<BundledLanguage, BundledTheme>;
}): ContainerNode {
	const { tokens, fg, bg } = highlighter.codeToTokens(code, {
		theme: theme,
		lang: lang,
	});

	const codeContainer = container({
		style: {
			color: fg,
			backgroundColor: bg,
			display: "flex",
			flexDirection: "column",
			width: "100%",
			height: "100%",
			fontSize: DEFAULT_FONT_SIZE,
			lineHeight: DEFAULT_LINE_HEIGHT,
			fontFamily: "Source Code Pro",
			whiteSpace: "pre",
			flexGrow: 1,
			flexBasis: 0,
			// Lines that overflow the bottom wrap into a second column; the gap
			// between columns pushes it off-canvas so it is never shown.
			flexWrap: "wrap",
			minWidth: 0,
			minHeight: 0,
			columnGap: "10em",
			borderRadius: "1rem",
			padding: "2rem",
			border: "0.1rem solid rgba(255,255,255,0.2)",
		},
		children: tokens.map((line) =>
			container({
				style: {
					display: "block",
					minHeight: "1em",
					width: "100%",
				},
				children: line.map((token) =>
					text(token.content, {
						color: token.color,
						display: "inline",
					}),
				),
			}),
		),
	});

	const root = container({
		style: {
			color: fg,
			backgroundColor: bg,
			display: "flex",
			flexDirection: "column",
			width: "100%",
			height: "100%",
			padding: "2rem",
			backgroundImage: "linear-gradient(to bottom, #033359ff, black)",
		},
		children: description
			? [
					text(description, {
						color: "#e5e7eb",
						fontSize: 30,
						marginBottom: "1.5rem",
					}),
					codeContainer,
				]
			: [codeContainer],
	});

	return root;
}
