import 'bootstrap/dist/css/bootstrap.min.css';
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import About from "./pages/About";
import ProductDetails from "./pages/ProductDetails";
import { useEffect, useState } from "react";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ListProducts from "./admin/ListProducts";
import { ToastContainer } from "react-toastify";
import AddProduct from "./admin/AddProduct";
import Protect from "./utils/Protect";
import ListUsers from "./admin/ListUsers";
import Unauthorized from "./pages/Unauthorized";
import EditProduct from "./admin/EditProduct";
import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from './layouts/AdminLayout';
import { DateSchema } from 'yup';
import Dashboard from './admin/Dashboard';
import Products from './pages/Products';
// import ExampleClass from "./components/ExampleClass";
import axios from 'axios';
import Checkout from './pages/Checkout';
import CheckoutSuccess from './pages/CheckoutSuccess';



function App() {

  const [products, setProducts] = useState([]);

  // const products = [
  //   {
  //     id: 1,
  //     name: "Nike Air Max",
  //     brand: "Nike",
  //     category: "Sneakers",
  //     price: 8999,
  //     rating: 4.8,
  //     stock: 15,
  //     image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  //   },
  //   {
  //     id: 2,
  //     name: "Adidas Ultraboost",
  //     brand: "Adidas",
  //     category: "Running Shoes",
  //     price: 10999,
  //     rating: 4.7,
  //     stock: 20,
  //     image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500"
  //   },
  //   {
  //     id: 3,
  //     name: "Classic White Sneakers",
  //     brand: "Puma",
  //     category: "Sneakers",
  //     price: 3499,
  //     rating: 4.5,
  //     stock: 30,
  //     image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
  //   },
  //   {
  //     id: 4,
  //     name: "Air Jordan High",
  //     brand: "Jordan",
  //     category: "Basketball Shoes",
  //     price: 12999,
  //     rating: 4.9,
  //     stock: 10,
  //     image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500"
  //   },
  //   {
  //     id: 5,
  //     name: "Nike Running Shoes",
  //     brand: "Nike",
  //     category: "Running Shoes",
  //     price: 5999,
  //     rating: 4.6,
  //     stock: 25,
  //     image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500"
  //   },
  //   {
  //     id: 6,
  //     name: "Canvas Casual Shoes",
  //     brand: "Converse",
  //     category: "Casual Shoes",
  //     price: 2999,
  //     rating: 4.4,
  //     stock: 18,
  //     image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500"
  //   },
  //   {
  //     id: 7,
  //     name: "New Balance 574",
  //     brand: "New Balance",
  //     category: "Sneakers",
  //     price: 7499,
  //     rating: 4.7,
  //     stock: 12,
  //     image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500"
  //   },
  //   {
  //     id: 8,
  //     name: "Puma Sports Shoes",
  //     brand: "Puma",
  //     category: "Sports Shoes",
  //     price: 4599,
  //     rating: 4.3,
  //     stock: 22,
  //     image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500"
  //   },
  //   {
  //     id: 9,
  //     name: "High Top Sneakers",
  //     brand: "Converse",
  //     category: "Sneakers",
  //     price: 3999,
  //     rating: 4.5,
  //     stock: 16,
  //     image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=500"
  //   },
  //   {
  //     id: 10,
  //     name: "Adidas Street Shoes",
  //     brand: "Adidas",
  //     category: "Casual Shoes",
  //     price: 5499,
  //     rating: 4.6,
  //     stock: 14,
  //     image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500"
  //   }
  // ];


  async function fetchProducts() {
    //     fetch("https://fakestoreapi.com/products")
    // .then((res) => res.json())
    // .then((data) => console.log(data));

    try {
      const { data } = await axios.get("https://fakestoreapi.com/products"); // {data:[{},{}]}
      // console.log(data);
      setProducts(data);
    } catch (error) { // 
      console.log(error);

    }


  }


  useEffect(() => {
    fetchProducts();
  }, [])



  console.log("products---->", products);


  return (
    <Router>

      <ToastContainer position="top-right" autoClose={2000} />
      {/* <ExampleClass/> */}
      <Routes>
        <Route element={<PublicLayout />} >
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/list" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/details/:productId" element={<ProductDetails />} />
        </Route>

        <Route element={<Protect allowedRoles={["admin", "seller"]} />}>
          <Route path="/products/" element={<AdminLayout />}>
            <Route path="list" element={<ListProducts />} />
            <Route path="add" element={<AddProduct />} />
            <Route path=":id" element={<EditProduct />} />
          </Route>
        </Route>

        <Route element={<Protect />}>
          <Route path="/admin/" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
          </Route>
        </Route>

        <Route element={<Protect allowedRoles={["admin"]} />}>
          <Route path="/admin/" element={<AdminLayout />}>
            <Route path="users" element={<ListUsers />} />
          </Route>
        </Route>



        <Route element={<Protect />}>
          <Route element={<PublicLayout />}>
            <Route path="/unauthorized" element={<Unauthorized />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-success" element={<CheckoutSuccess />} />
          </Route>
        </Route>
      </Routes>

    </Router>
  )
}

export default App
