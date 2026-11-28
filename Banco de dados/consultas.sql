use db_event_hub;


-- Consulta dos eventos cadastrados
select * from tb_evento;
select nm_evento as 'Nome do Evento', dt_evento as 'Data do Evento'
    from tb_evento;

-- Eventos e suas empresas 
select e.nm_evento, em.nm_fantasia
    from tb_evento as e inner join tb_empresa as em
        on e.cd_empresa = em.cd_empresa;

select e.nm_evento, em.nm_fantasia
    from tb_evento as e, tb_empresa as em
        where e.cd_empresa = em.cd_empresa;

-- Histórico de compras dos usuários
select u.nm_usuario, e.nm_evento, i.ds_tipo, c.dt_compra,
       c.qt_ingressos, c.qt_ingressos * c.vl_unitario as Total
    from tb_usuario as u inner join tb_compra as c
        on u.cd_usuario = c.cd_usuario
            inner join tb_tipo_ingresso as i
                on c.cd_tipo_ingresso = i.cd_tipo_ingresso
                inner join tb_evento as e
                    on i.cd_evento = e.cd_evento;

-- Endereço e filtro por estado
select e.nm_evento, concat(e.nm_cidade, ' - ', e.sg_uf) as Localizacao
    from tb_evento as e
        where e.sg_uf in ('SP', 'RJ');

-- Usuários que ainda não compraram
select u.nm_usuario
    from tb_usuario as u left join tb_compra as c
        on u.cd_usuario = c.cd_usuario
            where c.cd_compra is null;

-- Todas as empresas, mesmo sem eventos
select em.nm_fantasia, count(e.cd_evento) as total_eventos
    from tb_evento as e right join tb_empresa as em
        on e.cd_empresa = em.cd_empresa
            group by em.cd_empresa, em.nm_fantasia;

-- Exemplo de cross join: combinações de eventos e tipos de ingresso.
-- As combinações não representam necessariamente ingressos daquele evento.
select e.nm_evento, i.ds_tipo, i.vl_ingresso
    from tb_evento as e cross join tb_tipo_ingresso as i
        where e.cd_evento in (1, 2) and i.cd_tipo_ingresso in (1, 2, 3);

-- Faturamento por evento acima de 500 reais
select e.nm_evento, sum(c.qt_ingressos * c.vl_unitario) as Total
    from tb_evento as e join tb_tipo_ingresso as i
        on e.cd_evento = i.cd_evento
            join tb_compra as c on i.cd_tipo_ingresso = c.cd_tipo_ingresso
                group by e.cd_evento, e.nm_evento
                    having Total >= 500
                        order by Total desc;

-- Média, menor e maior preço
select avg(vl_ingresso) as media, min(vl_ingresso) as menor,
       max(vl_ingresso) as maior
    from tb_tipo_ingresso;

-- Ingressos vendidos por forma de pagamento
select ds_pagamento, sum(qt_ingressos) as total_ingressos
    from tb_compra
        group by ds_pagamento;

-- Empresas que ainda não cadastraram eventos
select em.nm_fantasia
    from tb_evento as e right join tb_empresa as em
        on e.cd_empresa = em.cd_empresa
            where e.cd_evento is null;
