import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Row,Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromWishlist } from '../redux/slices/wishlistSlice';

function Wishlist() {
  const dispatch = useDispatch()
  //to get state from store 
  const wishlistArray = useSelector((state)=>state.wishlistReducer)
  console.log(wishlistArray);
  //to hold all wishlist products
  const [wislistProducts,setWishlistProducts]=useState([])

  useEffect(()=>{
    setWishlistProducts(wishlistArray.items)
  },[wishlistArray])

  console.log(wislistProducts);
  

  
  return (
    <div>
      {/* Wishlist with product */}
      <Row className='p-5'>
       {
        wislistProducts.length>0?wislistProducts.map(items=>(
           <Col>
      <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={items.thumbnail} />
      <Card.Body>
        <Card.Title className='text-center'> {items.title}</Card.Title>
        <Card.Title className='text-center'> {items.price}</Card.Title>
        <div className='flex'>
             <Button variant="primary" className='me-3' onClick={()=>dispatch(removeFromWishlist(items.id))}>Remove From Wishlist</Button>
        <Button variant="primary">Add to Cart </Button>
  
        </div>
            </Card.Body>
    </Card>
        </Col>
        )): <Col className='flex flex-column text-center'>
               <img src="https://d3g01po1nkka75.cloudfront.net/allthingsgood-frontend-assets/wishlist-info-drawer-animation.gif" alt="" width={'50%'} />
               <h1>Your wishlist was empty</h1>
              <Link to={'/'}>
               <button className='btn btn-primary my-5' >Shop More</button>
              </Link>
            </Col>
       }
      </Row>


{/*empty  Wishlist */}

    <div>
        <Row className='text-center '>
            
            
        </Row>
    </div>
    </div>
  )
}

export default Wishlist
