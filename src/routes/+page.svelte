<script lang="ts">
    import items from '$lib/assets/items.json';
	import Card from '$lib/components/Card.svelte';
    // const items = {}

</script>
<div class="flex flex-col font-noticia text-rose-300">
	<section class="bg-hana flex h-screen flex-col bg-cover bg-top-right">
		<div class="flex h-full flex-col items-center justify-end">
			<h1 class="text-center text-6xl font-bold">Chá de Bebê</h1>
			<h1 class="mt-4 text-center text-8xl font-bold">Hana</h1>
		</div>
		<div class="flex h-auto w-full justify-center p-8">
			<div class="flex flex-col justify-center bg-white p-8">
				<h2>Instruções:</h2>
				<ol class="ml-8 list-decimal">
					<li>Escolha o presente que você quer me dar e clique no botão: Vou comprar;</li>
					<li>Compre o presente na lista do site da Amazon ou na loja de sua preferência;</li>
					<li>
						Se comprar no site o presente vai direto pra casa da vovó ou se for em alguma loja
						entregue para a mamãe no dia do meu chá;
					</li>
				</ol>
				<p class="mt-4">Com amor Hana ♡</p>
			</div>
		</div>
	</section>
	<section class="flex h-screen items-center justify-center bg-pink-100 text-purple-300">
		<div class="flex h-1/3 w-1/2 flex-col items-center justify-center bg-pink-100 p-8">
			<div>
				<span class="text-xl font-bold">Quando?</span>
				<p class="text-4xl font-bold">30 de maio de 2026</p>
			</div>
		</div>
		<div class="border-r-2 border-gray-400"></div>
		<div class="flex h-1/3 w-1/2 flex-col items-center justify-center p-8">
			<div>
				<span class="text-xl font-bold">Onde?</span>
				<p class="text-4xl font-bold">Colônia Japonesa, Ivoti - RS</p>
			</div>
		</div>
		<!-- https://www.google.com/maps/place/29%C2%B035'45.0%22S+51%C2%B007'34.6%22W/@-29.5958199,-51.1284337,18z/data=!3m1!4b1!4m7!1m2!2m1!1sColonia+Japonesa+Ivoti!3m3!8m2!3d-29.595822!4d-51.126264?entry=ttu&g_ep=EgoyMDI2MDQyMi4wIKXMDSoASAFQAw%3D%3D -->
	</section>
	<section>
		<div class="flex flex-row flex-wrap">
            {#each items as item (item.id)}
                <div class="w-1/6 p-4">
                    <Card {item}  />
                </div>
            {/each}
        </div>
	</section>
	<!--     
		<h2 class="text-center text-4xl font-bold text-purple-950">
            30 de maio de 2026
        </h2> -->
	<!-- <h1>Welcome to SvelteKit</h1>
    <p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p> -->
</div>
