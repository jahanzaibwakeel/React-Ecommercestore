import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function ProductsPage() {

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      });

  }, []);

  const filterProducts = (cat) => {

    if (cat === "all") {
      setFilteredProducts(products);
    } else {

      const filtered = products.filter(
        (p) => p.category === cat
      );

      setFilteredProducts(filtered);
    }
  };

  const searchedProducts = filteredProducts.filter((product) => {

    const query = search.toLowerCase();

    return (
      product.title.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    );

  });

  return (
    <div className="p-8 max-w-7xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        Products
      </h1>


      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-3 rounded w-full mb-6"
      />


      <div className="flex gap-4 mb-8 flex-wrap">

        <button
          onClick={() => filterProducts("all")}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          All
        </button>

        <button
          onClick={() => filterProducts("electronics")}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Electronics
        </button>

        <button
          onClick={() => filterProducts("jewelery")}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Jewelry
        </button>

        <button
          onClick={() => filterProducts("men's clothing")}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Men's Clothing
        </button>

        <button
          onClick={() => filterProducts("women's clothing")}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Women's Clothing
        </button>

      </div>


      {searchedProducts.length === 0 ? (

        <p className="text-center text-gray-500 mt-10">
          No products found
        </p>

      ) : (

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">

          {searchedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      )}

    </div>
  );
}

export default ProductsPage;