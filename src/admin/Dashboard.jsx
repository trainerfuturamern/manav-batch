import { useSelector } from "react-redux";
import AdminDashBoard from "./components/AdminDashBoard";
import SellerDashboard from "./components/SellerDashboard";
import UserDashboard from "./components/UserDashboard";

const Dashboard = () => {


  const {user} = useSelector((state) => state.userState);

  const isAdmin = user?.role === "admin" ? true : false;
  const isSeller = user?.role === "seller" ? true : false;
  const isUser =  user?.role === "user" ? true : false;

    

  return (
    <>
        {isAdmin && (
            <AdminDashBoard />
        )}

        {isSeller && (
            <SellerDashboard />
        )}

        {isUser && (
            <UserDashboard />
        )}
    </>
  )
}

export default Dashboard