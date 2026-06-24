function Pokebola({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="4" />
      <path d="M2 50 H35 a15 15 0 0 0 30 0 H98" fill="none" stroke="currentColor" strokeWidth="4" />
      <circle cx="50" cy="50" r="13" fill="none" stroke="currentColor" strokeWidth="4" />
    </svg>
  );
}

export default Pokebola;
