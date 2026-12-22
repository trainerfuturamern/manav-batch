import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import "./Header.css";
import { Link } from 'react-router-dom';
import { IoBagOutline } from 'react-icons/io5';
import { useDispatch, useSelector } from 'react-redux';
import { userLogout } from '../redux/userSlice';
import { toast } from 'react-toastify';

function Header() {
  const {cartItems} = useSelector((state) => state.productState);

  const totalCartCount = cartItems.reduce((total,item) => total + item.quantity, 0);

  const dispatch = useDispatch();
  const {isAuthenticated, user} = useSelector((state) => state.userState);

  const isAdmin = user?.role === "admin" ? true : false;
  const isAdminOrSeller =  user?.role === "admin" || user?.role === "seller" ? true : false;

  const handleLogout = ()=>{
    dispatch(userLogout());
    toast.success("User loggedout successfully!");
  }

  return (
    <Navbar expand="lg" className="header-bg">
      <Container>
        <Navbar.Brand  as={Link} to="/">Shoezy</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" >Home</Nav.Link>
            <Nav.Link  as={Link} to="/list">Products</Nav.Link>
            <Nav.Link  as={Link} to="/about">About</Nav.Link>
              <Nav.Link  as={Link} to="/contactus">Contact us</Nav.Link>
          
          </Nav>
          <Nav className="ms-auto">

            {!isAuthenticated && (
              <Nav.Link as={Link} to="/login" >Login</Nav.Link>

            )}

            
            <Nav.Link  as={Link} to="/cart" className='position-relative'>
            <span className='cart-count'>
              {totalCartCount}
            </span>
              <IoBagOutline size={20} />
            </Nav.Link>
            {isAuthenticated && (
              <NavDropdown title={user.fullName[0].toUpperCase()} id="basic-nav-dropdown">
        

              <NavDropdown.Item  as={Link} to="/admin/">Dashboard</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item  as={Link} to="/login" onClick={handleLogout}>
                Logout
              </NavDropdown.Item>
            </NavDropdown>
            )}
            

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;