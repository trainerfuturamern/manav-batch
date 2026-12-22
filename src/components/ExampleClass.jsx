import { Component } from "react";

class ExampleClass extends Component{

    constructor(){
        super();

        this.state = {
            cartItems:0
        }
    }

    handleAddToCart = ()=>{
        this.setState({
            cartItems: this.state.cartItems + 1
        });
    }

    render(){
        return(
            <div>
                Sample Class component - {this.state.cartItems} - <button onClick={this.handleAddToCart}>Add To Cart</button>
            </div>
        )
    }
}

export default ExampleClass;