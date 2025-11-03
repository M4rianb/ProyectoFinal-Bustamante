import { useContext } from "react";
import cartContext from "../context/cartContext";
import { createOrder } from "../Data/firebase";


function CartContainer(){
    const { cartItems, removeItem, clearCart} = useContext(cartContext)

    const orderData ={
        buyer: { name: "Mariano", email: "mariano@mariano", phone: "123456"},
        items: cartItems,
        price: 70000,
        date: new Date()
    }

    async function handleCheckout(){
        const newOrder = await createOrder(orderData)
        alert(`Compra realizada con exito! - tu id de compra es: ${newOrder.id}` )
        clearCart();
    }   
    return(
        <div>
            <h3>Tu carrito</h3>
            <div>
                {
                    cartItems.map( item => <div>
                        <img width="100" src={item.img}></img>
                        <h4>{item.title}</h4>
                        <p>Unidades: {item.count}</p>
                        <p>$ {item.price * item.count}</p>
                        <button onClick={ () => removeItem(item.id)}>Quitar del carrito</button>


                    </div>
                        )
                }
            </div>
            <button onClick={() => handleCheckout (orderData)}>Comprar!</button>
        </div>
    )

}

export default CartContainer