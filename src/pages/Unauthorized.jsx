import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

const Unauthorized = () => {
    return (
        <Container>
            <Row className="justify-content-center">
                <Col md={6} className="mt-4">
                    <Card>
                        
                        <Card.Body>
                            <Card.Title className="text-danger display-5">
                                403 - Unauthorized
                            </Card.Title>
                            <Card.Text>
                                You don't have permission to access the page.
                            </Card.Text>
                            <Link to={"/"} className="btn btn-primary">Go to Home</Link>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default Unauthorized;