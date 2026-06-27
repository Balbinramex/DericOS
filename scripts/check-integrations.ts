import { readFileSync, existsSync } from "fs";
import { resolve } from "path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function loadEnvLocal(): void {
  const envPath = resolve(process.cwd(), ".env.local");

  if (!existsSync(envPath)) {
    return;
  }

  const content = readFileSync(envPath, "utf-8");

  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex === -1) continue;

    const key = trimmed.slice(0, separatorIndex).trim();
    let value = trimmed.slice(separatorIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    process.env[key] = value;
  }
}

async function fetchTableCount(
  client: SupabaseClient,
  table: string,
): Promise<number> {
  const { count, error } = await client
    .from(table)
    .select("*", { count: "exact", head: true });

  if (error) {
    throw error;
  }

  return count ?? 0;
}

async function checkBalbino(): Promise<void> {
  console.log("Balbino OS");

  const url = process.env.NEXT_PUBLIC_BALBINO_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_BALBINO_SUPABASE_ANON_KEY?.trim();
  const envConfigured = Boolean(url && anonKey);

  console.log(`- env: ${envConfigured ? "OK" : "Pendente"}`);

  if (!envConfigured || !url || !anonKey) {
    console.log("- supabase: Erro");
    console.log("- imoveis: —");
    console.log("- itens: —");
    console.log("- reservas: —");
    console.log("- reservas_itens: —");
    return;
  }

  try {
    const client = createClient(url, anonKey);

    const [imoveis, itens, reservas, reservasItens] = await Promise.all([
      fetchTableCount(client, "imoveis"),
      fetchTableCount(client, "itens_compartilhados"),
      fetchTableCount(client, "reservas"),
      fetchTableCount(client, "reservas_itens"),
    ]);

    console.log("- supabase: OK");
    console.log(`- imoveis: ${imoveis}`);
    console.log(`- itens: ${itens}`);
    console.log(`- reservas: ${reservas}`);
    console.log(`- reservas_itens: ${reservasItens}`);
  } catch {
    console.log("- supabase: Erro");
    console.log("- imoveis: —");
    console.log("- itens: —");
    console.log("- reservas: —");
    console.log("- reservas_itens: —");
  }
}

function checkPerformance(): void {
  console.log("");
  console.log("Performance OS");
  console.log("- paused / mock");
}

async function main(): Promise<void> {
  loadEnvLocal();
  await checkBalbino();
  checkPerformance();
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
