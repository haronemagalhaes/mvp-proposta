export function UploadTemplate({ arquivo, onUpload }: {
  arquivo: string | null;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <section style={{ marginBottom: "1.5rem" }}>
      <h2 style={{ fontSize: "1rem", fontWeight: 600, marginBottom: 8 }}>
        1. Enviar Modelo DOCX
      </h2>

      <label style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
        <span
          style={{
            padding: "0.5rem 1rem",
            borderRadius: 999,
            border: "1px dashed #94a3b8",
            background: "rgba(15,23,42,0.9)",
          }}
        >
          Escolher arquivo
        </span>

        <input type="file" accept=".docx" onChange={onUpload} style={{ display: "none" }} />

        <span style={{ fontSize: "0.85rem" }}>
          {arquivo ? `Carregado: ${arquivo}` : "Nenhum arquivo selecionado"}
        </span>
      </label>
    </section>
  );
}
