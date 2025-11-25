export function BotaoGerar({ carregando }: { carregando: boolean }) {
  return (
    <button
      type="submit"
      style={{
        width: "100%",
        padding: "0.9rem",
        borderRadius: 999,
        background: "linear-gradient(135deg, #38bdf8, #3b82f6)",
        color: "#020617",
        fontWeight: 600,
        fontSize: "0.95rem",
        cursor: carregando ? "wait" : "pointer",
        opacity: carregando ? 0.7 : 1,
      }}
    >
      {carregando ? "Gerando documento..." : "Gerar Proposta"}
    </button>
  );
}
