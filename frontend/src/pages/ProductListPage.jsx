import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getProducts } from '../utils/api';
import ProductCard from '../components/common/ProductCard';
import { FiFilter, FiX, FiChevronDown } from 'react-icons/fi';
import './ProductListPage.css';

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home & Kitchen', 'Sports', 'Toys', 'Beauty', 'Automotive', 'Health', 'Grocery'];
const SORT_OPTIONS = [
  { value: '', label: 'Featured' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Avg. Customer Review' },
  { value: 'newest', label: 'Newest Arrivals' },
];

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || '';
  const page = Number(searchParams.get('page')) || 1;
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const rating = searchParams.get('rating') || '';

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 16, sort };
      if (keyword) params.keyword = keyword;
      if (category) params.category = category;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;
      if (rating) params.rating = rating;

      const { data } = await getProducts(params);
      setProducts(data.products);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [keyword, category, sort, page, minPrice, maxPrice, rating]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const updateParam = (key, value) => {
    const params = Object.fromEntries(searchParams);
    if (value) params[key] = value;
    else delete params[key];
    if (key !== 'page') delete params.page;
    setSearchParams(params);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const hasFilters = category || minPrice || maxPrice || rating || keyword;

  return (
    <div className="product-list-page">
      {/* Header */}
      <div className="plp-header">
        <div className="plp-header-inner">
          <div className="plp-breadcrumb">
            <Link to="/">Home</Link> &rsaquo; <span>Products</span>
            {category && <> &rsaquo; <span>{category}</span></>}
            {keyword && <> &rsaquo; <span>"{keyword}"</span></>}
          </div>
          <h1 className="plp-title">
            {keyword ? `Results for "${keyword}"` : category || 'All Products'}
          </h1>
          <p className="plp-count">{total} results found</p>
        </div>
      </div>

      <div className="plp-body">
        {/* Sidebar Filters */}
        <aside className={`plp-filters ${showFilters ? 'open' : ''}`}>
          <div className="filters-header">
            <h3>Filters</h3>
            {hasFilters && <button className="clear-filters" onClick={clearFilters}>Clear all</button>}
            <button className="close-filters-btn" onClick={() => setShowFilters(false)}><FiX /></button>
          </div>

          {/* Category */}
          <div className="filter-section">
            <h4>Category</h4>
            <ul className="filter-list">
              <li>
                <button
                  className={`filter-item ${!category ? 'active' : ''}`}
                  onClick={() => updateParam('category', '')}
                >All Categories</button>
              </li>
              {CATEGORIES.map(c => (
                <li key={c}>
                  <button
                    className={`filter-item ${category === c ? 'active' : ''}`}
                    onClick={() => updateParam('category', c)}
                  >{c}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Price Range */}
          <div className="filter-section">
            <h4>Price Range (₹)</h4>
            <div className="price-range-inputs">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={e => updateParam('minPrice', e.target.value)}
              />
              <span>–</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={e => updateParam('maxPrice', e.target.value)}
              />
            </div>
            <div className="price-quick-btns">
              {[['Under ₹500', '0', '500'], ['₹500-₹2000', '500', '2000'], ['₹2000+', '2000', '']].map(([label, min, max]) => (
                <button key={label} onClick={() => { updateParam('minPrice', min); updateParam('maxPrice', max); }}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Rating */}
          <div className="filter-section">
            <h4>Avg. Customer Rating</h4>
            {[4, 3, 2, 1].map(r => (
              <button
                key={r}
                className={`rating-filter-btn ${rating === String(r) ? 'active' : ''}`}
                onClick={() => updateParam('rating', rating === String(r) ? '' : String(r))}
              >
                {'⭐'.repeat(r)} & Up
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="plp-main">
          {/* Toolbar */}
          <div className="plp-toolbar">
            <button className="filter-toggle-btn" onClick={() => setShowFilters(true)}>
              <FiFilter /> Filters
            </button>
            <div className="sort-select-wrapper">
              <span>Sort by:</span>
              <select value={sort} onChange={e => updateParam('sort', e.target.value)}>
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>

          {/* Active Filters */}
          {hasFilters && (
            <div className="active-filters">
              {keyword && <span className="filter-tag">"{keyword}" <button onClick={() => updateParam('keyword', '')}>×</button></span>}
              {category && <span className="filter-tag">{category} <button onClick={() => updateParam('category', '')}>×</button></span>}
              {minPrice && <span className="filter-tag">Min: ₹{minPrice} <button onClick={() => updateParam('minPrice', '')}>×</button></span>}
              {maxPrice && <span className="filter-tag">Max: ₹{maxPrice} <button onClick={() => updateParam('maxPrice', '')}>×</button></span>}
              {rating && <span className="filter-tag">{rating}★ & up <button onClick={() => updateParam('rating', '')}>×</button></span>}
            </div>
          )}

          {/* Products */}
          {loading ? (
            <div className="product-grid">
              {[...Array(8)].map((_, i) => <div key={i} className="product-skeleton" />)}
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <div style={{fontSize: 60}}>🔍</div>
              <h3>No products found</h3>
              <p>Try different search terms or filters</p>
              <button className="btn btn-primary" onClick={clearFilters} style={{marginTop: 16}}>Clear Filters</button>
            </div>
          ) : (
            <div className="product-grid">
              {products.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}

          {/* Pagination */}
          {pages > 1 && (
            <div className="pagination">
              <button
                disabled={page === 1}
                onClick={() => updateParam('page', String(page - 1))}
                className="page-btn"
              >‹ Prev</button>

              {[...Array(pages)].map((_, i) => (
                <button
                  key={i + 1}
                  className={`page-btn ${page === i + 1 ? 'active' : ''}`}
                  onClick={() => updateParam('page', String(i + 1))}
                >{i + 1}</button>
              ))}

              <button
                disabled={page === pages}
                onClick={() => updateParam('page', String(page + 1))}
                className="page-btn"
              >Next ›</button>
            </div>
          )}
        </main>
      </div>

      {/* Overlay for mobile filters */}
      {showFilters && <div className="filters-overlay" onClick={() => setShowFilters(false)} />}
    </div>
  );
}
