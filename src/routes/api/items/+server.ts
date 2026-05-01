import { collection, getDocs } from "firebase/firestore";
import type { RequestHandler } from "@sveltejs/kit";
import { firestoreDB } from "../../../lib/server/firebase/index.ts";
import { createResponse } from "../../../lib/server/responses/index.ts";

export const GET: RequestHandler = async () => {
  const itemsRef = collection(firestoreDB, "items");
  const itemsSnapshot = await getDocs(itemsRef);

  if (itemsSnapshot.empty) {
    return createResponse({ success: true, data: [] }, 200);
  }

  const items = itemsSnapshot.docs.map((doc) => ({
    ...doc.data(),
    id: doc.id,
  }));
  return createResponse({ success: true, data: items }, 200);
};
