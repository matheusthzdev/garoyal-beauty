import { createClient } from "@supabase/supabase-js";
import HomeClient from "@/components/HomeClient";

// Force dynamic to ensure we always get latest data from Supabase
export const dynamic = "force-dynamic";
export const revalidate = 0;

async function getDb() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || "",
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
  );

  const { data } = await supabase
    .from("site_data")
    .select("content")
    .eq("id", "garoyal-beauty")
    .maybeSingle();

  return data?.content || { 
    news: [], 
    gloss: [], 
    future: [], 
    banners: [], 
    sections: [
      { id: "news", title: "Novidades", subtitle: "Recém Chegados" },
      { id: "gloss", title: "Gloss Collection", subtitle: "Garoyal Beauty" },
      { id: "future", title: "Produtos Capilar", subtitle: "Cuidados Especiais" },
      { id: "corporal", title: "Corporal Collection", subtitle: "Body Splash / Bruma" }
    ],
    models: [],
    collections: []
  };
}

export default async function Home() {
  const db = await getDb();
  
  return <HomeClient db={db} />;
}