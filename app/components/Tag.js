export default function Tag({ children, accent = false }) {
  return (
    <span className={`tag ${accent ? "tag--accent" : ""}`.trim()}>{children}</span>
  );
}
