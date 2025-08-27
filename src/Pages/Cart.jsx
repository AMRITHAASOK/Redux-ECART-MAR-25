import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import Table from 'react-bootstrap/Table';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, decrementCart, incrementCart, removeFromCart } from '../redux/slices/cartSlice';

function Cart() {

    const cartArray = useSelector((state)=>state.cartReducer)
    console.log(cartArray);

    const dispatch = useDispatch()

    const [cartItems,setCartItems]= useState([])
    const [TotalPrice,setTotalPrice]=useState('')
    useEffect(()=>{
      setCartItems(cartArray.items)
      GrandTotal()
    },[cartArray])

    const GrandTotal=()=>{
        let total = 0
       total = cartItems.map((item)=>item.totalPrice).reduce((a,b)=>a+b,0)
       console.log(total);
       setTotalPrice(total)
    }
    const BuyNow = ()=>{
      if( confirm("Are sure to buy this Items?")){
        alert("Order placed Successfully....")
        dispatch(clearCart())
        setTotalPrice("")
      }
      else{
        alert("Check your cart")
      }
    }
  return (
    <div>
      <Row className='p-5'>
        <Col>
        <h3>Products Details</h3>
       <Table striped className='shadow'>
      <thead>
        <tr>
          <th> Id</th>
          <th>Title</th>
          <th>Image</th>
          <th>Quantity</th>
           <th>Price</th>
          <th>Action</th>
         					
        </tr>
      </thead>
      <tbody>
     {
      cartItems.length>0?cartItems.map((item)=>(
           <tr>
          <td>{item.id}</td>
          <td>{item.title}</td>
          <td><img src={item.thumbnail} width={'70px'}  alt="" /></td>
          <td>
            <div className='d-flex justify-content-evenly'>
                <button className='btn btn-secondary'  onClick={()=>dispatch(decrementCart(item))}>-</button>
                <input type="text" readOnly style={{width:"30px"}} value={item.quantity}/>
                  <button className='btn btn-secondary' onClick={()=>dispatch(incrementCart(item))}>+</button>
            </div>
          </td>
           <td>$ {Math.ceil(item.totalPrice)}</td>
          <td>
          
             <button className='btn' onClick={()=>dispatch(removeFromCart(item.id))} >
              <img src="   https://th.bing.com/th/id/R.27299b1faed2d63a3e9512bd8cd187ad?rik=%2fVRT3CdCaWVC3w&riu=http%3a%2f%2fpluspng.com%2fimg-png%2fdelete-button-png-delete-icon-1600.png&ehk=mRIiUoExO9FPzeoYwqDk%2bfWDlxlcYGmfTbaQ2Pbwyak%3d&risl=&pid=ImgRaw&r=0" alt="" width={'30px'} />
            </button>
         
          </td>
          
        </tr>
      )):"no data"
     }
       
      
      </tbody>
    </Table> 
        </Col>
         <Col className='p-5'>
            <div className="card p-3 text-center shadow">
                <h3 className='text-center'>Cart Summary</h3>
                <h1>Total : $ {Math.ceil(TotalPrice)}</h1>
                <button onClick={BuyNow} className='btn btn-success my-5' style={{width:'140px',marginLeft:'210px'}}>Buy Now</button>

            </div>
         </Col>
      </Row>
    </div>
  )
}

export default Cart
