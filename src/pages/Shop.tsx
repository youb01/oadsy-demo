import { useState } from 'react';
import ProductCard from '../components/shop/ProductCard';
import { products } from '../data/products';
import { Product } from '../types';

type FilterType = 'all' | 'starter-kit' | 'navulling';
type SortType = 'default' | 'price-asc' | 'price-desc' | 'name';

export default function Shop() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [sort, setSort] = useState<SortType>('default');

  const filtered = products.filter((p) => {
    if (filter === 'all') return true;
    return p.type === filter;
  });

  const sorted = [...filtered].sort((a: Product, b: Product) => {
    switch (sort) {
      case 'price-asc':  return a.price - b.price;
      case 'price-desc': return b.price - a.price;
      case 'name':       return a.name.localeCompare(b.name);
      default:           return 0;
    }
  });

  const tabs: { key: FilterType; label: string }[] = [
    { key: 'all',          label: 'Alles' },
    { key: 'starter-kit',  label: 'Starter Kits' },
    { key: 'navulling',    label: 'Navullingen' },
  ];

  return (
    <main style={{ minHeight: '80vh' }}>
      {/* Page header */}
      <div style={{ background: 'var(--off-white)', padding: '4rem 0 3rem', borderBottom: '1px solid var(--gray-100)' }}>
        <div className="container">
          <span className="section-label">Oadsy</span>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              fontWeight: 500,
              letterSpacing: '-0.02em',
              marginBottom: 0,
            }}
          >
            De collectie
          </h1>
        </div>
      </div>

      <div className="container" style={{ paddingTop: '3rem', paddingBottom: '5rem' }}>
        {/* Filter + sort bar */}
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-5 gap-3">
          {/* Tabs — horizontally scrollable on mobile */}
          <div className="d-flex gap-1 shop-filter-tabs">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                style={{
                  background: filter === tab.key ? 'var(--black)' : 'transparent',
                  color: filter === tab.key ? 'var(--white)' : 'var(--gray-500)',
                  border: '1px solid',
                  borderColor: filter === tab.key ? 'var(--black)' : 'var(--gray-100)',
                  borderRadius: '2px',
                  padding: '10px 20px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  minHeight: '44px',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortType)}
            style={{
              border: '1px solid var(--gray-100)',
              borderRadius: '2px',
              padding: '10px 14px',
              fontSize: '0.8rem',
              color: 'var(--gray-700)',
              background: 'var(--white)',
              cursor: 'pointer',
              outline: 'none',
              fontFamily: 'Inter, sans-serif',
              minHeight: '44px',
            }}
          >
            <option value="default">Standaard</option>
            <option value="price-asc">Prijs: laag → hoog</option>
            <option value="price-desc">Prijs: hoog → laag</option>
            <option value="name">Naam A–Z</option>
          </select>
        </div>

        {/* Grid */}
        <div className="row g-3 g-md-4">
          {sorted.map((product) => (
            <div key={product.id} className="col-6 col-md-3">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {sorted.length === 0 && (
          <div className="text-center py-5">
            <p style={{ color: 'var(--gray-500)' }}>Geen producten gevonden.</p>
          </div>
        )}
      </div>
    </main>
  );
}
