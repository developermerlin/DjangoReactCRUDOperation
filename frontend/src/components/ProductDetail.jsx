import React, { useEffect, useState } from 'react'
import { Link, useParams,useNavigate } from 'react-router-dom'
import axios from 'axios'

function ProductDetail() {
      /**
   * useState will hold your useState is like giving your component a sticky note where it 
   * can write something down and remember it every time it refreshes.
   * it can hold the current state of your inform and then update it with a new one
   */

  const [product, setProduct] = useState("")
  const {id} = useParams()
  const navigate = useNavigate();


  const getSingleProduct = async () =>{
    const {data} = await axios.get(`http://localhost:8000/api/v1/products/${id}/`)
    console.log(data)
    setProduct(data)
  }

  /**
   * when you make use of the useEffect, it will show all the 
   * information you have in your API and the [] means it will run
   * only once
   */

  useEffect(() =>{
    getSingleProduct()
  },[])


  /**
   * DELETING A PRODUCT FROM THE DATABASE
   */

  const deleteProduct = async (id) =>{
    await axios.delete(`http://localhost:8000/api/v1/products/${id}/`)
    navigate("/");
  }

  return (
    <>
     <div>ProductDetail</div>
     <div className="m-2 rounded shadow-lg card" style={{width: '18rem'}}>
        <img src={product.image} height='200' width='200' alt="" />
        <div className="card-body">
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text">{product.price}</p>
          <p className="card-text">{product.description}</p>
          <p className="card-text">{product.category}</p>
          <Link to={`/${product.id}/update`} className="btn btn-primary m-2">update</Link>
        <button onClick={() => deleteProduct(product.id)} className="btn btn-danger m-2">
        Delete
        </button>        
</div>
      </div>
    </>
   
  )
}

export default ProductDetail