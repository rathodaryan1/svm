import { NextResponse } from "next/server";
import { requireAdminApi, canAccessModule } from "@/lib/auth/require-admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
]);

const DOCUMENT_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_DOC_BYTES = 10 * 1024 * 1024; // 10 MB

export async function POST(request: Request) {
  try {
    const session = await requireAdminApi();
    if (!canAccessModule(session.roleName, "files")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const bucket = String(formData.get("bucket") || "college-media");
    const folder = String(formData.get("folder") || "general")
      .replace(/[^a-zA-Z0-9_-]/g, "")
      .slice(0, 40) || "general";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    if (bucket !== "college-media" && bucket !== "college-documents") {
      return NextResponse.json({ error: "Invalid bucket." }, { status: 400 });
    }

    if (bucket === "college-media") {
      if (!IMAGE_MIME_TYPES.has(file.type)) {
        return NextResponse.json(
          { error: "Only JPG, PNG, WebP, or SVG images are allowed." },
          { status: 400 }
        );
      }
      if (file.size > MAX_IMAGE_BYTES) {
        return NextResponse.json(
          { error: "Image must be 5 MB or smaller." },
          { status: 400 }
        );
      }
    } else {
      if (!DOCUMENT_MIME_TYPES.has(file.type)) {
        return NextResponse.json(
          { error: "Only PDF or Word documents are allowed." },
          { status: 400 }
        );
      }
      if (file.size > MAX_DOC_BYTES) {
        return NextResponse.json(
          { error: "Document must be 10 MB or smaller." },
          { status: 400 }
        );
      }
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const storagePath = `${folder}/${Date.now()}-${safeName}`;
    const arrayBuffer = await file.arrayBuffer();

    const supabase = await createServerSupabaseClient();
    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(storagePath, arrayBuffer, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json(
        { error: uploadError.message || "Storage upload failed." },
        { status: 500 }
      );
    }

    const { data: urlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(storagePath);

    await supabase.from("media_files").insert({
      file_name: file.name,
      storage_path: storagePath,
      bucket_name: bucket,
      public_url: urlData.publicUrl,
      mime_type: file.type,
      file_size: file.size,
      folder,
      uploaded_by: session.userId,
    });

    await supabase.from("activity_logs").insert({
      actor_id: session.userId,
      actor_email: session.email,
      action: "UPLOAD",
      entity_type: "media_files",
      entity_id: storagePath,
      summary: `Uploaded ${file.name} to ${bucket}/${folder}`,
    });

    return NextResponse.json(
      {
        public_url: urlData.publicUrl,
        storage_path: storagePath,
        file_name: file.name,
        bucket_name: bucket,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (err instanceof Error && err.message === "PASSWORD_CHANGE_REQUIRED") {
      return NextResponse.json(
        { error: "Initial password change required." },
        { status: 403 }
      );
    }
    if (err instanceof Error && err.message === "FORBIDDEN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    return NextResponse.json({ error: "Upload error." }, { status: 500 });
  }
}
