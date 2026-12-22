import { Col } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import "./ProductCol.css";
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/productSlice';
import { toast } from 'react-toastify';

function ProductCol({ singleProduct }) { // {key:0, num:10}

    const {cartItems} = useSelector((state) => state.productState );

    const isExistingCartItem = cartItems.find((item) => item.id === singleProduct.id);

    const dispatch = useDispatch();
    // const num = a.num;

    // const {num} = a;
   

    const handleAddToCart = (item)=>{
        dispatch(addToCart(item));
        toast.success("Item added to cart");
    }


    // console.log("cartItems------>", cartItems);

    return (
        <>

            <Col className='mt-3' md={3}>
               
                <Card>
                    <Link to={`/details/${singleProduct.id}`}>
                        <Card.Img variant="top" className='product-img' src={singleProduct.image} />
                    </Link>
                    <Card.Body>
                        <Card.Title>
                            {singleProduct.name}
                        </Card.Title>
                        <h5>
                            ₹{singleProduct.price}
                        </h5>
                        {isExistingCartItem ? (
                            <Button as={Link} variant="primary" to={"/cart"}>Go To Cart</Button>
                        ) : (
                            <Button variant="primary" onClick={()=>handleAddToCart(singleProduct)}>Add To Cart</Button>
                        )}
                    </Card.Body>
                </Card>
            </Col>
        </>

    );
}

export default ProductCol;