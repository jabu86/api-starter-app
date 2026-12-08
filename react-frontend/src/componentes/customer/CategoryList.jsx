import { useState } from "react";

function CategoryList({
  categories = [],
  searchByCategory,
  searchBySubCategory,
  selectedCategory = "",
  selectedSubCategoryId = "",
}) {
  const [expandedCategoryId, setExpandedCategoryId] = useState(undefined);
  const activeCategory = categories.find(
    (category) => category.name === selectedCategory,
  );
  const expandedId =
    expandedCategoryId === undefined
      ? activeCategory?.id
      : expandedCategoryId;

  return (
    <div className="row">
      <ul className="list-group mb-3">
        <li
          className={`list-group-item list-group-item-action ${
            !selectedCategory ? "active" : ""
          }`}
        >
          <button
            type="button"
            className={`btn btn-link text-decoration-none p-0 w-100 text-start ${
              !selectedCategory ? "text-white fw-semibold" : "text-dark"
            }`}
            aria-pressed={!selectedCategory}
            onClick={() => {
              setExpandedCategoryId(null);
              searchByCategory("");
            }}
          >
            <h6 className="fw-bold mb-0">All Categories</h6>
          </button>
        </li>
        {categories.map((category) => {
          const isSelected = selectedCategory === category.name;
          const isExpanded = expandedId === category.id;
          const hasSubCategories = category.subCategory?.length > 0;

          return (
            <li
              className={`list-group-item ${isSelected ? "active" : ""}`}
              key={category.id}
            >
              <div className="d-flex align-items-center gap-2">
                <button
                  type="button"
                  className={`btn btn-link text-decoration-none p-0 text-start flex-grow-1 ${
                    isSelected ? "text-white fw-semibold" : "text-dark"
                  }`}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setExpandedCategoryId(category.id);
                    searchByCategory(category.name);
                  }}
                >
                  {category.name}
                </button>
                {hasSubCategories && (
                  <button
                    type="button"
                    className={`btn btn-sm ${
                      isSelected
                        ? "btn-outline-light"
                        : "btn-outline-secondary"
                    }`}
                    aria-label={`${isExpanded ? "Collapse" : "Expand"} ${category.name} subcategories`}
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedCategoryId(isExpanded ? null : category.id)
                    }
                  >
                    {isExpanded ? "−" : "+"}
                  </button>
                )}
              </div>
              {isExpanded && hasSubCategories && (
                <ul className="list-group mt-2">
                  {category.subCategory.map((subCategory) => {
                    const isSubCategorySelected =
                      String(selectedSubCategoryId) ===
                      String(subCategory.id);

                    return (
                      <li
                        key={subCategory.id}
                        className={`list-group-item ${
                          isSubCategorySelected ? "active" : ""
                        }`}
                      >
                        <button
                          type="button"
                          className={`btn btn-link text-decoration-none p-0 w-100 text-start ${
                            isSubCategorySelected
                              ? "text-white fw-semibold"
                              : "text-dark"
                          }`}
                          aria-pressed={isSubCategorySelected}
                          onClick={() =>
                            searchBySubCategory(
                              category.name,
                              subCategory.id,
                            )
                          }
                        >
                          {subCategory.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default CategoryList;
