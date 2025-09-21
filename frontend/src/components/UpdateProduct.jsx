import React, { Fragment, useEffect, useState } from 'react'
import { useNavigate, useParams } from "react-router-dom";
import axios from 'axios'

function UpdateProduct() {

    const navigate = useNavigate();
    const {id} = useParams();

  const [image, setImage] = useState(null)
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")

  // load product once
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const {data} = await axios.get(`http://localhost:8000/api/v1/products/${id}/`);
        console.log(data);
        setName(data.name);
        setPrice(data.price);
        setDescription(data.description);
        setCategory(data.category);
        setImage(data.image); // for preview
      } catch (err) {
        console.error("Failed to load:", err.response?.data || err.message);
      }
    };
    loadProducts();
  }, [id]);

  const UpdateProductInfo = async () => {
    let formField = new FormData();
    formField.append('name', name);
    formField.append('price', Number(price));
    formField.append('description', description);
    formField.append('category', category);

    // only append if a new file is uploaded
    if (image instanceof File) {
      formField.append('image', image);
    }

    try {
      const response = await axios.patch(
        `http://localhost:8000/api/v1/products/${id}/`,
        formField,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      console.log("Updated:", response.data);
      navigate("/");
    } catch (err) {
      console.error("Update failed:", err.response?.data || err.message);
    }
  };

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