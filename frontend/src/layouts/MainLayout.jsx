import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function MainLayout({ children, cartCount }) {
  return (
    <>
      <Navbar cartCount={cartCount} />

      <main>
        {children}
      </main>

      <Footer />
    </>
  )
}

export default MainLayout