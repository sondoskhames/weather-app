export default function SearchBar({ value, onChange, onSubmit, disabled }) {
  function handleSubmit(e) {
    e.preventDefault(); 
    onSubmit();
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search for a city"
        className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900"
      />
      <button
        type="submit"
        disabled={disabled || value.trim() === ""}
        className="rounded-lg bg-sky-600 px-5 py-2 text-white hover:bg-sky-700 disabled:opacity-50"
      >
        Search
      </button>
    </form>
  );
}