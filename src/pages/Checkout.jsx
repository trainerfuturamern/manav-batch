import { Button, Card, Col, Container, Form, InputGroup, ListGroup, Row } from "react-bootstrap"
import * as formik from 'formik';
import * as yup from 'yup';
import { useDispatch, useSelector } from "react-redux";
import { createOrder } from "../redux/orderSlice";
import { toast } from "react-toastify";
import { clearCart } from "../redux/productSlice";
import { useNavigate } from "react-router-dom";

const Checkout = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { Formik } = formik;
    const { cartItems } = useSelector((state) => state.productState);
    const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const { user } = useSelector((state) => state.userState);
    const deliveryCharge = 0;
    const discount = 0;

    const schema = yup.object().shape({
        fullname: yup.string().required("Enter fullname"),
        phone: yup.string().required("Enter phone").matches(/^[6-9]\d{9}$/, "Enter a valid phone number"),
        address: yup.string().required("Enter address"),
        city: yup.string().required("Enter city"),
        state: yup.string().required("Enter state"),
        pin: yup.string().required("Enter pin code").matches(/^[1-9]\d{5}$/, "Enter a valid number"),
        paymentMethod: yup.string().required("Select payment method")
            .oneOf(["COD", "RAZORPAY"]),
    });

    function handleCheckoutSubmission(values) {

        const order = {
            orderId: Date.now(),
            userId: user.id,
            customer: {
                fullname: values.fullname,
                email: user.email,
                phone: values.phone
            },
            shippingAddress: {
                address: values.address,
                city: values.city,
                state: values.state,
                pin: values.pin
            },
            items: cartItems.map(item => ({
                productId: item.id,
                name: item.name,
                image: item.image,
                price: item.price,
                quantity: item.quantity,
                subtotal: item.price * item.quantity
            })),
            pricing: {
                subTotal: totalPrice,
                deliveryCharges: deliveryCharge,
                discount: discount,
                total: (deliveryCharge + totalPrice) - discount,

            },
            orderStatus: "PLACED",
            payment: {
                method: values.paymentMethod,
                status: "PENDING",
                transactionId: null
            },
            orderHistory: [
                {
                    status: "PLACED",
                    message: "Order placed successfully",
                    date: new Date().toISOString()
                }
            ],

            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            cancelledAt: null,
            deliveredAt: null,


        }

        dispatch(createOrder(order));
        dispatch(clearCart());
        toast.success("Order placed successfully");
        navigate("/order-success");
    }

    return (
        <Container className="mt-4">
            <h4 className="mb-4">Checkout</h4>
            <Row>

                <Col md={8}>
                    <Card className="p-3 rounded-0">
                        <h5 className="mb-3">
                            Shipment Address
                        </h5>
                        <Formik
                            validationSchema={schema}
                            onSubmit={handleCheckoutSubmission}
                            initialValues={{
                                fullname: '',
                                phone: '',
                                address: '',
                                city: '',
                                state: '',
                                pin: '',
                                paymentMethod: "COD"
                            }}
                        >
                            {({ handleSubmit, handleChange, handleBlur, values, touched, errors }) => (
                                <Form noValidate onSubmit={handleSubmit}>
                                    <Row className="mb-3">
                                        <Form.Group as={Col} md="6" controlId="validationFormik01">
                                            <Form.Label>Fullname</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="fullname"
                                                placeholder="Fullname"
                                                value={values.fullname}
                                                onChange={handleChange}
                                                isValid={touched.fullname && !errors.fullname}
                                                isInvalid={touched.fullname && !!errors.fullname}
                                            />
                                            <Form.Control.Feedback type="invalid">
                                                {errors.fullname}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                        <Form.Group as={Col} md="6" controlId="validationFormik02">
                                            <Form.Label>Phone</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name="phone"
                                                placeholder="Phone"
                                                value={values.phone}
                                                onChange={handleChange}
                                                isValid={touched.phone && !errors.phone}
                                                isInvalid={touched.phone && !!errors.phone}
                                            />

                                            <Form.Control.Feedback type="invalid">
                                                {errors.phone}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                    </Row>
                                    <Row className="mb-3">
                                        <Form.Group as={Col} controlId="validationFormikUsername">
                                            <Form.Label>Address</Form.Label>

                                            <Form.Control
                                                as="textarea"
                                                placeholder="Address"
                                                aria-describedby="inputGroupPrepend"
                                                name="address"
                                                value={values.address}
                                                onChange={handleChange}
                                                isInvalid={touched.address && !!errors.address}
                                                isValid={touched.address && !errors.address}
                                                rows={3}
                                            />
                                            <Form.Control.Feedback type="invalid">
                                                {errors.address}
                                            </Form.Control.Feedback>

                                        </Form.Group>
                                    </Row>
                                    <Row className="mb-3">
                                        <Form.Group as={Col} md="4" controlId="validationFormik03">
                                            <Form.Label>City</Form.Label>
                                            <Form.Control
                                                type="text"
                                                placeholder="City"
                                                name="city"
                                                value={values.city}
                                                onChange={handleChange}
                                                isInvalid={touched.city && !!errors.city}
                                                isValid={touched.city && !errors.city}
                                            />

                                            <Form.Control.Feedback type="invalid">
                                                {errors.city}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                        <Form.Group as={Col} md="5" controlId="validationFormik04">
                                            <Form.Label>State</Form.Label>
                                            <Form.Select name="state"
                                                value={values.state}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                isValid={touched.state && !errors.state}
                                                isInvalid={touched.state && !!errors.state}
                                            >
                                                <option value="">Select state</option>
                                                <option value="kerala">Kerala</option>
                                                <option value="tamilnadu">Tamilnadu</option>
                                                <option value="punjab">Punjab</option>
                                                <option value="gujarath">Gujarath</option>
                                                <option value="delhi">Delhi</option>
                                            </Form.Select>

                                            <Form.Control.Feedback type="invalid">
                                                {errors.state}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                        <Form.Group as={Col} md="3" controlId="validationFormik05">
                                            <Form.Label>PIN code</Form.Label>
                                            <Form.Control
                                                type="text"
                                                placeholder="PIN"
                                                name="pin"
                                                value={values.pin}
                                                onChange={handleChange}
                                                isInvalid={touched.pin && !!errors.pin}
                                                isValid={touched.pin && !errors.pin}
                                            />

                                            <Form.Control.Feedback type="invalid">
                                                {errors.pin}
                                            </Form.Control.Feedback>
                                        </Form.Group>
                                    </Row>
                                    <Row className="mb-3">

                                        <Col>
                                            <h6>
                                                Payment Methods:
                                            </h6>
                                            <Row>
                                                <Col md={3}>
                                                    <Form.Check
                                                        onChange={handleChange}
                                                        name="paymentMethod"
                                                        value={"COD"}
                                                        type="radio"
                                                        label="Cash on delivery"
                                                        checked={values.paymentMethod === "COD"}
                                                        
                                                    />
                                                </Col>
                                                <Col >
                                                    <Form.Check
                                                        disabled
                                                        onChange={handleChange}
                                                        value={"RAZORPAY"}
                                                        name="paymentMethod"
                                                        type="radio"
                                                        label="Online payment ( Coming soon)"
                                                        checked={values.paymentMethod === "RAZORPAY"}
                                                    />
                                                </Col>
                                            </Row>


                                        </Col>

                                    </Row>

                                    <Button className="w-100" type="submit" variant="success">Place Order</Button>
                                </Form>
                            )}
                        </Formik>
                    </Card>
                </Col>
                <Col>
                    <Card className="p-3">
                        <h5>
                            Order Details
                        </h5>

                        <ListGroup >
                            {cartItems.map((item, i) => (
                                <ListGroup.Item key={i}  >
                                    <div className="d-flex justify-content-between">
                                        <span>
                                            {item.name} x
                                        </span>

                                        <span>
                                            {item.quantity}
                                        </span>
                                    </div>
                                </ListGroup.Item>
                            ))}


                        </ListGroup>
                        <h6 className="mt-4 d-flex justify-content-between">
                            <span>
                                Total Price:
                            </span>
                            <span>
                                ₹{totalPrice}
                            </span>
                        </h6>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default Checkout