import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'

const SellerDashboard = () => {
  return (
    <Container>
            <Row>
                <Col md={3}>
                <Card bg='primary' text='light'>
                 
                    <Card.Body>
                        <Card.Title> Total Products</Card.Title>
                        <Card.Text className='display-5'>
                            4
                        </Card.Text>
                    </Card.Body>
                </Card>
            </Col>
            <Col md={3}>
                <Card bg='success' text='light'>
                 
                    <Card.Body>
                        <Card.Title>Delivery Pendings</Card.Title>
                        <Card.Text className='display-5'>
                            1
                        </Card.Text>
                    </Card.Body>
                </Card>
            </Col>
            <Col md={3}>
                <Card bg='danger' text='light'>
                 
                    <Card.Body>
                        <Card.Title> Canceled Orders</Card.Title>
                        <Card.Text className='display-5'>
                            0
                        </Card.Text>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    </Container >
  )
}

export default SellerDashboard