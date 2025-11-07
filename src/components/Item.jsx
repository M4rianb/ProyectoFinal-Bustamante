import {Link} from 'react-router';
import ButtonAddToCart from "./ButtonAddToCart";
import "./Item.css"
import StateComponent from "./StateComponent";

function Item (props) {
  console.log(props);
  //destructuracion//
  const {id, title, price, img,}= props;
  
  
  return (
    <div className="item-card">
      <h2 className="item-card-title">{title}</h2>


      <img className="item-card-img"
        src={img}
        alt="Imagen del producto"
        width="150"
        height="150"
      />

      <h3 className="item-card-price">Precio: ${price}</h3>

      <p className="iteam-card-description">blablabla</p>
      <StateComponent/>
      <div style={{textAlign: "center"}}>
        <Link to={`/detalle/${id}`}>
         <button>Ver mas...</button>
      
        </Link>
      </div>
      
      
    </div>
  );
}

export default Item