function GlobalSearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = "Search...",
  variant = "nav",
  ariaLabel = "Search",
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`global-search-bar global-search-bar--${variant}`}
      role="search"
    >
      <input
        type="search"
        className="form-control"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={ariaLabel}
      />

      <button type="submit" className="global-search-bar__submit">
        <span className="global-search-bar__submit-label">Search</span>
      </button>
    </form>
  );
}

export default GlobalSearchBar;