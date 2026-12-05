function Cart({ cart }) {
    return (
        <section>
            <h1>Carrito</h1>

            {cart.length === 0 ? (
                <p>Tu carrito está vacío.</p>
            ) : (
                <div>
                    {cart.map((product) => (
                        <div key={product.id}>
                            <h2>{product.name}</h2>

                            <p>
                                Precio: ${product.price}
                            </p>

                            <p>
                                Cantidad: {product.quantity}
                            </p>

                            <p>
                                Subtotal: ${product.price * product.quantity}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </section>
    )
}

export default Cart