import products from "../Data/products";
import Item from "./Item";
import getMockAPIData from "../Data/mockAPI";

export default function ItemListContainer( props) {
  console.log(
    getMockAPIData().then( (ProductList)=>{
      console.log("Promesa terminada")
      console.log(ProductList)
    })
    .catch((error)=>{
      console.log("Error solicitando los datos", error);
      alert("Algo salió mal buscando los productos")
    })
    .finally( () =>{
      console.log("Esto se ejecuta siempre")
    })
  );

  return (
    <div className="itemlist-title">
      <h2>{props.greeting}</h2>
      
<div style={{ display: "flex", gap: "12px", flexDirection: "row", flexWrap: "wrap" }}>
  {
        products.map(item => (<Item key={item.id} {...item} />))

      }
</div>

      
    </div>
  );
}
