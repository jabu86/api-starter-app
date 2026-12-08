function BrandList({ brands = [], searchByBrand, selectedBrand = "" }) {
  return (
    <div className="row">
      <ul className="list-group mb-3">
        <li
          className={`list-group-item list-group-item-action ${
            !selectedBrand ? "active" : ""
          }`}
        >
          <button
            type="button"
            className={`btn btn-link text-decoration-none p-0 w-100 text-start ${
              !selectedBrand ? "text-white fw-semibold" : "text-dark"
            }`}
            aria-pressed={!selectedBrand}
            onClick={() => searchByBrand("")}
          >
            <h6 className="fw-bold mb-0">All Brands</h6>
          </button>
        </li>
        {brands.map((brand) => {
          const isSelected = selectedBrand === brand.name;

          return (
            <li
              className={`list-group-item ${isSelected ? "active" : ""}`}
              key={brand.id}
            >
              <button
                type="button"
                className={`btn btn-link text-decoration-none p-0 w-100 text-start ${
                  isSelected ? "text-white fw-semibold" : "text-dark"
                }`}
                aria-pressed={isSelected}
                onClick={() => searchByBrand(brand.name)}
              >
                {brand.name}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default BrandList;
