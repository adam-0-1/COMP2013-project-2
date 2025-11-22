import { useState, useEffect } from "react";

export default function ProductsForm({ product, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    productName: "",
    brand: "",
    image: "",
    price: "",
  });

  useEffect(() => {
    if (product) {
      setFormData({
        productName: product.productName,
        brand: product.brand,
        image: product.image,
        price: product.price,
      });
    } else {
      setFormData({
        productName: "",
        brand: "",
        image: "",
        price: "",
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.productName || !formData.brand || 
        !formData.image || !formData.price) {
      alert("Please fill in all fields");
      return;
    }
    
    const priceWithSymbol = formData.price.startsWith("$") 
      ? formData.price 
      : `$${formData.price}`;
    
    if (product) {
      onSubmit({ ...formData, id: product.id, price: priceWithSymbol });
    } else {
      onSubmit({ ...formData, price: priceWithSymbol });
    }

    if (!product) {
      setFormData({
        productName: "",
        brand: "",
        image: "",
        price: "",
      });
    }
  };

  return (
    <div className="FormOverlay">
      <div className="ProductForm">
        <h2>{product ? "Edit Product" : "Product Form"}</h2>

        <div className="FormGroup">
          <input
            type="text"
            id="productName"
            name="productName"
            value={formData.productName}
            onChange={handleChange}
            placeholder="Product name"
          />
        </div>

        <div className="FormGroup">
          <input
            type="text"
            id="brand"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            placeholder="Brand"
          />
        </div>

        <div className="FormGroup">
          <input
            type="text"
            id="image"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Image URL"
          />
        </div>

        <div className="FormGroup">
          <input
            type="text"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price"
          />
        </div>
        <br></br>
        <div className="FormButtons">
          <button type="button" onClick={handleSubmit} className="SubmitBtn">
            {product ? "Update Product" : "Submit"}
          </button>
          {product && (
            <button type="button" onClick={onCancel} className="CancelBtn">
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}