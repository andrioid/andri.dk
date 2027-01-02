import { getCollection, type CollectionEntry } from "astro:content";

type Project = CollectionEntry<"project">;

/** Adding a description reserves the Markdown body for the project's own page. */
export function projectPath({ id, data }: Project) {
	return data.description && !data.hidden ? `/projects/${id}/` : undefined;
}

export async function getProjectPages() {
	const projects = await getCollection("project");
	return projects.flatMap((project) => {
		const path = projectPath(project);
		return path ? [{ project, path }] : [];
	});
}

/** Preserve frontmatter order and skip duplicates, hidden projects and missing IDs. */
export async function linkedProjects(ids: string[]) {
	if (!ids.length) return [];
	const pages = await getProjectPages();
	return [...new Set(ids)].flatMap((id) =>
		pages.filter(({ project }) => project.id === id),
	);
}
