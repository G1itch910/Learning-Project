<script>
	/** @type {import('./$types').PageProps} */
	let { data, form, joke} = $props(); 
    // you can make new calls here
</script>
<head>
    <title>challenge :O</title>
    <meta charset="UTF-8"> 
</head>
<style lang="postcss">
    @reference "tailwindcss";
</style>
<body>
</body>
<div class="flex h-screen w-screen text-white items-center justify-center flex-col bg-linear-to-r from-cyan-500 to-blue-500">
    <div class="border-2 rounded-md p-5 m-5">
        <h1>HELLO!!!</h1>
    </div>
    <div class="border-2 rounded-md p-5 m-5">
        <form method="POST" action="?/normaltext">
            <button type="submit">
                <div>{@html data.silly}</div>
                {#if form} 
                <!-- checks if the form data exists -->
                    <div>{@html form?.data}</div> 
                    <img src="smilekitty.jpeg" alt="yes">
                {/if}
                <!-- queston says that it MIGHT exist (mayhaps) -->
            push this silly little button for 1 GAZILLION DOLLAS 🤑🤑🤑
            </button>
        </form>
    </div>
    <div class="border-2 rounded-md p-5 m-5">
        <form method="POST" action="?/ipleaker">
            <button type="submit">
                push me for a really funny joke
                <div>{@html joke?.text}</div> 
            </button>
        </form>
    </div>
</div>


<!-- bg-linear-to-r from-cyan-500 to-blue-500 -->