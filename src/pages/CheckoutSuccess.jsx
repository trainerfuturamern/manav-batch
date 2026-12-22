
import { Container, Card, Button } from "react-bootstrap";
import { FaCheckCircle } from "react-icons/fa";

import { useNavigate } from "react-router-dom";

const CheckoutSuccess = () => {

    const navigate = useNavigate();

    return (
        <Container className="py-5">
            <Card className="border-0 shadow-sm rounded-4 mx-auto text-center p-4 p-md-5"
                style={{ maxWidth: "600px" }}>

                <div className="mb-4">
                    <FaCheckCircle
                        size={75}
                        className="text-success"
                    />
                </div>

                <h2 className="fw-bold text-success mb-3">
                    Order Placed Successfully!
                </h2>

                <p className="text-muted mb-4">
                    Thank you for shopping with us!
                    Your order has been placed successfully.
                    We'll notify you once your order is confirmed.
                </p>

                <div className="bg-light rounded-3 p-3 mb-4">
                    <h6 className="fw-semibold mb-2">
                        What's next?
                    </h6>
                    <p className="text-muted mb-0 small">
                        You can track your order status and view
                        your purchase history from your orders page.
                    </p>
                </div>

                <div className="d-grid gap-2">
                    <Button
                        variant="success"
                        size="lg"
                        onClick={() => navigate("/my-orders")}
                    >
                        View My Orders
                    </Button>

                    <Button
                        variant="outline-secondary"
                        onClick={() => navigate("/products")}
                    >
                        Continue Shopping
                    </Button>
                </div>

                <small className="text-muted mt-4">
                    Thank you for choosing us!
                </small>

            </Card>
        </Container>
    );
};

export default CheckoutSuccess;
