function Cart({
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
}) {

    const total = cart.reduce(
        (accumulator, product) =>
            accumulator + product.price * product.quantity,
        0
    )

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

                            <p>Precio: ${product.price}</p>

                            <div>
                                <button
                                    onClick={() =>
                                        decreaseQuantity(product.id)
                                    }
                                >
                                    -
                                </button>

                                <span>
                                    {product.quantity}
                                </span>

                                <button
                                    onClick={() =>
                                        increaseQuantity(product.id)
                                    }
                                >
                                    +
                                </button>
                            </div>

                            <p>
                                Subtotal: $
                                {product.price * product.quantity}
                            </p>

                            <button
                                onClick={() =>
                                    removeFromCart(product.id)
                                }
                            >
                                Eliminar
                            </button>
                        </div>
                    ))}

                    <h2>Total: ${total}</h2>
                </div>
            )}
        </section>
    )
}

export default Cart