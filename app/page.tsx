"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";

// TODOS os campos existentes no DOCX
type FormData = {
  // Cabeçalho / capa
  cliente_nome: string;
  cap_data: string;

  // Localização do sistema
  cliente_estado: string;
  cliente_cidade: string;
  cliente_endereco: string;
  cliente_numero: string;
  cliente_bairro: string;
  cliente_cep: string;

  // Características gerais do sistema
  potencia_sistema: string;
  modulo_quantidade: string;
  modulo_potencia: string;
  vc_qtd_inversor: string;
  vc_pt_inversor: string;

  // Conexão de rede
  vc_tipo_sistema: string;
  tensao_rede: string;
  cap_uc: string;
  fase: string;

  // Estrutura de apoio
  inclinacao: string;
  area_util: string;
  vc_peso: string;

  // Geração / Consumo
  vc_geracao_mensal: string;
  vc_consumo_mensal: string;

  // Investimento e condições
  kit_fechado_custo_total: string;
  vc_valor_a_vista: string;
  vc_metade_a_vista: string;
  vc_40_total: string;
  vc_6_vezes: string;
  vc_entrada_20: string;
  vc_12_fixas: string;

  // Retorno / economia
  vc_economia_total: string;
  vc_media_ano_5: string;
  vc_ano_1: string;
  vc_payback: string;

  // Garantias
  vc_garantia: string;
};

const initialFormData: FormData = {
  cliente_nome: "",
  cap_data: "",

  cliente_estado: "",
  cliente_cidade: "",
  cliente_endereco: "",
  cliente_numero: "",
  cliente_bairro: "",
  cliente_cep: "",

  potencia_sistema: "",
  modulo_quantidade: "",
  modulo_potencia: "",
  vc_qtd_inversor: "",
  vc_pt_inversor: "",

  vc_tipo_sistema: "",
  tensao_rede: "",
  cap_uc: "",
  fase: "",

  inclinacao: "",
  area_util: "",
  vc_peso: "",

  vc_geracao_mensal: "",
  vc_consumo_mensal: "",

  kit_fechado_custo_total: "",
  vc_valor_a_vista: "",
  vc_metade_a_vista: "",
  vc_40_total: "",
  vc_6_vezes: "",
  vc_entrada_20: "",
  vc_12_fixas: "",

  vc_economia_total: "",
  vc_media_ano_5: "",
  vc_ano_1: "",
  vc_payback: "",

  vc_garantia: "",
};

export default function Page() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [templateBytes, setTemplateBytes] = useState<ArrayBuffer | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleTemplateUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".docx")) {
      setErrorMsg("Envie um arquivo .docx (modelo do Word).");
      return;
    }

    try {
      const buf = await file.arrayBuffer();
      setTemplateBytes(buf);
      setFileName(file.name);
      setErrorMsg(null);
    } catch (err) {
      console.error(err);
      setErrorMsg("Erro ao ler o DOCX enviado.");
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      if (!templateBytes) {
        setErrorMsg("Envie primeiro o DOCX modelo (seu template Gotec Solar).");
        setLoading(false);
        return;
      }

      const content = new Uint8Array(templateBytes);
      const zip = new PizZip(content);

      const doc = new Docxtemplater(zip, {
        paragraphLoop: true,
        linebreaks: true,
        // usamos [campo] no DOCX
        delimiters: { start: "[", end: "]" },
      });

      // Passa TODOS os campos para o template
      doc.setData({
        cliente_nome: formData.cliente_nome,
        cap_data: formData.cap_data,

        cliente_estado: formData.cliente_estado,
        cliente_cidade: formData.cliente_cidade,
        cliente_endereco: formData.cliente_endereco,
        cliente_numero: formData.cliente_numero,
        cliente_bairro: formData.cliente_bairro,
        cliente_cep: formData.cliente_cep,

        potencia_sistema: formData.potencia_sistema,
        modulo_quantidade: formData.modulo_quantidade,
        modulo_potencia: formData.modulo_potencia,
        vc_qtd_inversor: formData.vc_qtd_inversor,
        vc_pt_inversor: formData.vc_pt_inversor,

        vc_tipo_sistema: formData.vc_tipo_sistema,
        tensao_rede: formData.tensao_rede,
        cap_uc: formData.cap_uc,
        fase: formData.fase,

        inclinacao: formData.inclinacao,
        area_util: formData.area_util,
        vc_peso: formData.vc_peso,

        vc_geracao_mensal: formData.vc_geracao_mensal,
        vc_consumo_mensal: formData.vc_consumo_mensal,

        kit_fechado_custo_total: formData.kit_fechado_custo_total,
        vc_valor_a_vista: formData.vc_valor_a_vista,
        vc_metade_a_vista: formData.vc_metade_a_vista,
        vc_40_total: formData.vc_40_total,
        vc_6_vezes: formData.vc_6_vezes,
        vc_entrada_20: formData.vc_entrada_20,
        vc_12_fixas: formData.vc_12_fixas,

        vc_economia_total: formData.vc_economia_total,
        vc_media_ano_5: formData.vc_media_ano_5,
        vc_ano_1: formData.vc_ano_1,
        vc_payback: formData.vc_payback,

        vc_garantia: formData.vc_garantia,
      });

      try {
        doc.render();
      } catch (error: any) {
        console.error(error);
        setErrorMsg(
          "Erro ao processar o template DOCX. Verifique se TODOS os placeholders existem e estão entre colchetes, ex: [cliente_nome]."
        );
        setLoading(false);
        return;
      }

      const out = doc.getZip().generate({
        type: "blob",
        mimeType:
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      });

      const url = URL.createObjectURL(out);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName
        ? fileName.replace(/\.docx$/i, "-preenchido.docx")
        : "proposta-preenchida.docx";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err?.message || "Erro ao gerar o DOCX.");
    } finally {
      setLoading(false);
    }
  }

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

        {/* Upload DOCX */}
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

          <label
            style={{
              marginTop: 6,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              cursor: "pointer",
            }}
          >
            <span
              style={{
                padding: "0.5rem 1rem",
                borderRadius: 999,
                border: "1px dashed rgba(148,163,184,0.9)",
                background: "rgba(15,23,42,0.9)",
                fontSize: "0.9rem",
              }}
            >
              Escolher DOCX
            </span>
            <input
              type="file"
              accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={handleTemplateUpload}
              style={{ display: "none" }}
            />
            <span style={{ fontSize: "0.85rem", color: "#e5e7eb" }}>
              {fileName ? `Carregado: ${fileName}` : "Nenhum arquivo selecionado"}
            </span>
          </label>
        </section>

        {errorMsg && (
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
            {errorMsg}
          </div>
        )}

        {/* Formulário grande dividido em seções */}
        <form onSubmit={handleSubmit}>
          {/* Cabeçalho */}
          <Section title="Dados da Proposta">
            <Field
              label="Nome do Cliente"
              name="cliente_nome"
              value={formData.cliente_nome}
              onChange={handleChange}
            />
            <Field
              label="Data da Proposta"
              name="cap_data"
              value={formData.cap_data}
              onChange={handleChange}
              placeholder="Ex: 18/11/2025"
            />
          </Section>

          {/* Localização */}
          <Section title="Localização do Sistema">
            <Field
              label="Estado"
              name="cliente_estado"
              value={formData.cliente_estado}
              onChange={handleChange}
            />
            <Field
              label="Cidade"
              name="cliente_cidade"
              value={formData.cliente_cidade}
              onChange={handleChange}
            />
            <Field
              label="Endereço"
              name="cliente_endereco"
              value={formData.cliente_endereco}
              onChange={handleChange}
            />
            <Field
              label="Número"
              name="cliente_numero"
              value={formData.cliente_numero}
              onChange={handleChange}
            />
            <Field
              label="Bairro"
              name="cliente_bairro"
              value={formData.cliente_bairro}
              onChange={handleChange}
            />
            <Field
              label="CEP"
              name="cliente_cep"
              value={formData.cliente_cep}
              onChange={handleChange}
            />
          </Section>

          {/* Sistema */}
          <Section title="Características gerais do sistema">
            <Field
              label="Potência do sistema (kWp)"
              name="potencia_sistema"
              value={formData.potencia_sistema}
              onChange={handleChange}
            />
            <Field
              label="Qtd. de módulos"
              name="modulo_quantidade"
              value={formData.modulo_quantidade}
              onChange={handleChange}
            />
            <Field
              label="Potência dos módulos (W)"
              name="modulo_potencia"
              value={formData.modulo_potencia}
              onChange={handleChange}
            />
            <Field
              label="Qtd. inversores"
              name="vc_qtd_inversor"
              value={formData.vc_qtd_inversor}
              onChange={handleChange}
            />
            <Field
              label="Potência do inversor (kW)"
              name="vc_pt_inversor"
              value={formData.vc_pt_inversor}
              onChange={handleChange}
            />
          </Section>

          {/* Conexão */}
          <Section title="Conexão com a rede">
            <Field
              label="Tipo de sistema"
              name="vc_tipo_sistema"
              value={formData.vc_tipo_sistema}
              onChange={handleChange}
              placeholder="On-grid / Off-grid / Híbrido"
            />
            <Field
              label="Tensão nominal"
              name="tensao_rede"
              value={formData.tensao_rede}
              onChange={handleChange}
            />
            <Field
              label="UC"
              name="cap_uc"
              value={formData.cap_uc}
              onChange={handleChange}
            />
            <Field
              label="Conexão (Fase)"
              name="fase"
              value={formData.fase}
              onChange={handleChange}
            />
          </Section>

          {/* Estrutura */}
          <Section title="Estrutura de apoio">
            <Field
              label="Inclinação (°)"
              name="inclinacao"
              value={formData.inclinacao}
              onChange={handleChange}
            />
            <Field
              label="Área estimada (m²)"
              name="area_util"
              value={formData.area_util}
              onChange={handleChange}
            />
            <Field
              label="Peso total (kg)"
              name="vc_peso"
              value={formData.vc_peso}
              onChange={handleChange}
            />
          </Section>

          {/* Geração / Consumo */}
          <Section title="Geração e consumo">
            <Field
              label="Geração média mensal (kWh)"
              name="vc_geracao_mensal"
              value={formData.vc_geracao_mensal}
              onChange={handleChange}
            />
            <Field
              label="Consumo médio mensal (kWh)"
              name="vc_consumo_mensal"
              value={formData.vc_consumo_mensal}
              onChange={handleChange}
            />
          </Section>

          {/* Investimento */}
          <Section title="Investimento e condições comerciais">
            <Field
              label="Valor total da proposta (R$)"
              name="kit_fechado_custo_total"
              value={formData.kit_fechado_custo_total}
              onChange={handleChange}
            />
            <Field
              label="Opção 1 - à vista (R$)"
              name="vc_valor_a_vista"
              value={formData.vc_valor_a_vista}
              onChange={handleChange}
            />
            <Field
              label="Metade na assinatura / metade na ativação (R$)"
              name="vc_metade_a_vista"
              value={formData.vc_metade_a_vista}
              onChange={handleChange}
            />
            <Field
              label="Entrada 40% (R$)"
              name="vc_40_total"
              value={formData.vc_40_total}
              onChange={handleChange}
            />
            <Field
              label="6x sem juros (R$)"
              name="vc_6_vezes"
              value={formData.vc_6_vezes}
              onChange={handleChange}
            />
            <Field
              label="Entrada 20% (R$)"
              name="vc_entrada_20"
              value={formData.vc_entrada_20}
              onChange={handleChange}
            />
            <Field
              label="12x fixas (R$)"
              name="vc_12_fixas"
              value={formData.vc_12_fixas}
              onChange={handleChange}
            />
          </Section>

          {/* Retorno */}
          <Section title="Retorno e economia">
            <Field
              label="Economia total estimada (R$)"
              name="vc_economia_total"
              value={formData.vc_economia_total}
              onChange={handleChange}
            />
            <Field
              label="Economia média mensal (ano 5) (R$)"
              name="vc_media_ano_5"
              value={formData.vc_media_ano_5}
              onChange={handleChange}
            />
            <Field
              label="Economia média mensal (ano 1) (R$)"
              name="vc_ano_1"
              value={formData.vc_ano_1}
              onChange={handleChange}
            />
            <Field
              label="Payback (anos / texto)"
              name="vc_payback"
              value={formData.vc_payback}
              onChange={handleChange}
              placeholder="Ex: 4,2"
            />
          </Section>

          {/* Garantias */}
          <Section title="Garantias">
            <Field
              label="Garantia do inversor (texto)"
              name="vc_garantia"
              value={formData.vc_garantia}
              onChange={handleChange}
              placeholder="Ex: 10 anos"
            />
          </Section>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.9rem 1rem",
              borderRadius: 999,
              border: "none",
              fontWeight: 600,
              fontSize: "0.95rem",
              cursor: loading ? "wait" : "pointer",
              background:
                "linear-gradient(135deg, rgb(56,189,248), rgb(59,130,246))",
              color: "#020617",
              opacity: loading ? 0.7 : 1,
              boxShadow: loading
                ? "none"
                : "0 18px 40px rgba(37,99,235,0.5)",
            }}
          >
            {loading ? "Gerando DOCX..." : "Gerar DOCX preenchido"}
          </button>
        </form>
      </div>
    </main>
  );
}

/* ------- Componentes de apoio ------- */

type FieldProps = {
  label: string;
  name: keyof FormData;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
};

function Field({ label, name, value, onChange, placeholder }: FieldProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label
        htmlFor={name}
        style={{
          fontSize: "0.78rem",
          color: "#9ca3af",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        }}
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          padding: "0.6rem 0.75rem",
          borderRadius: 10,
          border: "1px solid rgba(55,65,81,0.9)",
          background: "#020617",
          color: "#e5e7eb",
          fontSize: "0.9rem",
          outline: "none",
        }}
      />
    </div>
  );
}

type SectionProps = {
  title: string;
  children: React.ReactNode;
};

function Section({ title, children }: SectionProps) {
  return (
    <section style={{ marginBottom: "1.5rem" }}>
      <h2
        style={{
          fontSize: "1rem",
          fontWeight: 600,
          marginBottom: 8,
          color: "#e5e7eb",
        }}
      >
        {title}
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "0.9rem",
          background: "rgba(15,23,42,0.9)",
          borderRadius: 16,
          padding: "1rem",
          border: "1px solid rgba(31,41,55,0.9)",
        }}
      >
        {children}
      </div>
    </section>
  );
}
