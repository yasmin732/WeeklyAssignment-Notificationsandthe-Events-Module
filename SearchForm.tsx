export default function SearchForm({
  value, onChange,
}: { value: string; onChange: (value: string) => void }) {
  return (
    <form className="search-form" onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="community-search">Search communities</label>
      <input
        id="community-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by community name..."
      />
    </form>
  );
}
