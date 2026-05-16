import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const BUCKET = "uploads";

export async function POST(request: Request) {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || "",
      process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
    );
    const formData = await request.formData();
    const file = formData.get("file") as File;


    if (!file) {
      return NextResponse.json({ error: "Nenhum arquivo enviado" }, { status: 400 });
    }

    const buffer = await file.arrayBuffer();
    const fileName = `${Date.now()}_${file.name.replace(/\s+/g, "_")}`;
    
    // Caminho no Supabase Storage
    const path = `product-images/${fileName}`;

    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(path, buffer, {
        contentType: file.type,
        upsert: true
      });

    if (error) throw error;

    // Gerar URL pública
    const { data: publicData } = supabase.storage
      .from(BUCKET)
      .getPublicUrl(path);

    return NextResponse.json({ success: true, path: publicData.publicUrl });
  } catch (error) {
    console.error("Erro no Upload para Supabase:", error);
    return NextResponse.json({ error: "Falha ao enviar para Supabase Storage" }, { status: 500 });
  }
}


