import React from 'react'
import { Link } from 'react-router-dom'
import Carousel from 'react-bootstrap/Carousel';
import ExampleCarouselImage from '../Components/ExampleCarouselImage';
function LandingPage() {
  return (
    <div>
      <Carousel fade>
      <Carousel.Item>
        <ExampleCarouselImage text="First slide" imageUrl='https://image.winudf.com/v2/image1/cHViZy5wdWJnbW9iaWxlc3RhdHMuZnJlZWZpcmVtb2JpbGVzdGF0cy53ZWdhbWVmb3JwdWJnLnB1Ymdib29zdGVyLnB1YmdjcmF0ZXNmcmVlLnB1Ymd0cmFja2VyLnB1YmdmX3NjcmVlbl8wXzE2MTQ5Nzc4ODFfMDQw/screen-0.jpg?fakeurl=1&type=.jpg' />
        <Carousel.Caption>
    <Link to={'/products'}  >
     <button className='btn btn-dark' >View Our Products</button>
    </Link>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <ExampleCarouselImage text="Second slide"  imageUrl='https://static.vecteezy.com/system/resources/previews/007/414/998/large_2x/women-holding-shopping-bags-vector.jpg'/>
        <Carousel.Caption>
          <Link to={'/products'}  >
     <button className='btn btn-dark' >View Our Products</button>
    </Link>     </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <ExampleCarouselImage text="Third slide"  imageUrl={'https://img.freepik.com/free-psd/horizontal-banner-template-summer-sale_23-2148723338.jpg?w=1060&t=st=1716997262~exp=1716997862~hmac=4c124fbbe635359f91cdbaea044497cb06efac984c4810f948b01b336aa3533d'}/>
        <Carousel.Caption>
         <Link to={'/products'}  >
     <button className='btn btn-dark' >View Our Products</button>
    </Link>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>

    

    </div>
  )
}

export default LandingPage
