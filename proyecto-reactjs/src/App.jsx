
import NavBar from "./components/NavBar";
import "./App.css";
import ItemListContainer from "./components/ItemListContainer";
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {


  return (
    <BrowserRouter>
      <NavBar/>
      <Routes>
       <Route path="/" element={<ItemListContainer greeting="MB Essences" />} />
       <Route path="/detalle" element={<h1>Detalle</h1>} />
       <Route path="*" element={<h1>404: Página no encontrada</h1>} />
      </Routes>

  </BrowserRouter>)
}
   
    
      
    