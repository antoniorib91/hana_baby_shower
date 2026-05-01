<script lang="ts">
  // import { onMount } from "svelte";
  import Fa from "svelte-fa";
  import Card from "$lib/components/Card.svelte";
  import { faClock, faLocationDot } from "@fortawesome/free-solid-svg-icons";
  import type { Item } from "$lib/models/item.model";

	let { data } = $props();
  let items: Item[] = $derived(data.items);

  // const getAllItems = async () => {
  //   const res = await fetch("/api/items", {
  //     method: "GET",
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //   });
  //   if (res.ok) {
  //     const response = await res.json();
  //     return response.data;
  //   }
  //   return [];
  // };

  const updateItemStatus = async (itemId: string, status: string) => {
    await fetch(`/api/items/${itemId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: status }),
    });
  };

  const handleBtnClick = async (item: Item) => {
    if (item.status === "available") {
      await updateItemStatus(item.id, "unavailable");
      items = items.map((i) =>
        i.id === item.id ? { ...i, status: "unavailable" } : i
      );
    }
  };

  // onMount(async () => {
  //   items = await getAllItems();
  //   items = items.map((i, index) => {
  //     if (i.status === "available" && index === 0) {
  //       i.status = "unavailable";
  //     }
  //     return i;
  //   });
  // });
</script>
<div class="flex flex-col font-noticia text-light-purple">
  <section class="bg-hana bg-cover bg-top-right">
    <div
      class="max-w-6xl mx-auto px-6 py-20 flex flex-col items-center text-center"
    >
      <div class="mt-12 md:mt-64 md:mb-20">
        <h1 class="font-bold text-4xl md:text-6xl text-light-purple">
          Chá de Bebê
        </h1>
        <h1 class="mt-3 font-bold text-5xl md:text-8xl text-light-purple">
          Hana
        </h1>
      </div>
      <div
        class="mt-8 w-full md:w-3/4 lg:w-2/3 bg-white p-6 md:p-10 rounded-lg shadow"
      >
        <h2 class="text-lg md:text-xl font-semibold">Instruções:</h2>
        <ul class="mt-3 ml-6 list-disc text-left text-sm md:text-base">
          <li>
            Escolha o presente que você quer me dar e clique no botão: Vou
            comprar;
          </li>
          <li>
            Caso seja um item <b>COM link</b> para comprar, clique no link para
            acessar a página de compra no site da Amazon;
          </li>
          <li>
            Caso seja um item <b>SEM link</b>, escolha a loja de sua
            preferência;
          </li>
          <li>
            Se comprar no site o presente vai direto pra casa da vovó ou se for
            em alguma loja entregue para a mamãe no dia do meu chá;
          </li>
        </ul>
        <p class="mt-4 text-sm md:text-base">Com amor Hana ♡</p>
      </div>
    </div>
  </section>
  <section class="bg-light-green text-light-purple py-12">
    <div class="max-w-6xl mx-auto px-6">
      <h2 class="text-center text-3xl md:text-5xl font-bold">Informações:</h2>
      <div class="mt-8 grid grid-cols-1 md:grid-cols-2 gap-2 items-stretch">
        <div
          class="flex items-center justify-center bg-olive-100 p-6 rounded-lg"
        >
          <div class="flex flex-col items-center">
            <Fa icon={faClock} class="text-3xl md:text-4xl" />
            <span class="mt-2 text-lg md:text-xl font-bold">Quando?</span>
            <p class="mt-2 text-lg md:text-2xl font-bold">
              30 de maio de 2026, às 15:00
            </p>
          </div>
        </div>
        <div
          class="flex items-center justify-center bg-olive-100 p-6 rounded-lg"
        >
          <div class="flex flex-col items-center">
            <Fa icon={faLocationDot} class="text-3xl md:text-4xl" />
            <span class="mt-2 text-lg md:text-xl font-bold">Onde?</span>
            <p class="mt-2 text-lg md:text-2xl font-bold">
              Colônia Japonesa, Ivoti - RS
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section class="py-8">
    <div class="max-w-6xl mx-auto px-4">
      <div
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 xl:gap-2"
      >
        {#each items as item (item.id)}
          <div class="w-full">
            <Card {item} onBtnClick={handleBtnClick} />
          </div>
        {/each}
      </div>
    </div>
  </section>
</div>
