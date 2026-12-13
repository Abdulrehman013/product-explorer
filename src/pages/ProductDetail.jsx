import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductDetail() {

    const { id } = useParams();

    const { dispatch } = useContext(CartContext);

    const [product, setProduct] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        fetch(`https://dummyjson.com/products/${id}`)

            .then(response => {
                if (!response.ok) {
                    throw new Error("Product not found");
                }

                return response.json();
            })

            .then(data => {
                setProduct(data);
                setLoading(false);
            })

            .catch(error => {
                setError(error.message);
                setLoading(false);
            });

    }, [id]);

    if (loading) {
        return <h2 className="message">Loading Product...</h2>;
    }

    if (error) {
        return <h2 className="message">{error}</h2>;
    }

    return (

        <div className="product-detail">

            <img src={product.thumbnail} alt={product.title} />

            <div className="product-info">

                <h1>{product.title}</h1>

                <p>{product.description}</p>

                <h3>Price: ${product.price}</h3>

                <p>Category: {product.category}</p>

                <p>Brand: {product.brand || "Not Available"}</p>

                <p>Rating: {product.rating} / 5</p>

<p>Stock: {product.stock}</p>

<button
    onClick={() => dispatch({
        type: "ADD_TO_CART",
        payload: product
    })}
>
    Add to Cart
</button>

<Link to="/">
    <button>Back to Products</button>
</Link>

            </div>

        </div>

    );

}

export default ProductDetail;