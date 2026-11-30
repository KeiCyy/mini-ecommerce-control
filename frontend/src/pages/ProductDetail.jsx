import { useParams } from 'react-router-dom'
import products from '../data/products'

function ProductDetail() {
    const { id } = useParams()

    const product = products.find(
        (product) => product.id === Number(id)
    )

    if (!product) {
        return (
            <section>
                <h1>Producto no encontrado</h1>
            </section>
        )
    }

    return (
        <section>
            <h1>{product.name}</h1>

            <img
                src={product.image}
                alt={product.name}
                width="400"
            />

            <p>Categoria: {product.category}</p>

            <p>Precio: ${product.price}</p>

            <button>Agregar al carrito</button>
        </section>
    )
}

export default ProductDetail