
<!-- npm run dev -->
<title>yes</title>
<h2 class="text-green-500">Welcome to <strong>MY</strong> SvelteKit</h2>
<p>i think this MIGHT be svelte (perchance)</p>

<script>
	import Nested from './nested.svelte';

    let count = $state(0);  //  $state allows count to change

	function increment() {
		count = count + count + 1;
	}

    const colors = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet'];
	let selected = $state(colors[0]);

    let m = $state({ x: 0, y: 0 });

	function onpointermove(event) {
		m.x = event.clientX;
		m.y = event.clientY;
	}

    let name = $state('world')

    let a = $state(1)
    let b = $state(2)
</script>


<Nested answer={42} />
<Nested />
<!-- Nested is just taking the code from nested.svelte and puting it in there, and setting answer the 42 -->
<!-- ignore the silly errors -->


<button onclick={increment}>
	Clicked {count}
	{count === 1 ? 'time' : 'times'}
</button>

{#if count > 10 * 10 ** 6}
	<p>{count} is greater than 1 MILLION 🤑🤑🤑</p>
{:else}
    <p>{count} is not greater than `1 million :(</p> 
    <!-- generally you don't want to use a "(" in a string -->
{/if}

<h1 style="color: {selected}">Pick a colour</h1>

<div class="height-full flex flex-col display-center">
	{#each colors as color, i}
		<button
			style="background: {color}"
			aria-label={color}
			aria-current={selected === color}
			onclick={() => selected = color}
		>{i + 1}</button>
	{/each}
</div>

<style lang="postcss">
	@reference "tailwindcss";

	h1 {
		transition: color 0.2s;
		font-size: 2rem;
		font-weight: 700;
	}

	div {
		display: grid;
		grid-template-columns: repeat(7, 1fr);
		grid-gap: 5px;
		max-width: 400px;
	}

	button {
		font-size: 1.4em;
		width: 6em;
		height: 6em;
		border-radius: 50%;
		background: radial-gradient(circle at 25% 25%, hsl(0, 100%, 50%) 0, hsl(0, 100%, 40%) 100%);
		box-shadow: 0 8px 0 hsl(0, 100%, 30%), 2px 12px 10px rgba(0,0,0,.35);
		color: hsl(0, 100%, 30%);
		text-shadow: -1px -1px 2px rgba(0,0,0,0.3), 1px 1px 2px rgba(255,255,255,0.4);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		transform: translate(0, -8px);
		transition: all 0.2s;
        background-image: url(point.jpeg);
	}

	button:active {
		transform: translate(0, -2px);
		box-shadow: 0 2px 0 hsl(0, 100%, 30%), 2px 6px 10px rgba(0,0,0,.35);
	}
    .mouse {
        background-color: aqua;
    }
</style>

<section {onpointermove} class="mouse">
	The pointer is at {Math.round(m.x)} x {Math.round(m.y)}
    <br><br><br><br><br><br><br><br>
</section>

<br>
<p>press e for a surprise :)</p>
<div onkeydowncapture={(e) => alert(`Yes not responding`)} role="presentation">
	<input onkeydowncapture={(e) => alert(`Just kidding :)`)} />
</div>

<br><br>

<input bind:value={name} />
<h1 class="bg-red-50">Hello {name}!</h1>

<br><br>

<label>
	<input type="number" bind:value={a} min="0" max="10" />
	<input type="range" bind:value={a} min="0" max="10" />
</label>

<label>
	<input type="number" bind:value={b} min="0" max="10" />
	<input type="range" bind:value={b} min="0" max="10" />
</label>

<!-- bind is essentially used to specifiy that something is changing, and how -->

<p>{a} + {b} = {a + b}</p>