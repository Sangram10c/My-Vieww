export function Reveal({ children }: { children: string }) {
  return (
    <>
      {children.split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="reveal">
            <span>{word}</span>
          </span>
        </span>
      ))}
    </>
  );
}

export function SectionHeader({
  number,
  label,
  title,
}: {
  number: string;
  label: string;
  title: string;
}) {
  return (
    <header className="section-head" data-reveal>
      <div>
        <p className="kicker">{label}</p>
        <h2>
          <Reveal>{title}</Reveal>
        </h2>
      </div>
      <small aria-hidden>/{number}</small>
    </header>
  );
}
