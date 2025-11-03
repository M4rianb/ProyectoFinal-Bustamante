import { useParams } from "react-router"
import StateComponent from "./StateComponent"
import {getProductById} from "../Data/firebase";
import { useEffect, useState, useContext } from "react";
import cartContext from "../context/cartContext";

function ItemDetailContainer () {
  const {idParam} =useParams();
  const [product, setProduct] = useState(null); 
  const [loading, setLoading] = useState(true); 
  const context = useContext(cartContext);

  useEffect( () => {
    getProductById(idParam)
        .then( response => {
            
            setProduct(response); 
        })
        .catch( error => {
            console.error("Error al cargar producto:", error);
            setProduct(null); 
        })
        .finally(() => {
            setLoading(false);
        });
  }, [idParam]);
  
    
    
    if (loading) {
        return <h2 style={{ padding: '20px', textAlign: 'center' }}>Cargando producto... ⏳</h2>;
    }

    if (!product) { 
        return <h2 style={{ padding: '20px', textAlign: 'center' }}>Producto no encontrado (ID: {idParam}) 😔</h2>;
    }
  
    return (
        <div className="item-card">
          
          
          {product.title ? ( 
             <>
               <h2 className="item-card-title">{product.title}</h2>
               
               <img className="item-card-img"
                 height="200"
                 width="500"
                 
                 src={product.img} 
                 alt={`Imagen de ${product.title}`}
               />
               
               
               <h3 className="item-card-price">Precio: ${product.price}</h3> 
               <StateComponent/>
               <div style={{textAlign: "center"}}>
                 
                 <p className="iteam-card-description">{product.description}</p>
               </div>
               <div>
                <button onClick={() => context.addToCart(product)}>Agregar al carrito</button>
               </div>
             </>
          ) : (
            
            <h2 style={{color: '#7e2020ff'}}>Cargando producto...</h2>
          )}
          
        </div>)
}

export default ItemDetailContainer
