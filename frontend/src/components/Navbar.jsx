import { Link } from 'react-router-dom'

function Navbar({ cartCount }) {
  return (
    <nav>
      <h2>Mini E-Commerce</h2>

      <ul>
        <li>
          <Link to="/">Inicio</Link>
        </li>

        <li>
          <Link to="/products">Productos</Link>
        </li>

        <li>
          <Link to="/cart">Carrito ({cartCount})</Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar