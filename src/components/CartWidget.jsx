import { useContext } from "react"
import  cartContext  from "../context/cartContext"

export default function CartWidget (){
    const {countItems}= useContext(cartContext)
    return (
        <div>
            <span><img className="nav-cart" src="/img/perfumes/carrito.png" alt="Carrito" /> {countItems()} </span>
        </div>
    )
}