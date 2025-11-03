
import NavBar from "./components/NavBar";
import "./App.css";
import ItemListContainer from "./components/ItemListContainer";
import { BrowserRouter, Routes, Route} from 'react-router';
import ItemDetailContainer from "./components/ItemDetailContainer";
import  {CartProvider} from "./context/cartContext";
import CartContainer from "./components/CartContainer";
import app, { exportProductsData, getProducts } from "./Data/firebase";


export default function App() {
  console.log("init Firebase", app)
  getProducts();
  return (
   <CartProvider>
   <BrowserRouter>
     <NavBar/>
     
     <Routes>
      <Route path="/" element={<ItemListContainer greeting=" MB Essences"/>}></Route>
      <Route path="/category/:categParam" element={<ItemListContainer/>} ></Route>
      <Route path="/detalle/:idParam" element={<ItemDetailContainer/>}></Route>
      <Route path="/cart" element={<CartContainer/>}></Route>
      <Route path="*" element={ <h1>404: Página no encontrada</h1>}></Route>
     
     </Routes>
   </BrowserRouter>
   </CartProvider>)

  }   
   
      
  