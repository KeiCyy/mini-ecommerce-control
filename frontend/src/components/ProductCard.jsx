import { Link } from "react-router-dom"

function ProductCard({ id, name, price, category, image }) {
    return (
        <arcticle className="product-card">
            <img src={image} alt={name} />

            <div className="product-card__content">
                <span>{category}</span>

                <h2>{name}</h2>

                <p>${price}</p>

                <Link to={`/products/${id}`}>Ver Producto</Link>
            </div>
        </arcticle>
    )
}

export default ProductCard