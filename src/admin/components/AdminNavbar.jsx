


import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
// import "./Header.css";
import { Link } from 'react-router-dom';
import { IoBagOutline } from 'react-icons/io5';
import { useDispatch, useSelector } from 'react-redux';
// import { userLogout } from '../redux/userSlice';
import { toast } from 'react-toastify';

function AdminNavbar() {
  const cartItems = [];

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
      
          <Nav className="ms-auto">

              <NavDropdown title={user.fullName[0].toUpperCase()} id="basic-nav-dropdown">
                <NavDropdown.Item  as={Link} to="/">
                Visit site
              </NavDropdown.Item>
              
              <NavDropdown.Item  as={Link} to="/login" onClick={handleLogout}>
                Logout
              </NavDropdown.Item>
            </NavDropdown>
       
            

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AdminNavbar;