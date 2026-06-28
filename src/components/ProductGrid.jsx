import ProductCard from './ProductCard';

function ProductGrid({ products }) {
  return (
    <div className="product-grid">
      {products.length > 0 ? (
        products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      ) : (
        <p style={{ textAlign: 'center', width: '100%' }}>
          No products found 😢
        </p>
      )}
    </div>
  );
}

export default ProductGrid;
