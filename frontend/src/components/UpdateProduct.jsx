import React, { Fragment, useEffect, useState } from 'react'
import { useNavigate, useParams } from "react-router-dom";
import axios from 'axios'

function UpdateProduct() {

    const navigate = useNavigate();
    const {id} = useParams()

    let formField = new FormData()

    const [image, setImage] = useState(null)
        const [name, setName] = useState("")
        const [price, setPrice] = useState("")
        const [description, setDescription] = useState("")
        const [category, setCategory] = useState("")

    // loading all the products from the backend
    const loadProducts = async () => {
        const {data} = await axios.get(`http://localhost:8000/api/v1/products/${id}/`)
        console.log(data)
        setImage(data.image)
        setName(data.name)
        setPrice(data.price)
        setDescription(data.description)
        setCategory(data.category)
    }

    
    useEffect(() =>{
        loadProducts()
    },[])

    // updating the product
    const UpdateProductInfo = async () =>{
        let formField = new FormData()
        formField.append('name', name)
        formField.append('price', Number(price))
        formField.append('description', description)
        formField.append('category', category)
         if(image !== null){
        formField.append('image',image)
        }

        await axios({
        method: 'PUT',
        url: `http://localhost:8000/api/v1/products/${id}`,
        data: formField,
        headers: { "Content-Type": "multipart/form-data" } 
        }).then((response) =>{
            console.log(response.data)
            navigate("/");
        })
    }


  return (
    <>
        <div>UpdateProduct</div>
    <div className='container'>
        <img src={image} height="100" width="100"/>
          <div className='form-group'>
                <div className='col-md-6 offset-md-3'>
                    <div className='form-control'>
                    <input 
                        type="text" 
                        className="form-control shadow-none"  
                        placeholder="Enter Product Name"
                        name = "name"
                        value={name}
                        onChange={(e) =>setName(e.target.value)}/>


                    <input 
                        type="text" 
                        className="form-control shadow-none"  
                        placeholder="Enter Product Price"
                        name = "price"
                        value={price}
                        onChange={(e) =>setPrice(e.target.value)}/>


                    <input 
                        type="text" 
                        className="form-control shadow-none"  
                        placeholder="Enter Product Description"
                        name = "description"
                        value={description}
                        onChange={(e) =>setDescription(e.target.value)}/>

                    
                    <input 
                        type="text" 
                        className="form-control shadow-none"  
                        placeholder="Enter Product Category"
                        name = "category"
                        value={category}
                        onChange={(e) =>setCategory(e.target.value)}/>

                    <input 
                        className="form-control" 
                        type="file" 
                        name="image"
                        id="formFile"
                        onChange={(e) =>setImage(e.target.files[0])}/>

                    <button className='btn btn-success btn-block' onClick={UpdateProductInfo}>Update Product</button>


                    </div>
                </div>
              
          </div>
      </div>
    </>
    
  )
}

export default UpdateProduct