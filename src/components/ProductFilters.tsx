import { categories, suppliers } from '../data/products'
import './ProductFilters.css'

interface ProductFiltersProps {
  priceRange: [number, number]
  selectedCategory: string
  selectedSupplier: string
  searchQuery: string
  sortBy: string
  onCategoryChange: (category: string) => void
  onSupplierChange: (supplier: string) => void
  onSearchChange: (search: string) => void
  onSortChange: (sort: string) => void
  onPriceRangeChange: (range: [number, number]) => void
  clearFilters: () => void
}

const ProductFilters = ({
  priceRange,
  selectedCategory,
  selectedSupplier,
  searchQuery,
  sortBy,
  onCategoryChange,
  onSupplierChange,
  onSearchChange,
  onSortChange,
  onPriceRangeChange,
  clearFilters
}: ProductFiltersProps) => {

  return (
    <div className="product-filters">
      <div className="filters-card">
      <button
        className="btn-clear-filters"
        onClick={clearFilters}
      >
        Limpiar filtros
      </button>
        {/* Search Bar */}
        <div className="search-section">
          <div className="search-box">
            <span className="material-icons">search</span>
            <input
              type="text"
              placeholder="Buscar productos, SKU..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="search-input p1"
            />
            {searchQuery && (
              <button 
                className="clear-search"
                onClick={() => onSearchChange('')}
              >
                <span className="material-icons">close</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="filter-section">
          <h3 className="filter-title p1-medium">Categorías</h3>
          <div className="category-filters">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => onCategoryChange(category.id)}
              >
                <span className="material-icons">{category.icon}</span>
                <span className="category-name l1">{category.name}</span>
                <span className="category-count l1">({category.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sort Options */}
        <div className="filter-section">
          <h3 className="filter-title p1-medium">Ordenar por</h3>
          <select 
            value={sortBy} 
            onChange={(e) => onSortChange(e.target.value)}
            className="sort-select p1"
          >
            <option value="name">Nombre A-Z</option>
            <option value="price">Precio</option>
            <option value="stock">Stock disponible</option>
          </select>
        </div>

        {/* Quick Stats - Bug: hardcoded values instead of dynamic */}
         <div className="filter-section">
          <h3 className="filter-title p1-medium">Proveedores</h3>
          <div className="supplier-list">
            {suppliers.map(supplier => (
              <button
                key={supplier.id}
                className={`supplier-item ${selectedSupplier === supplier.id ? 'active' : ''}`}
                onClick={() => onSupplierChange(supplier.id)}
              >
                <span className="supplier-name l1">{supplier.name}</span>
                <span className="supplier-count l1">({supplier.products})</span>
              </button>
            ))}
          </div>
        </div>

        <div className="filter-section">
          <h3 className="filter-title p1-medium">Rango de Precio</h3>
          <div className="price-filter">
            <input
              type="number"
              className="price-input"
              placeholder="Precio mínimo"
              value={priceRange[0]}
              onChange={(e) =>
                onPriceRangeChange([parseInt(e.target.value) || 0, priceRange[1]])
              }
            />
            <input
              type="number"
              className="price-input"
              placeholder="Precio máximo"
              value={priceRange[1]}
              onChange={(e) =>
                onPriceRangeChange([priceRange[0], parseInt(e.target.value) || 100000])
              }
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductFilters