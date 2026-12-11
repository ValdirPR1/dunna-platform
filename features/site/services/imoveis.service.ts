import { supabase } from "@/lib/supabase";
import { CorretorSite, ImovelImagem, ImovelSite } from "../types/imovel";

async function anexarFotosCapa(
  imoveis: ImovelSite[]
): Promise<ImovelSite[]> {
  if (imoveis.length === 0) return imoveis;

  const ids = imoveis.map((i) => i.id);

  const { data: fotos, error } = await supabase
    .from("imovel_fotos")
    .select("*")
    .in("imovel_id", ids)
    .order("ordem");

  if (error || !fotos) {
    return imoveis;
  }

  const fotosPorId = new Map<string, string[]>();
  const capaPorId = new Map<string, string>();

  for (const foto of fotos as any[]) {
    const lista = fotosPorId.get(foto.imovel_id) ?? [];
    lista.push(foto.url);
    fotosPorId.set(foto.imovel_id, lista);

    if (foto.capa) {
      capaPorId.set(foto.imovel_id, foto.url);
    }
  }

  return imoveis.map((i) => {
    const lista = fotosPorId.get(i.id) ?? [];

    return {
      ...i,
      foto_capa: capaPorId.get(i.id) ?? lista[0] ?? null,
      // Limita a 5 fotos no carrossel do card, o suficiente pra
      // dar uma prévia sem pesar demais a listagem
      fotos: lista.slice(0, 5),
    };
  });
}

export async function getFeaturedProperties(): Promise<ImovelSite[]> {
  const { data, error } = await supabase
    .from("imoveis")
    .select("*")
    .eq("publicado", true)
    .order("destaque", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .limit(6);

  if (error) {
    console.error(error);
    return [];
  }

  return anexarFotosCapa(data as ImovelSite[]);
}

export async function getImoveis(): Promise<ImovelSite[]> {
  const { data, error } = await supabase
    .from("imoveis")
    .select("*")
    .eq("publicado", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    return [];
  }

  return anexarFotosCapa(data as ImovelSite[]);
}

export async function getImovelBySlug(
  slug: string
): Promise<ImovelSite | null> {
  const { data, error } = await supabase
    .from("imoveis")
    .select("*")
    .eq("slug", slug)
    .eq("publicado", true)
    .single();

  if (error || !data) {
    return null;
  }

  const [comFoto] = await anexarFotosCapa([data as ImovelSite]);
  return comFoto;
}

// Mantido por compatibilidade com quem já importava esse nome.
export const getPropertyBySlug = getImovelBySlug;

// Busca todas as fotos do imóvel (galeria completa da página de detalhe).
export async function getImagensImovel(
  imovelId: string
): Promise<ImovelImagem[]> {
  const { data, error } = await supabase
    .from("imovel_fotos")
    .select("*")
    .eq("imovel_id", imovelId)
    .order("ordem");

  if (error) {
    return [];
  }

  return (data as any[]).map((f) => ({
    id: f.id,
    imovel_id: f.imovel_id,
    url: f.url,
    ordem: f.ordem,
  }));
}

export async function getCorretorImovel(
  corretorId: string
): Promise<CorretorSite | null> {
  const { data, error } = await supabase
    .from("corretores")
    .select("id, nome, telefone, creci, foto")
    .eq("id", corretorId)
    .single();

  if (error || !data) return null;

  return data as CorretorSite;
}

export async function contarImoveisPublicados(): Promise<number> {
  const { count, error } = await supabase
    .from("imoveis")
    .select("*", { count: "exact", head: true })
    .eq("publicado", true);

  if (error) return 0;

  return count ?? 0;
}

// Busca outros imóveis publicados com perfil parecido: prioriza a
// mesma cidade e, entre esses, os de preço mais próximo do atual.
export async function getImoveisSemelhantes(
  imovel: ImovelSite
): Promise<ImovelSite[]> {
  let query = supabase
    .from("imoveis")
    .select("*")
    .eq("publicado", true)
    .neq("id", imovel.id)
    .limit(20);

  if (imovel.cidade) {
    query = query.eq("cidade", imovel.cidade);
  }

  const { data, error } = await query;

  if (error || !data || data.length === 0) return [];

  let lista = data as ImovelSite[];

  if (imovel.preco) {
    lista = lista.sort(
      (a, b) =>
        Math.abs((a.preco ?? 0) - imovel.preco!) -
        Math.abs((b.preco ?? 0) - imovel.preco!)
    );
  }

  return anexarFotosCapa(lista.slice(0, 4));
}

// Página pessoal do corretor (link da bio do Instagram): acha o
// corretor pelo CRECI e lista os imóveis publicados dele. Como lê
// direto do banco, o preço e a lista acompanham o site sempre.
export async function getCorretorPorCreci(
  creci: string
): Promise<CorretorSite | null> {
  const { data, error } = await supabase
    .from("corretores")
    .select("id, nome, telefone, creci, foto")
    .ilike("creci", `%${creci}%`)
    .limit(1)
    .maybeSingle();

  if (error || !data) return null;

  return data as CorretorSite;
}

export async function getImoveisDoCorretor(
  corretorId: string,
  limite = 8
): Promise<ImovelSite[]> {
  const { data, error } = await supabase
    .from("imoveis")
    .select("*")
    .eq("publicado", true)
    .eq("corretor_id", corretorId)
    .order("destaque", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .limit(limite);

  if (error || !data) {
    if (error) console.error(error);
    return [];
  }

  return anexarFotosCapa(data as ImovelSite[]);
}

// Imóveis marcados no CRM para o mini site de um corretor (coluna booleana
// em imoveis). Se nenhum estiver marcado (ou a coluna não existir),
// devolve lista vazia e a página cai nos imóveis do corretor.
export async function getImoveisMinisite(
  campo: "mostrar_minisite_valdir" | "mostrar_minisite_ednaldo",
  limite = 12
): Promise<ImovelSite[]> {
  const { data, error } = await supabase
    .from("imoveis")
    .select("*")
    .eq("publicado", true)
    .eq(campo, true)
    .order("destaque", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .limit(limite);

  if (error || !data || data.length === 0) return [];
  return anexarFotosCapa(data as ImovelSite[]);
}

export async function getCorretorPorNome(
  nome: string
): Promise<CorretorSite | null> {
  const { data, error } = await supabase
    .from("corretores")
    .select("id, nome, telefone, creci, foto")
    .ilike("nome", `%${nome}%`)
    .not("foto", "is", null)
    .limit(1)
    .maybeSingle();
  if (!error && data) return data as CorretorSite;

  const sem = await supabase
    .from("corretores")
    .select("id, nome, telefone, creci, foto")
    .ilike("nome", `%${nome}%`)
    .limit(1)
    .maybeSingle();
  return sem.data ? (sem.data as CorretorSite) : null;
}
