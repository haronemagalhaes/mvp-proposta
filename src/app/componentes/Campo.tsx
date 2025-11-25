type CampoProps = {
  rotulo: string;
  nome: string;
  valor: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
};

export function Campo({ rotulo, nome, valor, onChange, placeholder }: CampoProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <label
        htmlFor={nome}
        style={{
          fontSize: "0.78rem",
          color: "#9ca3af",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        }}
      >
        {rotulo}
      </label>

      <input
        id={nome}
        name={nome}
        value={valor}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          padding: "0.6rem 0.75rem",
          borderRadius: 10,
          border: "1px solid rgba(55,65,81,0.9)",
          background: "#020617",
          color: "#e5e7eb",
        }}
      />
    </div>
  );
}
