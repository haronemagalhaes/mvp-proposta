"use client";

import { useState } from "react";
import PizZip from "pizzip";
import Docxtemplater from "docxtemplater";
import { DadosFormulario } from "../tipos/FormData";

export function useProposta() {
  const [formData, setFormData] = useState<DadosFormulario>({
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
  });

  const [template, setTemplate] = useState<ArrayBuffer | null>(null);
  const [nomeArquivo, setNomeArquivo] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  function alterarCampo(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function enviarTemplate(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".docx")) {
      setErro("Envie um arquivo .docx válido.");
      return;
    }

    const buf = await file.arrayBuffer();
    setTemplate(buf);
    setNomeArquivo(file.name);
    setErro(null);
  }

  async function gerarDocumento() {
    if (!template) {
      setErro("Envie primeiro o arquivo modelo (.docx).");
      return;
    }

    setCarregando(true);
    setErro(null);

    try {
      const content = new Uint8Array(template);
      const zip = new PizZip(content);

      const doc = new Docxtemplater(zip, {
        paragraphLoop: true,
        linebreaks: true,
        delimiters: { start: "[", end: "]" },
      });

      doc.setData(formData);

      doc.render();

      const out = doc.getZip().generate({
        type: "blob",
        mimeType:
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      });

      const url = URL.createObjectURL(out);
      const a = document.createElement("a");
      a.href = url;
      a.download = nomeArquivo?.replace(".docx", "-preenchido.docx") ?? "proposta.docx";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err: any)  {
      console.error(err);
      setErro("Erro ao gerar documento. Verifique os placeholders.");
    } finally {
      setCarregando(false);
    }
  }

  return {
    formData,
    alterarCampo,
    enviarTemplate,
    gerarDocumento,
    erro,
    carregando,
    nomeArquivo,
  };
}
