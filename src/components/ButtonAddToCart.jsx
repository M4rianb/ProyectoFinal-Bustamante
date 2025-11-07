import {useState} from "react";

export default function ButtonAddToCart (props){
    //let StatusInCart ="No agregaste este producto al carrito"
    const [StatusInCart,setStatusInCart]= useState("No agregaste este producto al carrito")

    function handleClick(){
        alert("Gracias por agregarme al carrito!")
        //statusInCart="Producto agregado al carrito!"
        setStatusInCart("Producto agregado al carrito!")
    }
    return (
        <div>
            <small>{StatusInCart}</small>
            <br/>
            <button onClick={handleClick}>Agregar al carrito</button>
        </div>

 
    )
  }

  