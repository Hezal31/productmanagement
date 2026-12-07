
import { useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

function App() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  // GET - Fetch Products
  const fetchProducts = async () => {
    try {
      const response = await axios.get(API_URL);

      setProducts(response.data);
      setMessage("Products fetched successfully!");
    } catch (error) {
      setMessage("Error fetching products!");
      console.error(error);
    }
  };

  // POST - Add Product
  const addProduct = async () => {
    const newProduct = {
      title: "Wireless Headphones",
      body: "Bluetooth headphones with noise cancellation",
      userId: 1
    };

    try {
      const response = await axios.post(API_URL, newProduct);

      setProducts([...products, response.data]);
      setMessage("Product added successfully!");
    } catch (error) {
      setMessage("Error adding product!");
      console.error(error);
    }
  };

  // PUT - Update Product
  const updateProduct = async () => {
    if (products.length === 0) {
      setMessage("Please fetch or add a product first!");
      return;
    }

    try {
      const productToUpdate = products[0];

      const updatedProduct = {
        ...productToUpdate,
        title: "Updated Laptop",
        body: "16GB RAM and 512GB SSD"
      };

      const response = await axios.put(
        `${API_URL}/${productToUpdate.id}`,
        updatedProduct
      );

      setProducts(
        products.map((product) =>
          product.id === productToUpdate.id
            ? response.data
            : product
        )
      );

      setMessage("Product updated successfully!");
    } catch (error) {
      setMessage("Error updating product!");
      console.error(error);
    }
  };

  // DELETE - Delete Product
  const deleteProduct = async () => {
    if (products.length === 0) {
      setMessage("Please fetch or add a product first!");
      return;
    }

    try {
      const productToDelete = products[0];

      await axios.delete(`${API_URL}/${productToDelete.id}`);

      setProducts(
        products.filter(
          (product) => product.id !== productToDelete.id
        )
      );

      setMessage("Product deleted successfully!");
    } catch (error) {
      setMessage("Error deleting product!");
      console.error(error);
    }
  };

  return (
    <div className="app">

      <h1>Product Management System</h1>

      <p className="subtitle">SAMPLE UI DESIGN</p>

      {/* Buttons */}
      <div className="button-group">

        <button className="fetch-btn" onClick={fetchProducts}>
          Fetch Products
        </button>

        <button className="add-btn" onClick={addProduct}>
          Add Product
        </button>

        <button className="update-btn" onClick={updateProduct}>
          Update Product
        </button>

        <button className="delete-btn" onClick={deleteProduct}>
          Delete Product
        </button>

      </div>

      {/* Success / Error Message */}
      {message && (
        <p className="message">{message}</p>
      )}

      {/* Product List */}
      <h2>Product List</h2>

      <div className="product-list">

        {products.length === 0 ? (
          <p className="empty-message">
            No products available. Click Fetch Products or Add Product.
          </p>
        ) : (
          products.map((product) => (
            <div className="product-card" key={product.id}>

              <p>
                <strong>ID:</strong> {product.id}
              </p>

              <p>
                <strong>Product Name:</strong> {product.title}
              </p>

              <p>
                <strong>Description:</strong> {product.body}
              </p>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default App;
