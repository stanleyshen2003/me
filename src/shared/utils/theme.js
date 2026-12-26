export const THEME_STORAGE_KEY = "theme";

export const THEME_COLORS = { light: "#ffffff", dark: "#121516" };

/*
 * Inlined in <head> so the theme is set before first paint. A theme the visitor
 * picked wins; otherwise the page follows the system setting, live.
 */
export const THEME_INIT_SCRIPT = `(function(){
var k=${JSON.stringify(THEME_STORAGE_KEY)},r=document.documentElement,m=matchMedia("(prefers-color-scheme: dark)");
function saved(){try{var t=localStorage.getItem(k);return t==="dark"||t==="light"?t:null}catch(e){return null}}
function apply(){r.dataset.theme=saved()||(m.matches?"dark":"light")}
apply();
m.addEventListener("change",apply);
addEventListener("storage",function(e){if(e.key===k||e.key===null)apply()});
})();`;

export const getTheme = () =>
	document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export const subscribeTheme = (onChange) => {
	const observer = new MutationObserver(onChange);
	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["data-theme"],
	});
	return () => observer.disconnect();
};

export const toggleTheme = () => {
	const next = getTheme() === "dark" ? "light" : "dark";
	document.documentElement.dataset.theme = next;
	document
		.querySelectorAll('meta[name="theme-color"]')
		.forEach((meta) => meta.setAttribute("content", THEME_COLORS[next]));
	try {
		localStorage.setItem(THEME_STORAGE_KEY, next);
	} catch {
		// Storage can be blocked; the choice then lasts for this page only
	}
};
