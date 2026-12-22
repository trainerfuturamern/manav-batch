import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const Protect = ({allowedRoles})=>{  //allowedRoles = ["admin"]

      const {isAuthenticated, user} = useSelector((state) => state.userState);

      if(!isAuthenticated){
        return <Navigate to={"/login"} />
      }

      if(allowedRoles && !allowedRoles.includes(user.role)){
        return <Navigate to={"/unauthorized"} />
      }

      return <Outlet/>

    
}

export default Protect;