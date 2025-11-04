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

    // Usaremos una función simple para agregar al carrito, asumiendo que StateComponent
    // manejará la lógica de cantidad y la llamará o la pasará al botón de abajo.
    const handleAddToCartClick = () => {
        // Asumiendo que StateComponent ya tiene la cantidad gestionada internamente, 
        // o si simplemente quieres agregar 1 por defecto al hacer clic en el botón principal.
        context.addToCart(product, 1); // Agregamos 1 unidad por defecto
    };
  
    // --- ESTILOS EN LÍNEA ---
    const containerStyle = {
        padding: '40px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        minHeight: '80vh',
    };

    const contentStyle = {
        display: 'flex',
        flexDirection: 'row', // Horizontal
        gap: '40px',
        maxWidth: '1200px',
        backgroundColor: '#fff',
        borderRadius: '12px',
        boxShadow: '0 6px 15px rgba(0, 0, 0, 0.08)',
        padding: '30px',
    };

    const imageWrapperStyle = {
        flex: '1 1 40%',
        maxWidth: '400px',
        overflow: 'hidden',
        borderRadius: '8px',
    };

    const imageStyle = {
        width: '100%',
        height: 'auto',
        objectFit: 'cover',
        display: 'block',
        borderRadius: '8px',
    };

    const infoStyle = {
        flex: '1 1 60%',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
        // Aseguramos que los elementos dentro de la columna de info sigan el orden
        // Title -> Price -> Description -> Button/StateComponent
    };

    const titleStyle = {
        fontSize: '2.2rem',
        color: '#333',
        fontWeight: '700',
        marginBottom: '5px',
        lineHeight: '1.2',
        marginTop: '0',
    };

    const priceStyle = {
        fontSize: '1.8rem',
        color: '#b35a00',
        fontWeight: '600',
        marginTop: '0',
        paddingBottom: '10px',
        borderBottom: '1px solid #eee',
    };

    const descriptionStyle = {
        fontSize: '1rem',
        color: '#555',
        lineHeight: '1.6',
        marginTop: '0',
    };

    const addToCartButtonStyle = {
        backgroundColor: '#f7d794', // Dorado suave/Claro
        color: '#5c3b00', // Texto marrón oscuro
        padding: '12px 25px',
        border: 'none',
        borderRadius: '8px',
        fontSize: '1rem',
        fontWeight: 'bold',
        cursor: 'pointer',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        width: '100%',
        maxWidth: '300px',
        marginTop: '15px',
        alignSelf: 'flex-start',
    };
    
  
    if (loading) {
        return <h2 style={{ padding: '20px', textAlign: 'center', color: '#555' }}>Cargando producto... ⏳</h2>;
    }

    if (!product) { 
        return <h2 style={{ padding: '20px', textAlign: 'center', color: '#cc0000' }}>Producto no encontrado (ID: {idParam}) 😔</h2>;
    }
  
    return (
        <div style={containerStyle}>
          {product.title ? ( 
             <div style={contentStyle}>
                {/* Columna 1: Imagen del Producto */}
               <div style={imageWrapperStyle}>
                 <img 
                      style={imageStyle}
                     src={product.img} 
                     alt={`Imagen de ${product.title}`}
                     onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x400/f0f0f0/333?text=Imagen+no+disponible"; }}
                 />
               </div>

                {/* Columna 2: Detalles y Acciones */}
                <div style={infoStyle}>
                   <h1 style={titleStyle}>{product.title}</h1>
                   
                   <h2 style={priceStyle}>Precio: ${product.price}</h2> 
                    
                    {/* Descripción */}
                   <div style={{...descriptionStyle, marginBottom: '20px'}}>
                     <p>{product.description}</p>
                   </div>
                    
                    {/* 1. StateComponent restaurado */}
                    <StateComponent/>

                    {/* 2. Botón de Agregar al Carrito */}
                    <button 
                        style={addToCartButtonStyle} 
                        onClick={handleAddToCartClick}
                    >
                        Agregar al carrito
                    </button>
               </div>
             </div>
          ) : (
            
            <h2 style={{ color: '#7e2020ff' }}>Cargando producto...</h2>
          )}
        </div>)
}

export default ItemDetailContainer