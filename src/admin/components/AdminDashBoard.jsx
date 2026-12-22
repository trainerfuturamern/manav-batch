import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import { useSelector } from 'react-redux'

const AdminDashBoard = () => {

    const {products} = useSelector((state) => state.productState);
    const {users} = useSelector((state) => state.userState);
    const sellers = users.filter((u) => u.role === "seller");

    return (
        <Container>
            <Row>
                <Col md={3}>
                <Card bg='primary' text='light'>
                 
                    <Card.Body>
                        <Card.Title> Total Products</Card.Title>
                        <Card.Text className='display-5'>
                            {products.length}
                        </Card.Text>
                    </Card.Body>
                </Card>
            </Col>
            <Col md={3}>
                <Card bg='success' text='light'>
                 
                    <Card.Body>
                        <Card.Title> Total Users</Card.Title>
                        <Card.Text className='display-5'>
                            {users.length}
                        </Card.Text>
                    </Card.Body>
                </Card>
            </Col>
            <Col md={3}>
                <Card bg='danger' text='light'>
                 
                    <Card.Body>
                        <Card.Title> Total Sellers</Card.Title>
                        <Card.Text className='display-5'>
                            {sellers.length}
                        </Card.Text>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    </Container >
  )
}

export default AdminDashBoard