export default function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span className="text-amber-400" aria-label={`Rating ${rating} dari 5`}>
      {"★".repeat(full)}
      <span className="text-white/20">{"★".repeat(5 - full)}</span>
    </span>
  );
}
