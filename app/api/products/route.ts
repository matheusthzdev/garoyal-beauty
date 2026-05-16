import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
import { createClient } from "@supabase/supabase-js";

const ID = "garoyal-beauty";
const TABLE = "site_data";


export async function GET() {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || "",
      process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
    );

    const { data, error } = await supabase
      .from(TABLE)
      .select("content")
      .eq("id", ID)
      .maybeSingle(); // Usar maybeSingle para evitar erro caso não encontre

    if (error) {
      console.error("Supabase API error:", error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    
    const defaults = {
      news: [],
      gloss: [],
      future: [],
      banners: [],
      coupons: [],
      collections: [],
      models: [],
      sections: [
        { id: "news", title: "Novidades", subtitle: "Recém Chegados" },
        { id: "gloss", title: "Gloss Collection", subtitle: "Garoyal Beauty" },
        { id: "future", title: "Produtos Capilar", subtitle: "Cuidados Especiais" }
      ]
    };

    if (!data) {
      console.log("Nenhum dado encontrado no Supabase. Retornando padrão.");
      return NextResponse.json(defaults);
    }

    // Mesclar dados do Supabase com defaults para garantir que campos novos/ausentes existam
    const finalData = { ...defaults, ...data.content };

    // Garantir que collections e models existam
    if (!finalData.collections) finalData.collections = [];
    if (!finalData.models) finalData.models = [];

    return NextResponse.json(finalData);
  } catch (err: any) {
    console.error("Erro Crítico no Servidor:", err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}



export async function POST(request: Request) {
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || "",
      process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
    );
    const newData = await request.json();
    
    // Upsert em linha única para o site
    const { error } = await supabase
      .from(TABLE)
      .upsert({ id: ID, content: newData }, { onConflict: "id" });

    if (error) throw error;
    
    return NextResponse.json({ success: true, message: "Sincronizado com Supabase!" });
  } catch (error) {
    console.error("Erro ao salvar no Supabase:", error);
    return NextResponse.json({ error: "Falha ao salvar no Supabase" }, { status: 500 });
  }
}


