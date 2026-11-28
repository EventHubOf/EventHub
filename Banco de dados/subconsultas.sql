use db_event_hub;

-- Ingressos com preço acima da média
select ds_tipo, vl_ingresso from tb_tipo_ingresso
    where vl_ingresso > (select avg(vl_ingresso) from tb_tipo_ingresso);

-- Usuários que compraram pelo Pix
select nm_usuario from tb_usuario where cd_usuario in (
    select cd_usuario from tb_compra where lower(ds_pagamento) = 'pix');

-- Eventos que tiveram vendas
select nm_evento from tb_evento where cd_evento in (
    select cd_evento from tb_tipo_ingresso where cd_tipo_ingresso in (
        select cd_tipo_ingresso from tb_compra));

-- Ingressos que foram comprados em quantidade igual a dois
select ds_tipo, vl_ingresso from tb_tipo_ingresso where cd_tipo_ingresso in (
    select cd_tipo_ingresso from tb_compra where qt_ingressos = 2);
