import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import crypto from "crypto";

const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4MB per file
const MAX_FILES = 10;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"];

export async function GET() {
  const supabase = createServerSupabaseClient();

  const { data, error } = await supabase
    .from("memories")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    console.error("Supabase fetch error:", error);
    return NextResponse.json(
      { error: "Unable to load memories. Please try again later." },
      { status: 500 }
    );
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const supabase = createServerSupabaseClient();

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  // Honeypot check — if this hidden field has a value, it's a bot
  const honeypot = formData.get("website") as string;
  if (honeypot) {
    // Silently accept to not tip off the bot
    return NextResponse.json({ success: true }, { status: 201 });
  }

  const name = (formData.get("name") as string)?.trim();
  const relationship = (formData.get("relationship") as string)?.trim();
  const message = (formData.get("message") as string)?.trim();
  const photos = formData.getAll("photos") as File[];

  // Validate required fields
  if (!name || !relationship || !message) {
    return NextResponse.json(
      { error: "Name, relationship, and message are required." },
      { status: 400 }
    );
  }

  // Validate text lengths
  if (name.length > 100) {
    return NextResponse.json({ error: "Name must be 100 characters or less." }, { status: 400 });
  }
  if (relationship.length > 100) {
    return NextResponse.json(
      { error: "Relationship must be 100 characters or less." },
      { status: 400 }
    );
  }
  if (message.length > 2000) {
    return NextResponse.json(
      { error: "Message must be 2000 characters or less." },
      { status: 400 }
    );
  }

  const validPhotos = photos.filter((f) => f.size > 0);

  if (validPhotos.length > MAX_FILES) {
    return NextResponse.json(
      { error: `You can upload up to ${MAX_FILES} photos at a time.` },
      { status: 400 }
    );
  }

  const photo_urls: string[] = [];

  // Handle photo uploads
  for (const photo of validPhotos) {
    if (!ALLOWED_IMAGE_TYPES.includes(photo.type)) {
      return NextResponse.json(
        { error: `"${photo.name}" is not a supported image type. Use JPEG, PNG, GIF, or WebP.` },
        { status: 400 }
      );
    }

    if (photo.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: `"${photo.name}" exceeds the 4MB limit.` },
        { status: 400 }
      );
    }

    const ext = photo.name.split(".").pop()?.toLowerCase() || "jpg";
    const safeExt = ["jpg", "jpeg", "png", "gif", "webp"].includes(ext) ? ext : "jpg";
    const filename = `${crypto.randomUUID()}.${safeExt}`;

    const buffer = Buffer.from(await photo.arrayBuffer());

    const { error: uploadError } = await supabase.storage
      .from("carol-chase-memoriam-photos")
      .upload(filename, buffer, {
        contentType: photo.type,
        upsert: false,
      });

    if (uploadError) {
      console.error("Supabase upload error:", uploadError);
      return NextResponse.json(
        { error: `Failed to upload "${photo.name}". Please try again.` },
        { status: 500 }
      );
    }

    const { data: urlData } = supabase.storage
      .from("carol-chase-memoriam-photos")
      .getPublicUrl(filename);

    photo_urls.push(urlData.publicUrl);
  }

  // Insert memory
  const { data, error } = await supabase
    .from("memories")
    .insert({ name, relationship, message, photo_urls })
    .select()
    .single();

  if (error) {
    console.error("Supabase insert error:", error);
    return NextResponse.json(
      { error: "Failed to save memory. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json(data, { status: 201 });
}
