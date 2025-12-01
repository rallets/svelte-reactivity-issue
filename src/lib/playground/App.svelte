<script>
	import { Store } from './store.svelte.ts';
	Store.init();

	const derivedState = $derived(Store.derivedState);
</script>

<h1>{derivedState}</h1>

<button onclick={() => Store.selectPoint(1, 1)}> select </button>
<button onclick={() => Store.unselectPoint()}> unselect </button>
