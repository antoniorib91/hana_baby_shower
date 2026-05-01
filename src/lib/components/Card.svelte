<script lang="ts">
  import Button from "./Button.svelte";
  import type { Item } from "$lib/models/item.model";

  interface ICardProps {
    item: Item;
    onBtnClick?: (item: Item) => void;
  }

  const { item, onBtnClick }: ICardProps = $props();
</script>

<div
  class="flex flex-col sm:h-auto md:h-96 w-full rounded-xl border p-4 shadow-sm hover:shadow-lg"
>
  <img
    src={item.imageUrl}
    alt={item.title}
    class="aspect-4/3 w-full object-contain"
  />
  <div class="h-full flex flex-col justify-between p-2">
    <div class="flex flex-col mt-4">
      <span class="mb-2 text-md font-bold">{item.title}</span>
      {#if item.href}
        <a
          href={item.href}
          target="_blank"
          rel="external"
          class="mb-2 text-light-rose text-md hover:underline"
        >Link para compra</a>
      {/if}
    </div>
    <Button
      onclick={onBtnClick && onBtnClick.bind(null, item)}
      disabled={item.status === "unavailable"}
    >
      {#if item.status === "available"}
        Vou comprar
      {:else}
        Já se foi o 🛸 voador
      {/if}
    </Button>
  </div>
</div>
