<script lang="ts">
  import type { Snippet } from "svelte";

  interface IButtonProps {
    disabled?: boolean;
    onclick?: (event: MouseEvent) => void;
    children?: Snippet;
  }

  let { disabled = false, onclick, children }: IButtonProps = $props();
</script>

<button
  class={`w-full cursor-pointer hover:bg-middle-green hover:text-light-green rounded-md border p-2 shadow-sm hover:shadow-xl ${disabled ? "cursor-not-allowed opacity-50" : "bg-middle-green text-light-green"}`}
  {onclick}
  {disabled}
>
  {@render children?.()}
</button>
