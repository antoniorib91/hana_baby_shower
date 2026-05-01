import type { Item } from "$lib/models/item.model";

  const getAllItems = async ({ fetch }) => {
    const res = await fetch("/api/items", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (res.ok) {
      const response = await res.json();
      const data = response.data.map((item: Item, index: number) => ({
        ...item,
        status: index === 0 ? "unavailable" : "available",
      }));
      return data;
    }
    return [];
  };

export const load = async ({ fetch  }) => {
  const items = await getAllItems({ fetch });

  return { items };
};