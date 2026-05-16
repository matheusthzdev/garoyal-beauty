import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

// Gera um ID curto e único (ex: GB-12AB)
function generateOrderId() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "GB-";
  for (let i = 0; i < 4; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const orderId = generateOrderId();
    
    const { error } = await supabase
      .from("orders")
      .insert([
        {
          id: orderId,
          customer_name: body.name,
          whatsapp: body.whatsapp,
          address: body.address,
          cart_items: body.cart_items,
          total: body.total,
          status: "pendente"
        }
      ])
      .select();

    if (error) throw error;
    return NextResponse.json({ success: true, orderId });
  } catch (error: any) {
    console.error("Erro ao salvar pedido:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  try {
    if (id) {
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("id", id.toUpperCase())
        .single();

      if (error) return NextResponse.json({ error: "Pedido não encontrado" }, { status: 404 });
      return NextResponse.json(data);
    } else {
      // Retorna os últimos 50 pedidos se nenhum ID for passado
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);

      if (error) throw error;
      return NextResponse.json(data);
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, status } = await request.json();

    // 1. Atualiza status do pedido
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (orderError) throw orderError;

    // 2. Se confirmado, reduz estoque
    if (status === "confirmado") {
      const { data: siteData, error: fetchError } = await supabase
        .from("site_data")
        .select("content")
        .eq("id", "garoyal-beauty")
        .single();

      if (fetchError) throw fetchError;

      const newContent = { ...siteData.content };
      
      // Itera sobre os itens do carrinho para tirar do estoque
      order.cart_items.forEach((item: any) => {
        const prodId = String(item.product.id);
        // Tenta achar em todas as categorias
        ["gloss", "news", "future"].forEach(cat => {
          if (newContent[cat] && Array.isArray(newContent[cat])) {
            newContent[cat] = newContent[cat].map((p: any) => {
              if (String(p.id) === prodId) {
                console.log(`Baixando estoque: ${p.name} (${p.stock} -> ${Math.max(0, (p.stock || 0) - item.quantity)})`);
                return { ...p, stock: Math.max(0, (p.stock || 0) - item.quantity) };
              }
              return p;
            });
          }
        });
      });

      // Salva estoque atualizado
      const { error: saveError } = await supabase
        .from("site_data")
        .update({ content: newContent })
        .eq("id", "garoyal-beauty");

      if (saveError) throw saveError;
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
