// performs actual clipboard operations
// import {randomUUID} from "node:crypto";

import db from "../database/db.js";
import {generatePasscode} from "../utils/passcode.js";

// const clipboardStore = new Map();

const insertClipboard = db.prepare(`
    INSERT INTO clipboards (passcode, text, created_at)
    VALUES (?, ?, ?)
    ON CONFLICT(passcode) DO NOTHING
`);

const selectClipboard = db.prepare(`
    SELECT passcode, text, created_at AS createdAt
    FROM clipboards
    WHERE passcode = ?
`)

export const saveClipboard = (text) => {
    let passcode;
    let result;

    const createdAt = new Date().toISOString();

    do {
        passcode = generatePasscode();
        result = insertClipboard.run(passcode, text, createdAt);
    }while (result.changes === 0)

    // clipboardStore.set(passcode, clipboard);

    return {
        passcode,
        text,
        createdAt
    };

    /*
     * Why returned clipboard ?
     * -> clipboard fields might require for sending success messages to the sender with the "id"
   */
}


export const getClipboard = (passcode) => {
    return selectClipboard.get(passcode);
}

