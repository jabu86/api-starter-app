function Filter({
  filterProducts,
  sortProducts,
  sort,
  size,
  onReset,
  hasActiveFilters,
}) {
  return (
    <div className="row">
      <ul className="list-group mb-3">
        <li className="list-group-item list-group-item-action list-group-item-light">
          <h6 className="fw-bold mb-0">Refine results</h6>
        </li>
        <li className="list-group-item">
          <label className="form-label fw-semibold" htmlFor="shop-size-filter">
            Size
          </label>
          <select
            id="shop-size-filter"
            className="form-select"
            value={size}
            onChange={filterProducts}
            name="size"
          >
            <option value="">All sizes</option>
            <option value="xxl">XXL</option>
            <option value="xl">XL</option>
            <option value="l">L</option>
            <option value="xxs">XXS</option>
            <option value="xs">XS</option>
            <option value="s">S</option>
          </select>
        </li>
        <li className="list-group-item">
          <label className="form-label fw-semibold" htmlFor="shop-sort-filter">
            Sort by
          </label>
          <select
            id="shop-sort-filter"
            className="form-select"
            value={sort}
            onChange={sortProducts}
            name="sort"
          >
            <option value="">Default order</option>
            <option value="highest">Price: high to low</option>
            <option value="lowest">Price: low to high</option>
          </select>
        </li>
        <li className="list-group-item">
          <button
            type="button"
            className="btn btn-link text-dark text-decoration-none p-0 w-100 text-start"
            onClick={onReset}
            disabled={!hasActiveFilters}
          >
            Reset filters
          </button>
        </li>
      </ul>
    </div>
  );
}

export default Filter;
