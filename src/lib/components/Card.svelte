<script lang="ts">
	import type { Item } from '$lib/models/item.model';

	interface ICardProps {
		item: Item;
	}

	const { item }: ICardProps = $props();
</script>

<div class="h-full w-full rounded-xl border border-gray-200 p-4">
	{#if item.imageUrl}
		<img src={item.imageUrl} alt={item.title} class="aspect-4/3 w-full object-contain" />
	{/if}
	<div class="flex flex-col justify-between p-2">
        <div class="h-full">
            <h2 class="mb-2 text-xl font-bold">{item.title}</h2>
            {#if item.href}
                <a href={item.href} target="_blank" rel="external" class="text-blue-500 hover:underline mb-2"
                    >Visit Item</a
                >
            {/if}
        </div>
		<button class="border-2 bg-blend-color rounded-md p-2 w-full cursor-pointer">
			{#if item.status === 'available'}
				Vou comprar
			{:else}
				Já se foi o 🛸 voador
			{/if}
		</button>
	</div>
</div>
