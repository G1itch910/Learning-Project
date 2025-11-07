<script>
	/** @type {import('./$types').PageProps} */
	let { data } = $props();
</script>

<head>
    <title>challenge :O</title>
    <meta charset="UTF-8"> 
</head>
<style lang="postcss">
    @reference "tailwindcss";
</style>
<div class="flex flex-row h-screen w-screen bg-slate-0">
    <!-- row 1 -->
    <div class="flex flex-col bg-slate-950 h-screen w-1/2" style="font-family: Times New Roman, serif; font-size: 30px;">
        <!-- the 1st column -->
        <div class="flex flex-row h-1/3 w-full">
            <div class="bg-slate-950 w-1/2 p-5 m-2.5 rounded-xl border-4 border-slate-800/100 text-white flex-col relative flex">
                <p>Insights</p>
                <div class="absolute bottom-0 left-0 right-0 p-4">
                    <p>Analytics</p>
                    <p class="text-gray-500" style="font-size: 20px;">Track user behavior</p>
                </div>
            </div>
            <div class="bg-slate-950 w-1/2 p-5 m-2.5 rounded-xl border-4 border-slate-800/100 text-white flex-col relative flex">
                <p>Overview</p>
                <div class="absolute bottom-0 left-0 right-0 p-4">
                    <p>Dashboard</p>
                    <p class="text-gray-500" style="font-size: 20px;">Centralized data view</p>
                </div>
            </div>
        </div>
        <div class="bg-slate-950 h-2/3 w-auto p-5 m-5 border-4 rounded-xl border-slate-800/100 text-white flex-col relative flex">
            <p>Efficiency</p>
                <div class="absolute bottom-0 left-0 right-0 p-4">
                    <p>Automation</p>
                    <p class="text-gray-500" style="font-size: 20px;">Streamline Workflows</p>
                </div>
        </div>
    </div>

    <!-- Second Row -->

    <div class="flex flex-col bg-slate-950 h-screen w-1/2" style="font-family: Times New Roman, serif; font-size: 30px;">
        <!-- the 1st column -->
        <div class="bg-slate-950 h-2/3 w-auto p-5 m-5 border-4 rounded-xl border-slate-800/100 text-white flex-col relative flex">


            <p>Teamwork</p>



                <div class="absolute bottom-0 left-0 right-0 p-4">
                    <p>Collaboration</p>
                    <p class="text-gray-500" style="font-size: 20px;">Work together seamlessly</p>
                </div>
        </div>
        <!-- the second row -->
        <div class="flex flex-row h-1/3 w-full">
            <div class="bg-slate-950 w-1/2 p-5 m-2.5 rounded-xl border-4 border-slate-800/100 text-white flex-col relative flex">
                <p>Connectivity</p>
                <div class="absolute bottom-0 left-0 right-0 p-4">
                    <p>Integration</p>
                    <p class="text-gray-500" style="font-size: 20px;">Connect favorite tools</p>
                </div>
            </div>
            <div class="bg-slate-950 w-1/2 p-5 m-2.5 rounded-xl border-4 border-slate-800/100 text-white flex-col relative flex">
                <p>Protection</p>
                <div class="absolute bottom-0 left-0 right-0 p-4">
                    <p>Security</p>
                    <p class="text-gray-500" style="font-size: 20px;">Enterprise grade protection</p>
                </div>
            </div>
        </div>
    </div>
</div>

<div>{@html data.silly}</div>
