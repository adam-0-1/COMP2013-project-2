import QuantityCounter from "./QuantityCounter";

export default function ProductCard({
  id,
  productName,
  brand,
  image,
  price,
  productQuantity,
  handleAddQuantity,
  handleRemoveQuantity,
  handleAddToCart,
  handleDeleteProduct,
  handleEditClick,
}) {
  const productData = { id, productName, brand, image, price };

  return (
    <div className="ProductCard">
      <h3>{productName}</h3>
      <img src={image} alt={productName} />
      <h4>{brand}</h4>
      
      <QuantityCounter
        handleAddQuantity={handleAddQuantity}
        productQuantity={productQuantity}
        handleRemoveQuantity={handleRemoveQuantity}
        id={id}
        mode="product"
      />
      
      <h3>{price}</h3>
      <div className="ProductCardButtons">
        <button onClick={() => handleAddToCart(id)} className="AddCartBtn">
          Add to Cart
        </button>

        <button 
          onClick={() => handleEditClick(productData)} 
          className="EditButton"
        >
          Edit
        </button>
        
        <button 
          onClick={() => handleDeleteProduct(id)} 
          className="RemoveButton"
        >
          Delete
        </button>
      </div>
      
    </div>
  );
}