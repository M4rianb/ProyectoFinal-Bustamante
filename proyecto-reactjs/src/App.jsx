
import NavBar from "./components/NavBar";
import "./App.css";
import ItemListContainer from "./components/ItemListContainer";
import { BrowserRouter, Routes, Route} from 'react-router';
import ItemDetailContainer from "./components/ItemDetailContainer";
import  {CartProvider} from "./context/cartContext";
import CartContainer from "./components/CartContainer";
// Asegúrate de que exportProductsData se importa desde el archivo correcto
import app, { exportProductsData, getProducts } from "./Data/firebase";


export default function App() {
  console.log("init Firebase", app)
  getProducts();

  // Función para manejar la subida de datos
  const handleExportData = async () => {
    console.log("Iniciando carga de datos a Firestore...");
    // 1. Ejecutamos la función que sube todos los productos de products.js a Firebase
    await exportProductsData();
    console.log("Carga de datos finalizada. Forzando recarga de página para ver cambios.");
    
    // 2. Forzamos la recarga de la ventana para que ItemListContainer vuelva a cargar la lista.
    window.location.reload(); 
  };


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
   
      
  