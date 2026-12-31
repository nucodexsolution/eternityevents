import fs from "fs/promises";
import path from "path";

export type EnquiryStatus =
  | "New"
  | "Contacted"
  | "Follow-up"
  | "Qualified"
  | "Converted"
  | "Lost";

export interface EnquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  event_type: string;
  tentative_date: string;
  location: string;
  guest_range: string;
  message: string;
  consent: boolean;
  source_page: string;
  status: EnquiryStatus;
  internal_note: string;
  created_at: string;
}

const DATA_FILE = path.join(process.cwd(), "data", "enquiries.json");

async function ensureStore(): Promise<void> {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, "[]\n", "utf-8");
  }
}

export async function readEnquiries(): Promise<EnquiryRecord[]> {
  await ensureStore();
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function writeEnquiries(records: EnquiryRecord[]): Promise<void> {
  await ensureStore();
  await fs.writeFile(DATA_FILE, JSON.stringify(records, null, 2), "utf-8");
}
