// performs actual clipboard operations
// import {randomUUID} from "node:crypto";

import {generatePasscode} from "../utils/passcode.js";

const clipboardStore = new Map();

export const saveClipboard = (text) => {
    let passcode;

    do {
        passcode = generatePasscode();
    }while (clipboardStore.has(passcode))

    const clipboard = {
        passcode,
        text,
        createdAt: new Date().toISOString()
    };

    clipboardStore.set(passcode, clipboard);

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
