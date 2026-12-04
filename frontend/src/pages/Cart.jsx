function Cart({ cart }) {
    return (
        <section>
            <h1>Carrito</h1>

            {cart.length === 0 ? (
                <p>Tu carrito esta vacio</p>
            ) : (
                <div>
                    {cart.map((product, index) => (
                        <div key={`${product.id}-${index}`}>
                            <h2>{product.name}</h2>
                            <p>${product.price}</p>
                        </div>
                    ))}
                </div>
            )}

        </section>
    )
}

export default Cart