import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

const supabase = createClient(supabaseUrl, supabaseKey);
const DB_PATH = path.join(__dirname, "../data/database.json");

async function migrate() {
  if (!supabaseUrl || !supabaseKey) {
    console.error("Erro: NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY precisam estar configuradas no seu ambiente.");
    return;
  }

  try {
    const data = JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
    console.log("Migrando dados para Supabase Table 'site_data'...");
    
    const { error } = await supabase
      .from('site_data')
      .upsert({ id: 'garoyal-beauty', content: data }, { onConflict: 'id' });

    if (error) throw error;
    
    console.log("Sucesso! Todos os dados foram migrados para o Supabase.");
  } catch (error) {
    console.error("Erro na migração:", error.message);
  }
}

migrate();
