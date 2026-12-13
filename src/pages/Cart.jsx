import { useContext } from "react";

import { CartContext } from "../context/CartContext";

function Cart() {

    const { cart, dispatch } = useContext(CartContext);

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    if (cart.length === 0) {

        return (
            <h2 className="message">
                Your Cart is Empty!
            </h2>
        );

    }

    return (

        <div className="cart-page">

            <h1>Shopping Cart</h1>

            <h3>Total Items: {totalItems}</h3>

            {cart.map(item => (

                <div className="cart-item" key={item.id}>

                    <img src={item.thumbnail} alt={item.title} />

                    <div>

                        <h3>{item.title}</h3>

                        <p>Price: ${item.price}</p>

                        <p>Quantity: {item.quantity}</p>

                        <button onClick={() =>
                            dispatch({
                                type: "DECREASE",
                                payload: item.id
                            })
                        }>
                            -
                        </button>

                        <button onClick={() =>
                            dispatch({
                                type: "INCREASE",
                                payload: item.id
                            })
                        }>
                            +
                        </button>

                        <button onClick={() =>
                            dispatch({
                                type: "REMOVE_FROM_CART",
                                payload: item.id
                            })
                        }>
                            Remove
                        </button>

                    </div>

                </div>

            ))}

            <h2>Total Price: ${totalPrice.toFixed(2)}</h2>

        </div>

    );

}

export default Cart;