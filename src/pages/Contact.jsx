import React, { useState } from 'react';

function Contact() {
  const [product, setProduct] = useState({
    title: "Mango",
    price: 0,
    image: "https://www.medgorod.ru/sites/default/files/styles/gallery-slider-mobile/public/article_photo/ovoshchi_i_frukty.jpg?itok=JvRNifYq"
  });

  const [list, setList] = useState(["Aruuke", "Miraida", "Ayana", "Nurgiza", "Aldina"]);

  const [box, setBox] = useState([]);
  const [newItem, setNewItem] = useState({ title: "", price: 0, image: "", id: "" });

  function handleChange(field, value) {
    setProduct({ ...product, [field]: value });
  }

  function handleNewItemChange(field, value) {
    setNewItem({ ...newItem, [field]: value });
  }

  function addItem() {
    if (newItem.title && newItem.price && newItem.image && newItem.id) {
      setBox([...box, newItem]);
      setNewItem({ title: "", price: 0, image: "", id: "" });
    } else {
      alert("Бардык кырлар толтурулушу керек!");
    }
  }

  return (
    <div>
      <h1>Contact</h1>


      <h2>Product</h2>
      <input
        type="text"
        placeholder='Title'
        value={product.title}
        onChange={(e) => handleChange("title", e.target.value)}
      /> <br /><br />
      <input
        type="number"
        placeholder='Price'
        value={product.price}
        onChange={(e) => handleChange("price", e.target.value)}
      /> <br /><br />
      <input
        type="url"
        placeholder='Image'
        value={product.image}
        onChange={(e) => handleChange("image", e.target.value)}
      /> <br /><br />

      <div className='img'>
        <h2>{product.title}</h2>
        <p>Price: {product.price}</p>
        <img className='mango' src={product.image} alt="" width={150} />
      </div>

      <h2>List of Names</h2>
      <div>
        {list.map((item, index) => (
          <div key={index}>{item}</div>
        ))}
      </div>

      <h2>Add New Item to Box</h2>
      <input className='are'
        type="text"
        placeholder="Title"
        value={newItem.title}
        onChange={(e) => handleNewItemChange("title", e.target.value)}
      /> <br /><br />
      <input className='are'
        type="number"
        placeholder="Price"
        value={newItem.price}
        onChange={(e) => handleNewItemChange("price", e.target.value)}
      /> <br /><br />
      <input className='are'
        type="url"
        placeholder="Image"
        value={newItem.image}
        onChange={(e) => handleNewItemChange("image", e.target.value)}
      /> <br /><br />
      <input className='are'
        type="number"
        placeholder="ID"
        value={newItem.id}
        onChange={(e) => handleNewItemChange("id", e.target.value)}
      /> <br /><br />
      <button className='miraida' onClick={addItem}>Add Item</button>

      <h2>Box Items</h2>
      {box.map((item, index) => (
        <div key={index}>
          <h3>{item.title}</h3>
          <p>Price: {item.price}</p>
          <p>ID: {item.id}</p>
          <img src={item.image} alt={item.title} width={100} />
          <hr />
        </div>
      ))}
    </div>
  )
}

export default Contact;