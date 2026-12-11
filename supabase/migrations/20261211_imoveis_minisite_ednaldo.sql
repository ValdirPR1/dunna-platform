-- Marca quais imóveis aparecem no mini site (link da bio) do Ednaldo: /ednaldo
alter table imoveis add column if not exists mostrar_minisite_ednaldo boolean not null default false;

notify pgrst, 'reload schema';
