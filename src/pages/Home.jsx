import { useState, useEffect } from "react";

import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import useDebounce from "../hooks/useDebounce";

function Home() {

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [searchTerm, setSearchTerm] = useState("");

    const [category, setCategory] = useState("all");

    const debouncedSearch = useDebounce(searchTerm, 500);

    useEffect(() => {

        fetch("https://dummyjson.com/products?limit=0")

            .then(response => {
                if (!response.ok) {
                    throw new Error("Something went wrong");
                }

                return response.json();
            })

            .then(data => {
                setProducts(data.products);
                setLoading(false);
            })

            .catch(error => {
                setError(error.message);
                setLoading(false);
            });

    }, []);

    const categories = [...new Set(products.map(product => product.category))];

    const filteredProducts = products.filter(product => {

        const matchesSearch = product.title
            .toLowerCase()
            .includes(debouncedSearch.toLowerCase());

        const matchesCategory =
            category === "all" || product.category === category;

        return matchesSearch && matchesCategory;

    });

    if (loading) {
        return <h2 className="message">Loading Products...</h2>;
    }

    if (error) {
        return <h2 className="message">Error: {error}</h2>;
    }

    return (

        <div className="home">

            <h1>Our Products</h1>

            <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                category={category}
                setCategory={setCategory}
                categories={categories}
            />

            <div className="product-container">

                {filteredProducts.length > 0 ? (

                    filteredProducts.map(product => (

                        <ProductCard
                            key={product.id}
                            product={product}
                        />

                    ))

                ) : (

                    <h2>No Products Found!</h2>

                )}

            </div>

        </div>

    );
}

export default Home;