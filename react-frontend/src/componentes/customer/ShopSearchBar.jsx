import GlobalSearchBar from "./GlobalSearchBar";

function ShopSearch({ search, setSearch, handleSearch }) {
  return (
    <GlobalSearchBar
      value={search}
      onChange={setSearch}
      onSubmit={handleSearch}
      placeholder="Search products, brands..."
      variant="shop"
      ariaLabel="Search shop"
    />
  );
}

export default ShopSearch;