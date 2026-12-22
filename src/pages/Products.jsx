import { Button, Col, Container, Form, InputGroup, Pagination, Row } from "react-bootstrap"
import ProductCol from "../components/ProductCol"
import { useSelector } from "react-redux"
import { useEffect, useMemo, useRef, useState } from "react";


const Products = () => {

    const { products } = useSelector((state) => state.productState);
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('');
    const [currentPageNumber, setCurrentPageNumber] = useState(1);
    const [productsPerPage, setProductsPerPage] = useState(2);
    const searchRef = useRef(null); // searchRef = {current:input}

    //localeCompare();  // Apple.localeCompare("banana")

    const filteredProducts = useMemo(() => { /// 50
        return products
            .filter((pr) => pr.name.toLowerCase().includes(search.toLowerCase()))

            .sort((a, b) => {
                switch (sortBy) {
                    case "high-low":
                        return b.price - a.price;
                    case "low-high":
                        return a.price - b.price;
                    case "name-asc":
                        return a.name.localeCompare(b.name);
                    case "name-desc":
                        return b.name.localeCompare(a.name);
                    default:
                        return 0
                }
            });
    }, [search, sortBy, products])


    const totalProducts = filteredProducts.length; // 50

    const totalPages = Math.ceil(totalProducts / productsPerPage); // 7

    const indexOfLastProduct = currentPageNumber * productsPerPage;  // 8 - 15 // 2  // 2 * 8 = 16
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage; // 15 - 8 // 7   // 16 - 8 = 8

    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);  // slice(8,16) // arr = [20,10,5,13] // arr.slice(0,2)

    // let arr = ["mango", "apple", "orange"];

    // console.log(arr.sort());


    // console.log("search------>",search);

    let user = { id: 1, name: "tom", course: "MERN" }

    let res = Array.from(user, (pr) => pr);

    console.log("res----->", res);

    useEffect(() => {
        setCurrentPageNumber(1);
    }, [search, sortBy, productsPerPage]);

    useEffect(() => {
        searchRef.current.focus();
    }, []);


    const handleClearSearch = ()=>{
        searchRef.current.value = "";
        setSearch("");
        searchRef.current.focus();
    }

    return (
        <Container>
            <Row className="mt-4">
                <Col md={6}>
                    <h4>
                        Products
                    </h4>
                </Col>
                <Col md={4}>
                    <InputGroup className="mb-3">
                      
                        <Form.Control
                            ref={searchRef}
                            type="text"
                            onChange={(event) => setSearch(event.target.value)}
                             placeholder="Search products..."
                        />
                          <Button onClick={handleClearSearch} variant="outline-secondary" id="button-addon1">
                            Clear
                        </Button>
                    </InputGroup>

                </Col>
                <Col>
                    <Form.Select
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        <option value="">Sort By</option>
                        <option value="high-low">Price: Hight to Low</option>
                        <option value="low-high">Price: Low to High</option>
                        <option value="name-asc">Name: A to Z</option>
                        <option value="name-desc">Name: Z to A</option>
                    </Form.Select>
                </Col>
            </Row>
            {currentProducts.length > 0 ? (
                <Row>
                    {currentProducts.map((product, i) => (
                        <ProductCol key={i} singleProduct={product} />
                    ))}

                </Row>
            ) : (
                <Row>
                    <Col>
                        <h4>
                            Products not found!
                        </h4>
                    </Col>
                </Row>
            )}

            {totalPages > 1 && (
                <Row className="my-4">
                    <Col className="d-flex justify-content-end">

                        <Pagination>
                            <Pagination.First disabled={currentPageNumber === 1} />
                            <Pagination.Prev
                                disabled={currentPageNumber === 1}
                                onClick={() => setCurrentPageNumber(currentPageNumber - 1)}

                            />

                            {/* [1,2,3,4,5] */}
                            {Array.from({ length: totalPages }, (_, i) => i + 1)
                                .map((page) => (
                                    <Pagination.Item
                                        key={page}
                                        active={currentPageNumber === page}
                                        onClick={() => setCurrentPageNumber(page)}
                                    >{page}
                                    </Pagination.Item>
                                ))
                            }

                            <Pagination.Next
                                disabled={currentPageNumber === totalPages}
                                onClick={() => setCurrentPageNumber(currentPageNumber + 1)}
                            />
                            <Pagination.Last disabled={currentPageNumber === totalPages} />
                        </Pagination>
                    </Col>
                </Row>

            )}

        </Container>
    )
}

export default Products