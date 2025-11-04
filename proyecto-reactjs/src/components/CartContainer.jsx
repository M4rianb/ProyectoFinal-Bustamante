import { useContext } from "react";
import cartContext from "../context/cartContext";
import { createOrder } from "../Data/firebase";
import FormCheckout from "./FormCheckout";


function CartContainer(){
    const { cartItems, removeItem, clearCart} = useContext(cartContext)


    async function handleCheckout(formData){
        const orderData ={
        buyer: formData,
        items: cartItems,
        price: 70000,
        date: new Date()
    }

        console.log("Lamando a firebase, datos del comprador", formData)
        const newOrder = await createOrder(orderData)
        alert(`Compra realizada con exito! - tu id de compra es: ${newOrder.id}` )
        clearCart();

    }  

   

    if (cartItems.length === 0) {
        return (
            <div className="text-center p-10 bg-gray-50 rounded-lg shadow-inner mt-10 max-w-lg mx-auto">
                <h3 className="text-2xl font-semibold text-gray-700 mb-4">
                    🛒 Aún no has agregado nada al carrito.

                </h3>

                <p className="text-gray-500">
                    ¡Vuelve al inicio para explorar nuestros maravillosos productos!

                </p>

               

            </div>

        );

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
            <FormCheckout handleCheckout={handleCheckout}/>

        </div>

    )



}



export default CartContainer