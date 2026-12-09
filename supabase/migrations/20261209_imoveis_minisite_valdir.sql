-- Marca quais imóveis aparecem no mini site (link da bio) do Valdir: /valdir
alter table imoveis add column if not exists mostrar_minisite_valdir boolean not null default false;

notify pgrst, 'reload schema';
