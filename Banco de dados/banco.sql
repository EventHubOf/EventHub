-- Criação do banco de dados Event Hub.
create database if not exists db_event_hub;
use db_event_hub;

-- Tabela de usuario
create table tb_usuario (
    cd_usuario int not null,
    nm_usuario varchar(100) not null,
    dt_nascimento date not null,
    cd_cpf char(11) not null unique,
    cd_rg varchar(12) not null,
    cd_telefone char(11) not null,
    ds_email varchar(100) not null unique,
    dt_aceite_termos datetime not null default current_timestamp,
    ds_versao_termos varchar(30) not null default '1.0',
    ic_excluido boolean not null default false,
    constraint pk_usuario
        primary key (cd_usuario)
);

-- Tabela de endereco usuario
create table tb_endereco_usuario (
    cd_endereco_usuario int not null,
    cd_usuario int not null unique,
    cd_cep char(8) not null,
    nm_rua varchar(100) not null,
    cd_numero varchar(11) not null,
    nm_bairro varchar(50) not null,
    nm_cidade varchar(50) not null,
    sg_estado char(2) not null,
    ds_complemento varchar(50) not null,
    ds_ponto_referencia varchar(100) not null,
    constraint pk_endereco_usuario
        primary key  (cd_endereco_usuario),
    constraint fk_endereco_usuario
    foreign key (cd_usuario)
    references tb_usuario(cd_usuario)
);

-- Tabela de senha usuario
create table tb_senha_usuario (
    id_senha_usuario int not null,
    cd_usuario int not null unique,
    ds_senha varchar(255) not null,
    constraint pk_id_senha_usuario
        primary key (id_senha_usuario),
    constraint fk_senha_usuario
        foreign key(cd_usuario)
        references tb_usuario(cd_usuario)
);

-- Tabela de empresa
create table tb_empresa (
    cd_empresa int not null,
    nm_razao_social varchar(150) not null,
    nm_fantasia varchar(150) not null,
    cd_cnpj char(14) not null unique,
    ds_categoria varchar(50) not null,
    ds_porte varchar(50) not null,
    cd_telefone char(11) not null,
    ds_email varchar(100) not null unique,
    dt_aceite_termos datetime not null default current_timestamp,
    ds_versao_termos varchar(30) not null default '1.0',
    ic_excluido boolean not null default false,
    constraint pk_empresa
        primary key (cd_empresa)
);

-- Tabela de endereco empresa
create table tb_endereco_empresa (
    cd_endereco_empresa int not null,
    cd_empresa int not null unique,
    cd_cep char(8) not null,
    nm_rua varchar(100) not null,
    cd_numero varchar(11) not null,
    nm_bairro varchar(50) not null,
    nm_cidade varchar(50) not null,
    sg_uf char(2) not null,
    ds_complemento varchar(50) not null,
    ds_ponto_referencia varchar(100) not null,
    constraint pk_cd_endereco_empresa
        primary key (cd_endereco_empresa),
    constraint fk_endereco_empresa
        foreign key (cd_empresa)
        references tb_empresa(cd_empresa)
);

-- Tabela de perfil empresa
create table tb_perfil_empresa (
    cd_perfil_empresa int not null,
    cd_empresa int not null unique,
    ds_area_atuacao varchar(50) not null,
    ds_empresa text not null,
    ds_site varchar(255) not null,
    ds_instagram varchar(255) not null,
    ds_facebook varchar(255) not null,
    ds_linkedin varchar(255) not null,
    constraint pk_cd_perfil_empresa
        primary key (cd_perfil_empresa),
    constraint fk_perfil_empresa
        foreign key (cd_empresa)
        references tb_empresa (cd_empresa)
    );

-- Tabela de responsavel legal
create table tb_responsavel_legal (
    cd_responsavel int not null,
    cd_empresa int not null unique,
    nm_responsavel varchar(100) not null,
    cd_cpf char(11) not null,
    cd_rg varchar(12) not null,
    ds_cargo varchar(50) not null,
    dt_nascimento date not null,
    cd_telefone char(11) not null,
    ds_email varchar(100) not null,
    constraint pk_cd_responsavel
        primary key (cd_responsavel),
    constraint fk_responsavel_empresa
        foreign key (cd_empresa)
        references tb_empresa(cd_empresa)
);

-- Tabela de senha empresa
create table tb_senha_empresa (
    id_senha_empresa int not null,
    cd_empresa int not null unique,
    ds_senha varchar(255) not null,
    constraint pk_id_senha_empresa
        primary key (id_senha_empresa),
    constraint fk_senha_empresa
        foreign key(cd_empresa)
        references tb_empresa(cd_empresa)
);

-- Tabela de evento
create table tb_evento (
    cd_evento int not null,
    cd_empresa int not null,
    nm_evento varchar(150) not null,
    ds_evento text not null,
    dt_evento datetime not null,
    nm_local varchar(150) not null,
    nm_cidade varchar(100) not null,
    sg_uf char(2) not null,
    ds_categoria varchar(50) not null,
    ds_duracao varchar(50) not null,
    ds_classificacao varchar(50) not null,
    ic_excluido boolean not null default false,
    constraint pk_cd_evento
    primary key (cd_evento),
    constraint fk_evento_empresa
        foreign key (cd_empresa)
        references tb_empresa(cd_empresa)
);

-- Tabela de tipo ingresso
create table tb_tipo_ingresso (
    cd_tipo_ingresso int not null,
    cd_evento int not null,
    ds_tipo varchar(50) not null,
    vl_ingresso decimal(10,2) not null,
    qt_disponivel int not null,
    ic_excluido boolean not null default false,
    constraint uq_tipo_evento unique (cd_evento, ds_tipo),
    constraint pk_cd_tipo_ingresso
        primary key(cd_tipo_ingresso),
    constraint fk_ingresso_evento
        foreign key (cd_evento)
        references tb_evento(cd_evento)
);

-- Tabela de compra
create table tb_compra (
    cd_compra int not null,
    cd_usuario int not null,
    cd_tipo_ingresso int not null,
    dt_compra datetime not null default current_timestamp,
    qt_ingressos int not null,
    cd_codigo varchar(50) not null unique,
    vl_unitario decimal(10,2) not null,
    ds_pagamento varchar(30) not null,
    qt_parcelas int not null default 1,
    constraint pk_cd_compra
        primary key (cd_compra),
    constraint fk_compra_usuario
        foreign key (cd_usuario)
        references tb_usuario(cd_usuario),
    constraint fk_compra_ingresso
        foreign key (cd_tipo_ingresso)
        references tb_tipo_ingresso(cd_tipo_ingresso)
);

-- Tabela de tag evento
create table tb_tag_evento (
    cd_evento int not null,
    ds_tag varchar(50) not null,
    constraint pk_tag_evento
        primary key (cd_evento, ds_tag),
    constraint fk_tag_evento
        foreign key (cd_evento)
        references tb_evento(cd_evento)
);

show tables;
