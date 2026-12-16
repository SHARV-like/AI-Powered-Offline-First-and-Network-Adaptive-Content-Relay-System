// performs actual clipboard operations
import {randomUUID} from "node:crypto";

const clipboardStore = new Map();

export const saveClipboard = (text) => {
    const id = randomUUID();

    const clipboard = {
        id,
        text,
        createdAt: new Date().toISOString()
    };

    clipboardStore.set(id, clipboard);

    return clipboard;

    /*
     * Why returned clipboard ?
     * -> clipboard fields might require for sending success messages to the sender with the "id"
   */
}


// if I had returned "id" from the "saveClipboard()":
/*
    export const getClipboard = (id) => {
    return clipboardStore.get(id);
    }
 */
