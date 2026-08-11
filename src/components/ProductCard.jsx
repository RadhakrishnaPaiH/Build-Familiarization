import React from 'react'

const ProductCard = React.memo(function ProductCard({product, onAdd}) {
    const {id, name, price, category} = product;
    console.log("ProductCard Rendered");
  return (
    <>
        <h1>Name: {name}</h1>
        <p>Price: ${price}</p>
        <p>Category: {category}</p>
        <button onClick={()=>onAdd(product)}>Add</button>
    </>
  );
});

export default ProductCard