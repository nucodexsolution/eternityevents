import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  EnquiryRecord,
  EnquiryStatus,
  readEnquiries,
  writeEnquiries,
} from "@/lib/enquiriesStore";

const ADMIN_COOKIE = "ee_admin_session";
const VALID_STATUSES: EnquiryStatus[] = [
  "New",
  "Contacted",
  "Follow-up",
  "Qualified",
  "Converted",
  "Lost",
];

async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE)?.value === "authenticated";
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const enquiries = await readEnquiries();
  return NextResponse.json({ enquiries });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const event_type = String(body.event_type || "").trim();
    const location = String(body.location || "").trim();

    if (!name || !phone || !event_type || !location) {
      return NextResponse.json(
        { error: "Name, phone, event type, and location are required." },
        { status: 400 }
      );
    }

    const enquiries = await readEnquiries();
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const record: EnquiryRecord = {
      id: `ENQ-${randomCode}`,
      name,
      phone,
      email: String(body.email || "").trim(),
      event_type,
      tentative_date: String(body.tentative_date || "").trim(),
      location,
      guest_range: String(body.guest_range || "").trim(),
      message: String(body.message || "").trim(),
      consent: Boolean(body.consent ?? true),
      source_page: String(body.source_page || "/contact"),
      status: "New",
      internal_note: "",
      created_at: new Date().toISOString(),
    };

    enquiries.unshift(record);
    await writeEnquiries(enquiries);

    return NextResponse.json(record, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!id) {
      return NextResponse.json({ error: "Enquiry ID is required." }, { status: 400 });
    }

    const enquiries = await readEnquiries();
    const idx = enquiries.findIndex((e) => e.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    if (body.status && VALID_STATUSES.includes(body.status)) {
      enquiries[idx].status = body.status;
    }
    if (typeof body.internal_note === "string") {
      enquiries[idx].internal_note = body.internal_note;
    }

    await writeEnquiries(enquiries);
    return NextResponse.json(enquiries[idx]);
  } catch {
    return NextResponse.json({ error: "Failed to update enquiry." }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Enquiry ID is required." }, { status: 400 });
  }

  const enquiries = await readEnquiries();
  const filtered = enquiries.filter((e) => e.id !== id);
  await writeEnquiries(filtered);

  return NextResponse.json({ deleted: id });
}
