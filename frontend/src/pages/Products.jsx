import ProductCard from '../components/ProductCard'
import products from '../data/products'

function Products({ addToCart }) {
    return (
        <section>
            <h1>Productos</h1>

            <div className="products-grid">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        id={product.id}
                        name={product.name}
                        price={product.price}
                        category={product.category}
                        image={product.image}
                        addToCart={addToCart}
                    />

                ))}
            </div>
        </section>
    )
}

export default Products