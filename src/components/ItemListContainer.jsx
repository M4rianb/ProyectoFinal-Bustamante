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

 
 const productsPromise = categParam 
 ? getProductByCateg(categParam) 
 : getProducts();

 
 productsPromise
 .then(productsData => {
   
  if (productsData) {
  setItems(productsData);
   } else {
   setItems([]);
    console.warn("La API devolvió datos nulos o indefinidos.");
   }
   console.log("Promesa terminada con éxito.");
 })
 .catch((error) => {
   console.error("Error solicitando los datos:", error);
   alert("Algo salió mal buscando los productos. Revisa la consola.");
   setItems([]);
 })
 .finally( () => {
   
   console.log("Fin del proceso de carga.");
   setLoading(false); 
 });

 
}, [categParam])

if (loading) {
 
 return <h2 style={{ padding: '20px', textAlign: 'center' }}>Cargando lista de productos...</h2>
}


if (items.length === 0) {
 return <h2 style={{ padding: '20px', textAlign: 'center', color: '#B8860B' }}>No se encontraron productos en esta sección.</h2>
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