export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 font-bold tracking-tight whitespace-nowrap">
      <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 2l11 6.4v12.8L16 30 5 21.2V8.4L16 2z" className="fill-ember" />
        <path d="M16 9l5 3v6l-5 3-5-3v-6l5-3z" className="fill-white" />
      </svg>
      <span>
        Emberhive <span className="font-medium opacity-70 max-[400px]:hidden">Studio</span>
      </span>
    </span>
  );
}
