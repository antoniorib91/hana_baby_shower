import { json } from "@sveltejs/kit";
import { seed } from "../../../../lib/server/firebase/seed.ts";
export const GET = () => {
  seed();
  return json([]);
};
