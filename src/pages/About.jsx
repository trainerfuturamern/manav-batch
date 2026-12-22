import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";

const About = ()=>{

    const [count, setCount] = useState(0);
    const [product, setProduct] = useState(0);


    useEffect(()=>{
        console.log("Inside useEffect");

        return ()=>{
            console.log("Unmounted!!");
            
        }
        
    },[product, count]); //dependancy array - 
    

    return(
        <h1>
            About {count} - <Button onClick={()=> setCount(count + 1)}>+</Button>
            <Button onClick={()=>setProduct(product + 1)}>Add Product - {product}</Button>
        </h1>
    )
}

export default About;