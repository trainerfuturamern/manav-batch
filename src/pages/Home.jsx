import { Container, Row } from "react-bootstrap"
import ProductCol from "../components/ProductCol";
import HomeCarousel from "../components/HomeCarousel";
import { useSelector } from "react-redux";

const Home = () => {

    const {products} = useSelector((state) => state.productState)

    return (
        <>
            <HomeCarousel />
            <Container>
                <Row>
                    {products.map((singleProduct, i) => (
                        <ProductCol key={i} num={10} singleProduct={singleProduct} />
                    ))}

                </Row>
            </Container>
        </>
    )
}

export default Home;