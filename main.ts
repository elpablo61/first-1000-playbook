import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Sell $250 AI-built landing pages to small businesses. Your agent finds 40 local firms a day with no website or a broken one, builds each a mockup, and emails it with a short pitch. Start cost: $0 on a free agent account. Days 1-2: outreach only, no sales yet. Days 3-7: close 1 in 10 replies. 6 sales x $250 = $1,500, minus $60 in fees and one $250 refund = $1,190, clearing $1,000. Today: list 10 local businesses for your agent to mock up.";

if (!entry) throw new Error("entry must not be empty");

const OUTPUT_FILE = "entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(`/output/${OUTPUT_FILE}`, entry, "utf8");
