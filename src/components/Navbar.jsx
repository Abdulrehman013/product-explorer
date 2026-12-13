import { Link } from "react-router-dom";
import { useContext } from "react";

import { CartContext } from "../context/CartContext";

function Navbar() {

    const { cart } = useContext(CartContext);

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (

        <nav className="navbar">

            <h2>Product Explorer</h2>

            <div>

                <Link to="/">Home</Link>

                <Link to="/cart">
                    Cart ({totalItems})
                </Link>

            </div>

        </nav>

    );

}

export default Navbar;