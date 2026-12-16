import Database from "better-sqlite3"
import {mkdirSync} from "node:fs"
import {join} from "node:path"
import {fileURLToPath} from "node:url"

const storagePath = fileURLToPath(
    new URL("../../storage", import.meta.url)
);

mkdirSync(storagePath, {recursive:true});

const db = new Database(join(storagePath, "clipboard.db"));

db.exec(`
    CREATE TABLE IF NOT EXISTS clipboards (
        passcode TEXT PRIMARY KEY NOT NULL,
        text TEXT NOT NULL,
        created_at TEXT NOT NULL
    )`
)

export default db;