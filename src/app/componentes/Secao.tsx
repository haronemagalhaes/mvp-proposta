export function Secao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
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
        {titulo}
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "0.9rem",
          background: "rgba(15,23,42,0.9)",
          padding: "1rem",
          borderRadius: 16,
        }}
      >
        {children}
      </div>
    </section>
  );
}
