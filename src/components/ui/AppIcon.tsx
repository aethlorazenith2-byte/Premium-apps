export default function AppIcon({ initials, gradient, size = 56 }: { initials: string; gradient: [string, string]; size?: number }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-2xl font-bold text-white shadow-lg"
      style={{ width: size, height: size, fontSize: size * 0.3, background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
      aria-hidden
    >
      {initials}
    </div>
  );
}
