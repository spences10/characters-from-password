// Vite+ cannot run the Svelte mapper. Give only its TypeScript pass
// the fallback that svelte-check removes from Svelte's declarations.
declare module '*.svelte' {
	import type { Component } from 'svelte';
	const component: Component;
	export default component;
}
