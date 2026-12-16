import {randomInt} from "node:crypto"

const CHARACTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export const generatePasscode = (length = 8) => {
    let passcode = "";

    for (let i = 0; i < length; i++) {
        const index = randomInt(CHARACTERS.length);
        passcode += CHARACTERS[index];
    }

    return passcode;
}
