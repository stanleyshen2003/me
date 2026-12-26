import { isNoteSlug, loadNote } from "../../content/notes";

/* The Markdown renderer is most of this section's JS, so the list goes without. */
let reader = null;

export const loadReader = async () => {
	reader ??= (await import("./NoteReader")).default;
	return reader;
};

export const peekReader = () => reader;

export const loadMermaid = () => import("mermaid");

/* Fetches all that a note needs. Its page reports any error, not this. */
export const prefetchNote = async (slug) => {
	if (!isNoteSlug(slug)) return;
	try {
		const [note] = await Promise.all([loadNote(slug), loadReader()]);
		if (/^\s*```mermaid/m.test(note.source)) await loadMermaid();
	} catch {
		// Tried again when the note is opened
	}
};
