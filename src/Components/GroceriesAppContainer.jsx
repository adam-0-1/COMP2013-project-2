import { useState, useEffect } from "react";
import CartContainer from "./CartContainer";
import ProductsContainer from "./ProductsContainer";
import NavBar from "./NavBar";
import ProductsForm from "./ProductsForm";

const API_URL = "http://localhost:3000";

export default function GroceriesAppContainer() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [editingProduct, setEditingProduct] = useState(null);

  const [productQuantity, setProductQuantity] = useState([]);
  const [cartList, setCartList] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    setProductQuantity(
      products.map((product) => ({ id: product.id, quantity: 0 }))
    );
  }, [products]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/products`);
      if (!response.ok) throw new Error("Failed to fetch products");
      const data = await response.json();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (productData) => {
    try {
      const response = await fetch(`${API_URL}/add-product`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || "Failed to add product");
      }
      const newProduct = await response.json();
      setProducts([...products, newProduct]);
      alert("Product added successfully!");
    } catch (err) {
      alert("Error adding product: " + err.message);
    }
  };

  const handleUpdateProduct = async (productData) => {
    try {
      const response = await fetch(`${API_URL}/products/${productData.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });
      if (!response.ok) throw new Error("Failed to update product");
      const updatedProduct = await response.json();
      setProducts(products.map((p) => 
        p.id === updatedProduct.id ? updatedProduct : p
      ));
      setEditingProduct(null);
      alert("Product updated successfully!");
    } catch (err) {
      alert("Error updating product: " + err.message);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const response = await fetch(`${API_URL}/products/${productId}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete product");
      setProducts(products.filter((p) => p.id !== productId));
      setCartList(cartList.filter((p) => p.id !== productId));
      alert("Product deleted successfully!");
    } catch (err) {
      alert("Error deleting product: " + err.message);
    }
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
  };

  const handleAddQuantity = (productId, mode) => {
    if (mode === "cart") {
      setCartList(cartList.map((product) =>
        product.id === productId
          ? { ...product, quantity: product.quantity + 1 }
          : product
      ));
    } else if (mode === "product") {
      setProductQuantity(productQuantity.map((product) =>
        product.id === productId
          ? { ...product, quantity: product.quantity + 1 }
          : product
      ));
    }
  };

  const handleRemoveQuantity = (productId, mode) => {
    if (mode === "cart") {
      setCartList(cartList.map((product) =>
        product.id === productId && product.quantity > 1
          ? { ...product, quantity: product.quantity - 1 }
          : product
      ));
    } else if (mode === "product") {
      setProductQuantity(productQuantity.map((product) =>
        product.id === productId && product.quantity > 0
          ? { ...product, quantity: product.quantity - 1 }
          : product
      ));
    }
  };

  const handleAddToCart = (productId) => {
    const product = products.find((p) => p.id === productId);
    const pQuantity = productQuantity.find((p) => p.id === productId);
    
    if (pQuantity.quantity === 0) {
      alert(`Please select quantity for ${product.productName}`);
      return;
    }
    
    const productInCart = cartList.find((p) => p.id === productId);
    if (productInCart) {
      setCartList(cartList.map((p) =>
        p.id === productId
          ? { ...p, quantity: p.quantity + pQuantity.quantity }
          : p
      ));
    } else {
      setCartList([...cartList, { ...product, quantity: pQuantity.quantity }]);
    }
  };

  const handleRemoveFromCart = (productId) => {
    setCartList(cartList.filter((p) => p.id !== productId));
  };

  const handleClearCart = () => {
    setCartList([]);
  };

  if (loading) return <div className="Loading">Loading products...</div>;
  if (error) return <div className="Error">Error: {error}</div>;

  return (
    <div>
      <NavBar quantity={cartList.length} />
      
      <div className="GroceriesApp-Container">
        <ProductsForm
          product={editingProduct}
          onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
          onCancel={handleCancelEdit}
        />
        <ProductsContainer
          products={products}
          handleAddQuantity={handleAddQuantity}
          handleRemoveQuantity={handleRemoveQuantity}
          handleAddToCart={handleAddToCart}
          productQuantity={productQuantity}
          handleDeleteProduct={handleDeleteProduct}
          handleEditClick={handleEditClick}
        />
        <CartContainer
          cartList={cartList}
          handleRemoveFromCart={handleRemoveFromCart}
          handleAddQuantity={handleAddQuantity}
          handleRemoveQuantity={handleRemoveQuantity}
          handleClearCart={handleClearCart}
        />
      </div>
    </div>
  );
}