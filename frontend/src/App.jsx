import AddProducts from './components/AddProducts'
import NavBar from './components/NavBar'
import ProductDetail from './components/ProductDetail'
import ShowProducts from './components/ShowProducts'
import UpdateProduct from './components/UpdateProduct'

// import react router dom
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Router>
      <NavBar/>
      <Routes>
        <Route path='/' element={<ShowProducts />} />
        <Route path='/addProduct' element={<AddProducts/>}/>
        <Route path='/:id/' element={<ProductDetail/>}/>
        <Route path='/:id/update' element={<UpdateProduct/>}/>
        
        
      </Routes>
    </Router>
  )
}

export default App
