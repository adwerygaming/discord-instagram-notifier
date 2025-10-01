import { QuickDB } from "quick.db";
import { _dirname } from "../utils/Path.js";
import path from "path";
import fs from "fs"

const rootDir = path.join(_dirname, "..", "db")
if (!fs.existsSync(rootDir)) fs.mkdirSync(rootDir);

const Database = new QuickDB({ filePath: path.join(rootDir, "bot.sqlite") })

export default Database