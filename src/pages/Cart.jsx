import { Button, Col, Container, Form, Image, InputGroup, Row, Table } from "react-bootstrap"
import "./Cart.css";
import { MdDeleteOutline } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { decrementItemQuantity, incrementItemQuantity } from "../redux/productSlice";
import { Link } from "react-router-dom";

const Cart = () => {

    const { cartItems } = useSelector((state) => state.productState);
    const { isAuthenticated } = useSelector((state) => state.userState);
    const dispatch = useDispatch();

    const handleCartItemIncrement = (id) => {
        dispatch(incrementItemQuantity(id));
    }

    const handleCartItemDecrement = (id) => {
        dispatch(decrementItemQuantity(id));
    }

    const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

    return (
        <Container className="mt-4">
            <Row>
                <Col>
                    <h4>
                        Cart List
                    </h4>
                </Col>
            </Row>
            <Row>
                <Col md={9}>
                    <Table striped bordered hover>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Photo</th>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Remove</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cartItems.map((item, i) => (
                                <tr key={i}>
                                    <td>
                                        {i + 1}
                                    </td>
                                    <td>
                                        <Image className="cart-img" src={item.image} alt={item.name} />
                                    </td>
                                    <td>
                                        {item.name}
                                    </td>
                                    <td>
                                        ₹{item.price}
                                    </td>
                                    <td className="cart-item-quantity">
                                        <InputGroup className="mb-3">
                                            <Button disabled={item.quantity < 2 ? true : false} variant="outline-danger" onClick={() => handleCartItemDecrement(item.id)}>
                                                -
                                            </Button>
                                            <Form.Control

                                                value={item.quantity}
                                                readOnly
                                            />
                                            <Button variant="outline-success" onClick={() => handleCartItemIncrement(item.id)} >
                                                +
                                            </Button>
                                        </InputGroup>

                                    </td>
                                    <td>
                                        <MdDeleteOutline size={22} className="text-danger" />
                                    </td>
                                </tr>
                            ))}

                        </tbody>
                    </Table>
                </Col>
                <Col md={3}>
                    <h5 className="mt-5">Total Price: ₹{totalPrice}</h5>
                    {isAuthenticated ? (
                        <Button as={Link} to={"/checkout"} variant="success" className="w-100 mt-4">Checkout</Button>
                    ) : (
                        <Button as={Link} to={"/login"} variant="warning" className="w-100 mt-4">Login checkout</Button>
                    )}

                </Col>
            </Row>
        </Container>
    )
}

export default Cart;