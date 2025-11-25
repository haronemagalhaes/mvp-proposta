"use client";

import { useProposta } from "../hooks/useProposta";
import { Campo } from "../componentes/Campo";
import { Secao } from "../componentes/Secao";
import { UploadTemplate } from "../componentes/UploadTemplate";
import { BotaoGerar } from "../componentes/BotaoGerar";

export default function Page() {
  const {
    formData,
    alterarCampo,
    enviarTemplate,
    gerarDocumento,
    erro,
    carregando,
    nomeArquivo,
  } = useProposta();

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#020617",
        display: "flex",
        justifyContent: "center",
        padding: "2rem 1rem",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 1100,
          background:
            "radial-gradient(circle at top, rgba(56,189,248,0.18), transparent 55%), #020617",
          borderRadius: 24,
          padding: "1.8rem",
          border: "1px solid rgba(148,163,184,0.35)",
          color: "#e5e7eb",
          boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
        }}
      >
        <header style={{ marginBottom: "1.5rem" }}>
          <h1
            style={{
              fontSize: "1.7rem",
              fontWeight: 700,
              marginBottom: 4,
            }}
          >
            Gotec Solar · Preenchimento automático (DOCX)
          </h1>
          <p style={{ fontSize: "0.9rem", color: "#9ca3af" }}>
            Envie o template <strong>.docx</strong> com placeholders como{" "}
            <code>[cliente_nome]</code>, <code>[potencia_sistema]</code>,{" "}
            <code>[kit_fechado_custo_total]</code> etc. Preencha os campos abaixo e
            baixe a proposta montada com o mesmo layout e imagens.
          </p>
        </header>

        {/* Upload do template */}
        <section
          style={{
            marginBottom: "1.5rem",
            padding: "1rem",
            borderRadius: 16,
            background:
              "linear-gradient(135deg, rgba(56,189,248,0.10), rgba(59,130,246,0.08))",
            border: "1px solid rgba(59,130,246,0.6)",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <h2
            style={{
              fontSize: "1rem",
              fontWeight: 600,
            }}
          >
            1. DOCX modelo
          </h2>
          <p style={{ fontSize: "0.85rem", color: "#d1d5db" }}>
            Use o arquivo <code>.docx</code> da proposta Gotec com todos os
            placeholders já configurados.
          </p>

          <UploadTemplate arquivo={nomeArquivo} onUpload={enviarTemplate} />
        </section>

        {/* Erro */}
        {erro && (
          <div
            style={{
              marginBottom: "1rem",
              padding: "0.75rem 1rem",
              borderRadius: 10,
              background: "rgba(239,68,68,0.12)",
              border: "1px solid rgba(248,113,113,0.7)",
              color: "#fecaca",
              fontSize: "0.85rem",
            }}
          >
            {erro}
          </div>
        )}

        {/* Formulário */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            gerarDocumento();
          }}
        >
          {/* Dados da Proposta */}
          <Secao titulo="Dados da Proposta">
            <Campo
              rotulo="Nome do Cliente"
              nome="cliente_nome"
              valor={formData.cliente_nome}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Data da Proposta"
              nome="cap_data"
              valor={formData.cap_data}
              onChange={alterarCampo}
              placeholder="Ex: 18/11/2025"
            />
          </Secao>

          {/* Localização do Sistema */}
          <Secao titulo="Localização do Sistema">
            <Campo
              rotulo="Estado"
              nome="cliente_estado"
              valor={formData.cliente_estado}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Cidade"
              nome="cliente_cidade"
              valor={formData.cliente_cidade}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Endereço"
              nome="cliente_endereco"
              valor={formData.cliente_endereco}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Número"
              nome="cliente_numero"
              valor={formData.cliente_numero}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Bairro"
              nome="cliente_bairro"
              valor={formData.cliente_bairro}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="CEP"
              nome="cliente_cep"
              valor={formData.cliente_cep}
              onChange={alterarCampo}
            />
          </Secao>

          {/* Características gerais do sistema */}
          <Secao titulo="Características gerais do sistema">
            <Campo
              rotulo="Potência do sistema (kWp)"
              nome="potencia_sistema"
              valor={formData.potencia_sistema}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Qtd. de módulos"
              nome="modulo_quantidade"
              valor={formData.modulo_quantidade}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Potência dos módulos (W)"
              nome="modulo_potencia"
              valor={formData.modulo_potencia}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Qtd. inversores"
              nome="vc_qtd_inversor"
              valor={formData.vc_qtd_inversor}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Potência do inversor (kW)"
              nome="vc_pt_inversor"
              valor={formData.vc_pt_inversor}
              onChange={alterarCampo}
            />
          </Secao>

          {/* Conexão com a rede */}
          <Secao titulo="Conexão com a rede">
            <Campo
              rotulo="Tipo de sistema"
              nome="vc_tipo_sistema"
              valor={formData.vc_tipo_sistema}
              onChange={alterarCampo}
              placeholder="On-grid / Off-grid / Híbrido"
            />
            <Campo
              rotulo="Tensão nominal"
              nome="tensao_rede"
              valor={formData.tensao_rede}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="UC"
              nome="cap_uc"
              valor={formData.cap_uc}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Conexão (Fase)"
              nome="fase"
              valor={formData.fase}
              onChange={alterarCampo}
            />
          </Secao>

          {/* Estrutura de apoio */}
          <Secao titulo="Estrutura de apoio">
            <Campo
              rotulo="Inclinação (°)"
              nome="inclinacao"
              valor={formData.inclinacao}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Área estimada (m²)"
              nome="area_util"
              valor={formData.area_util}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Peso total (kg)"
              nome="vc_peso"
              valor={formData.vc_peso}
              onChange={alterarCampo}
            />
          </Secao>

          {/* Geração e consumo */}
          <Secao titulo="Geração e consumo">
            <Campo
              rotulo="Geração média mensal (kWh)"
              nome="vc_geracao_mensal"
              valor={formData.vc_geracao_mensal}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Consumo médio mensal (kWh)"
              nome="vc_consumo_mensal"
              valor={formData.vc_consumo_mensal}
              onChange={alterarCampo}
            />
          </Secao>

          {/* Investimento e condições comerciais */}
          <Secao titulo="Investimento e condições comerciais">
            <Campo
              rotulo="Valor total da proposta (R$)"
              nome="kit_fechado_custo_total"
              valor={formData.kit_fechado_custo_total}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Opção 1 - à vista (R$)"
              nome="vc_valor_a_vista"
              valor={formData.vc_valor_a_vista}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Metade na assinatura / metade na ativação (R$)"
              nome="vc_metade_a_vista"
              valor={formData.vc_metade_a_vista}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Entrada 40% (R$)"
              nome="vc_40_total"
              valor={formData.vc_40_total}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="6x sem juros (R$)"
              nome="vc_6_vezes"
              valor={formData.vc_6_vezes}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Entrada 20% (R$)"
              nome="vc_entrada_20"
              valor={formData.vc_entrada_20}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="12x fixas (R$)"
              nome="vc_12_fixas"
              valor={formData.vc_12_fixas}
              onChange={alterarCampo}
            />
          </Secao>

          {/* Retorno e economia */}
          <Secao titulo="Retorno e economia">
            <Campo
              rotulo="Economia total estimada (R$)"
              nome="vc_economia_total"
              valor={formData.vc_economia_total}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Economia média mensal (ano 5) (R$)"
              nome="vc_media_ano_5"
              valor={formData.vc_media_ano_5}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Economia média mensal (ano 1) (R$)"
              nome="vc_ano_1"
              valor={formData.vc_ano_1}
              onChange={alterarCampo}
            />
            <Campo
              rotulo="Payback (anos / texto)"
              nome="vc_payback"
              valor={formData.vc_payback}
              onChange={alterarCampo}
              placeholder="Ex: 4,2"
            />
          </Secao>

          {/* Garantias */}
          <Secao titulo="Garantias">
            <Campo
              rotulo="Garantia do inversor (texto)"
              nome="vc_garantia"
              valor={formData.vc_garantia}
              onChange={alterarCampo}
              placeholder="Ex: 10 anos"
            />
          </Secao>

          <BotaoGerar carregando={carregando} />
        </form>
      </div>
    </main>
  );
}
