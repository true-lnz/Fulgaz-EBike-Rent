const origin =
	typeof window !== "undefined" ? window.location.origin : "https://fulgaz.ru";

function ensureTrailingSlash(value: string): string {
	return value.endsWith("/") ? value : `${value}/`;
}

export const BASE_URL = ensureTrailingSlash(
	import.meta.env.VITE_BASE_URL || origin
);

export const BASE_IMAGE_URL = ensureTrailingSlash(
	import.meta.env.VITE_BASE_IMAGE_URL || `${origin}/uploads`
);
