import Item from "./Item";
import { getProducts, getProductByCateg } from "../Data/firebase";
import { useState, useEffect } from "react";
import { useParams } from "react-router";

export default function ItemListContainer( props) {
 
 const [items, setItems]= useState([])
 const [loading, setLoading] = useState(true); 
 const {categParam} = useParams(); 
 

 useEffect( () => {
  setLoading(true);
  if (categParam){
   getProductByCateg(categParam)
   .then( productsByCateg => setItems (productsByCateg))
      // **Añadido:** Bloque catch para manejar errores
      .catch((error) => {
          console.log("Error solicitando datos de categoría:", error);
          alert("Algo salió mal buscando los productos por categoría");
      })
      // **Añadido:** Bloque finally para desactivar la carga
      .finally( () =>{
          console.log("Fin de la carga de categoría");
     setLoading(false); 
   })

  }
  else{
  getProducts()
  .then( (itemList)=>{
   console.log("Promesa terminada")
   setItems(itemList) 
  })
  .catch((error)=>{   console.log("Error solicitando los datos", error);
   alert("Algo salió mal buscando los productos")
  })
  .finally( () =>{
   console.log("Esto se ejecuta siempre")
   setLoading(false); 
  })
 }

 
 }, [categParam])

 
 if (loading) {
  return <h2 style={{ padding: '20px', textAlign: 'center' }}>Cargando lista de productos...</h2>
 }
 
 return (
  <div className="itemlist-title">
   <h2>{props.greeting}</h2>
   
   <div style={{ display: "flex", gap: "12px", flexDirection: "row", flexWrap: "wrap", justifyContent: 'center' }}>
    
    {
     items.map(item => (<Item key={item.id} {...item} />))
    }
   </div>
  </div>
 );
}