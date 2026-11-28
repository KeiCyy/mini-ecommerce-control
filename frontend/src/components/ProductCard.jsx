function ProductCard({name,price, category, image}) {
    return (
        <arcticle className="product-card">
            <img src={image} alt={name}/>

            <div className = "product-card__content">
                <span>{category}</span>

                <h2>{name}</h2>

                <p>${price}</p>

                <button>Agregar al carrito</button>
            </div>
        </arcticle>
    )
}

export default ProductCard