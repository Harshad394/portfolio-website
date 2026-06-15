export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080a0e]">
      <div
        className="size-8 animate-spin rounded-full border-2 border-white/10 border-t-zinc-300"
        aria-label="Loading portfolio"
      />
    </div>
  );
}
