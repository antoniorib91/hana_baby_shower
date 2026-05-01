import { type RequestHandler } from "@sveltejs/kit";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { catchErrorResponse, createResponse } from "$lib/server/responses";
import { validateSlug } from "$lib/server/validators";
import { firestoreDB } from "$lib/server/firebase";

export const PATCH: RequestHandler = async ({ params, request }) => {
  try {
    validateSlug(params.slug);

    const { status } = await request.json();
    const itemId: string = params.slug as string;
    const docRef = doc(firestoreDB, "items", itemId);

    await updateDoc(docRef, { status });
    const document = await getDoc(docRef);

    return createResponse({ success: true, data: document.data() }, 200);
  } catch (error) {
    return catchErrorResponse(error);
  }
};

export const GET: RequestHandler = async ({ params }) => {
  try {
    validateSlug(params.slug);
    const itemId: string = params.slug as string;
    const docRef = doc(firestoreDB, "items", itemId);
    const docSnapshot = await getDoc(docRef);

    if (!docSnapshot.exists()) {
      return createResponse({ success: true, data: "Item not found" }, 200);
    }
    return createResponse({ success: true, data: docSnapshot.data() }, 200);
  } catch (error) {
    return catchErrorResponse(error);
  }
};
