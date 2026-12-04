import { Link } from "react-router-dom"

function ProductCard({ id, name, price, category, image, addToCart }) {
    return (
        <arcticle className="product-card">
            <img src={image} alt={name} />

            <div className="product-card__content">
                <span>{category}</span>

                <h2>{name}</h2>

                <p>${price}</p>

                <Link to={`/products/${id}`}>Ver Producto</Link>

                <button
                    onClick={() => addToCart({
                        id,
                        name,
                        price,
                        category,
                        image,
                    })}
                >Add to Cart</button>
            </div>
        </arcticle>
    )
}

export default ProductCard