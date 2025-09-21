import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'



function ShowProducts() {

  /**
   * useState will hold your useState is like giving your component a sticky note where it 
   * can write something down and remember it every time it refreshes.
   * it can hold the current state of your inform and then update it with a new one
   */

  const [products, setProducts] = useState([])
  const getProducts = async () =>{
    const response = await axios.get('http://localhost:8000/api/v1/products/')
    setProducts(response.data)
  }

  /**
   * when you make use of the useEffect, it will show all the 
   * information you have in your API and the [] means it will run
   * only once
   */

  useEffect(() =>{
    getProducts()
  },[])


  return (
    <div className='row'>
    <h1>Welcome to the show products page</h1>

    {/* we now use the map function to fetch all the products */}

    {
      products.map((product,index) =>(

        <div className="m-2 rounded shadow-lg card" style={{width: '18rem'}}>
        <img src={product.image} height='200' width='200' alt="" />
        <div className="card-body">
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text">{product.price}</p>
          <p className="card-text">{product.description}</p>
          <p className="card-text">{product.category}</p>
          <Link to={`/${product.id}/`} className="btn btn-primary m-2">Detail</Link>

        </div>
      </div>
      ))
    }
</div>

  )
}

export default ShowProducts