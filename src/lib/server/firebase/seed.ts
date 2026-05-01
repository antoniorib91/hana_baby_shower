import items from "$lib/assets/items.json" with { type: "json" };
import { addDoc, collection } from "firebase/firestore";
import { firestoreDB } from "./index.ts";

export function seed() {
  const listOfItems = items;

  listOfItems.forEach((item) => {
    addDoc(collection(firestoreDB, "items"), item);
  });
}
