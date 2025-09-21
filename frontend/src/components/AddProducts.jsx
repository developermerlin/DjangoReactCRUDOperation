import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom";

function AddProducts() {

    const [image, setImage] = useState(null)
    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [description, setDescription] = useState("")
    const [category, setCategory] = useState("")

    const navigate = useNavigate();
    

const AddProductInfo = async()=>{
    let formField = new FormData()

    formField.append('name', name)
    formField.append('price', Number(price))
    formField.append('description', description)
    formField.append('category', category)
    if(image !== null){
        formField.append('image',image)
    }

    await axios({
        method: 'post',
        url: 'http://localhost:8000/api/v1/products/',
        data: formField,
        headers: { "Content-Type": "multipart/form-data" } 
    }).then((response) =>{
        console.log(response.data)
        navigate("/");
    })

}

  return (
    <>
    <h1>AddProducts</h1>
    <div className='container'>
        <img src={image} alt="" />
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

                    <button className='btn btn-success btn-block' onClick={AddProductInfo}>Add Product</button>


                    </div>
                </div>
              
          </div>
      </div>
      
      </>
  )
}

export default AddProducts