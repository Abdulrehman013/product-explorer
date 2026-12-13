import { createContext, useReducer, useEffect } from "react";

export const CartContext = createContext();

const initialState = [];

function cartReducer(state, action) {

    switch (action.type) {

        case "ADD_TO_CART": {

            const existingProduct = state.find(
                item => item.id === action.payload.id
            );

            if (existingProduct) {

                return state.map(item =>
                    item.id === action.payload.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );

            }

            return [...state, { ...action.payload, quantity: 1 }];
        }

        case "REMOVE_FROM_CART":

            return state.filter(
                item => item.id !== action.payload
            );

        case "INCREASE":

            return state.map(item =>
                item.id === action.payload
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );

        case "DECREASE":

            return state.map(item =>
                item.id === action.payload
                    ? { ...item, quantity: Math.max(1, item.quantity - 1) }
                    : item
            );

        default:

            return state;

    }

}

export function CartProvider({ children }) {

    const [cart, dispatch] = useReducer(
        cartReducer,
        initialState,
        () => {
            const savedCart = localStorage.getItem("cart");

            return savedCart ? JSON.parse(savedCart) : initialState;
        }
    );

    useEffect(() => {

        localStorage.setItem("cart", JSON.stringify(cart));

    }, [cart]);

    return (

        <CartContext.Provider value={{ cart, dispatch }}>

            {children}

        </CartContext.Provider>

    );

}

