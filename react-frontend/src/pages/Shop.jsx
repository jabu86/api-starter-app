import { useState, useEffect, Fragment } from "react";
import ProductCard from "../componentes/customer/ProductCard";
import Filter from "../componentes/customer/Filter";
import GlobalSearchBar from "../componentes/customer/GlobalSearchBar";
import ShopSearch from "../componentes/customer/ShopSearchBar.jsx";
import Cart from "../componentes/customer/Cart";
import { Link, useSearchParams } from "react-router-dom";
import CategoryList from "../componentes/customer/CategoryList.jsx";
import BrandList from "../componentes/customer/BrandList.jsx";
import { API_URL } from "../services/api";
import { useCart } from "../context/CartContext";
import { RotateCcw } from "lucide-react";

const EMPTY_FILTERS = {
  search: "",
  size: "",
  sort: "",
  category: "",
  subCategoryId: "",
  brand: "",
};

function Shop() {
  const { addToCart, cartItems, setCartItems } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const initialFilters = {
    ...EMPTY_FILTERS,
    search: searchParams.get("search") || "",
    size: searchParams.get("size") || "",
    sort: searchParams.get("sort") || "",
    category: searchParams.get("category") || "",
    subCategoryId: searchParams.get("subCategoryId") || "",
    brand: searchParams.get("brand") || "",
  };
  const [filters, setFilters] = useState(initialFilters);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    perPage: 10,
    totalItems: 0,
    totalPages: 0,
  });

  const getProducts = async (page = 1, selectedFilters = filters) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "12",
        search: selectedFilters.search || "",
        size: selectedFilters.size || "",
        sort: selectedFilters.sort || "",
        category: selectedFilters.category || "",
        subCategoryId: selectedFilters.subCategoryId || "",
        brand: selectedFilters.brand || "",
      });

      const res = await fetch(`${API_URL}/api/shop?${params.toString()}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      // console.log("Response",res)
      const data = await res.json();
      if (data.success) {
        setProducts(Array.isArray(data.products) ? data.products : []);
        setPagination(data.pagination);
      }
    } catch (err) {
      console.log(err);
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  };

  const updateFilters = (changes) => {
    const nextFilters = {
      ...filters,
      ...changes,
    };
    setFilters(nextFilters);

    const params = Object.fromEntries(
      Object.entries(nextFilters).filter(([key, value]) => value),
    );

    setSearchParams(params, { replace: true });

    getProducts(1, nextFilters);
  };

  const resetFilters = () => {
    setFilters(EMPTY_FILTERS);
    setSearchParams({}, { replace: true });
    getProducts(1, EMPTY_FILTERS);
  };

  const hasActiveFilters = Object.values(filters).some(Boolean);
  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  const getCategory = async () => {
    try {
      const res = await fetch(`${API_URL}/api/categories`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      if (data.success) {
        setCategories(data.categories);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const getBrands = async () => {
    try {
      const res = await fetch(`${API_URL}/api/brands`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await res.json();
      if (data.success) {
        setBrands(data.brands);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handlePageChange = (page) => {
    getProducts(page, filters);
  };

  const handleSearch = () => {
    const params = Object.fromEntries(
      Object.entries(filters).filter(([key, value]) => value),
    );
    setSearchParams(params, { replace: true });
    getProducts(1, filters);
  };

  const filterProducts = (e) => {
    updateFilters({ size: e.target.value });
  };

  const sortProducts = (e) => {
    updateFilters({ sort: e.target.value });
  };

  useEffect(() => {
    document.title = `Bhala| Shop`;
    getProducts(1, initialFilters);
    getCategory();
    getBrands();
  }, []);

  const handleRemoveCartItem = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const searchByCategory = (categoryName) => {
    updateFilters({ category: categoryName, subCategoryId: "" });
  };

  const searchBySubCategory = (categoryName, subCategoryId) => {
    updateFilters({ category: categoryName, subCategoryId: subCategoryId });
  };

  const searchByBrand = (brandName) => {
    updateFilters({ brand: brandName });
  };

  const selectedSubCategory = categories
    .find((category) => category.name === filters.category)
    ?.subCategory?.find(
      (subCategory) => String(subCategory.id) === String(filters.subCategoryId),
    );
  const sortLabels = {
    highest: "Price: high to low",
    lowest: "Price: low to high",
  };
  const activeBreadcrumbItems = [
    filters.category && {
      key: "category",
      label: `Category: ${filters.category}`,
    },
    filters.subCategoryId && {
      key: "sub-category",
      label: `Subcategory: ${selectedSubCategory?.name || filters.subCategoryId}`,
    },
    filters.brand && { key: "brand", label: `Brand: ${filters.brand}` },
    filters.search && { key: "search", label: `Search: ${filters.search}` },
    filters.size && {
      key: "size",
      label: `Size: ${filters.size.toUpperCase()}`,
    },
    filters.sort && {
      key: "sort",
      label: sortLabels[filters.sort] || filters.sort,
    },
  ].filter(Boolean);

  return (
    <Fragment>
      <div className="row">
        <div className="col-md-2">
          {/* shop side */}
          <CategoryList
            categories={categories}
            searchByCategory={searchByCategory}
            searchBySubCategory={searchBySubCategory}
            selectedCategory={filters.category}
            selectedSubCategoryId={filters.subCategoryId}
          />
          <Filter
            size={filters.size}
            sort={filters.sort}
            filterProducts={filterProducts}
            sortProducts={sortProducts}
          />
          <BrandList
            brands={brands}
            searchByBrand={searchByBrand}
            selectedBrand={filters.brand}
          />
        </div>

        {/* shop products */}
        <ProductCard
          products={products}
          addToCart={addToCart}
          pagination={pagination}
          handlePageChange={handlePageChange}
          isLoading={isLoading}
          cols={3}
          cardCols={7}
          headerAction={
            <>
              <nav
                className="customer-breadcrumb shop-breadcrumb-bar"
                aria-label="breadcrumb"
              >
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="/shop">Shop</Link>
                  </li>
                  {activeBreadcrumbItems.map((item, index) => (
                    <li
                      className={`breadcrumb-item ${
                        index === activeBreadcrumbItems.length - 1
                          ? "active"
                          : ""
                      }`}
                      aria-current={
                        index === activeBreadcrumbItems.length - 1
                          ? "page"
                          : undefined
                      }
                      key={item.key}
                    >
                      {item.label}
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="shop-product-count">
                Products{" "}
                <span className="badge rounded-pill text-bg-dark ms-2">
                  {products.length}
                </span>
              </div>
              <ShopSearch
                search={filters.search}
                setSearch={(value) =>
                  setFilters((prev) => ({ ...prev, search: value }))
                }
                handleSearch={handleSearch}
              />

              <button
                type="button"
                className="shop-clear-filters"
                onClick={resetFilters}
                disabled={!hasActiveFilters}
                aria-label="Clear all active shop filters"
              >
                <span className="shop-clear-filters-icon" aria-hidden="true">
                  <RotateCcw size={15} strokeWidth={2.25} />
                </span>
                <span>Clear filters</span>
                {hasActiveFilters && (
                  <span className="shop-clear-filters-count">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </>
          }
        />

        {/* shop cart */}
        <Cart
          cartItems={cartItems}
          handleRemoveCartItem={handleRemoveCartItem}
        />
      </div>
    </Fragment>
  );
}

export default Shop;
