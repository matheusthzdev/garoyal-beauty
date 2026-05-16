import ProductClientPage from "@/components/ProductClientPage";
import { createClient } from "@supabase/supabase-js";

// Permitir que novos produtos sejam carregados dinamicamente sem erro de "param missing"
export const dynamicParams = true;
export const dynamic = "force-dynamic";

async function getSupabaseData() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || "",
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
  );

  const { data } = await supabase
    .from("site_data")
    .select("content")
    .eq("id", "garoyal-beauty")
    .maybeSingle();

  return data?.content || { gloss: [], news: [], future: [] };
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const db = await getSupabaseData();
  const all = [...(db.gloss || []), ...(db.news || []), ...(db.future || [])];
  
  // Busca direta no banco de dados sincronizado
  const product = all.find((p: any) => String(p.id) === String(params.id));

  if (!product) {
    return (
      <div className="h-screen bg-white flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-xs tracking-[0.5em] uppercase font-bold text-gray-300 mb-4">Produto Não Encontrado</h2>
        <p className="text-[10px] text-gray-400 uppercase tracking-widest">Este produto pode ter sido removido ou o código está incorreto.</p>
        <a href="/" className="mt-8 text-[10px] font-bold text-pink-500 border-b border-pink-500 pb-1">VOLTAR PARA HOME</a>
      </div>
    );
  }

  return <ProductClientPage product={product} />;
}
