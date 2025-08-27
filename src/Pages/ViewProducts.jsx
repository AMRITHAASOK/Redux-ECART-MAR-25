import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom'
import { addToWishlist } from '../redux/slices/wishlistSlice';
import { addToCart } from '../redux/slices/cartSlice';

function ViewProducts() {

  //useDispatch
  const dispatch = useDispatch()

  //Api fetching 

  //1 To get current id from the url
      // const params = useParams()
      // log(params) => {id: '7'} 
      const {id}  = useParams()
      console.log(id); //cons params={id: '7'} => {id} =7

      //5 create a state for holding viewproduct object
      const [view,setView]=useState({})

          //2 Define base url
    const baseUrl = `https://dummyjson.com/products/${id}`

    //3 create a function for API fetching
      const viewProduct=async()=>{
        const response =  await fetch(baseUrl)
        console.log(response);//
        const res= await response.json()
        console.log(res);//object
        setView(res)
        
      }
      console.log(view);
      

      // 4 useEffect for function call
      useEffect(()=>{
        viewProduct()
      },[])
      
  return (
    <div>
      <div className="row mt-5">
        <div className="col-6">
          <img src={view.thumbnail} alt="" width={'600px'}/>
        </div>
        <div className="col-4 text-center p-5 mt-5">
            <h1>{view.title}</h1>
            <p>{view.description}</p>
            <h1>${view.price}</h1>
            <div className='d-flex justify-content-between'>
            <button onClick={()=>dispatch(addToWishlist(view))} className='btn btn-dark'>Add To Wishlst</button>
              <button onClick={()=>dispatch(addToCart(view))} className='btn btn-dark'>Add To Cart</button>
            </div>
        </div>
      </div>

    </div>
  )
}

export default ViewProducts
