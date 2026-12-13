import { Link } from "react-router-dom";
import { useContext } from "react";

import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {

    const { dispatch } = useContext(CartContext);

    function addToCart() {

        dispatch({
            type: "ADD_TO_CART",
            payload: product
        });

        alert("Product added to cart!");

    }

    return (

        <div className="product-card">

            <img src={product.thumbnail} alt={product.title} />

            <h3>{product.title}</h3>

            <p>{product.description}</p>

            <h4>${product.price}</h4>

            <Link to={`/product/${product.id}`}>
                <button>View Details</button>
            </Link>

            <button onClick={addToCart}>
                Add to Cart
            </button>

        </div>

    );

}

export default ProductCard;