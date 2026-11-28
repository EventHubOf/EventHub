use db_event_hub;

alter table tb_empresa add ds_observacao varchar(100) not null default '';

-- Atualização de uma empresa cadastrada.
update tb_empresa
    set ds_observacao = 'Cadastro revisado'
        where cd_empresa = 1;

select cd_empresa, nm_fantasia, ds_observacao
    from tb_empresa where cd_empresa = 1;
