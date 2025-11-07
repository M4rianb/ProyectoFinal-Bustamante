import {useState, useEffect} from "react";

export default function StateComponent(){
    const [ml, setMl] = useState("...");
    console.log("Renderizando State Comp")
    
    useEffect( () =>{
        /*Tareas complejas*/
        /*Tareas de montaje*/
        console.warn("🟥Tarea compleja - conexión a Base de datos")
        console.warn("🗂Acceso al DOM")

    }, [])

    return(
        <div>
            <p>Selecciona la cantidad de ml: {ml}
                <span style={{display: "inline-block", width:"12px", height: "12px", backgroundColor: ml}}></span>

                </p>
                <button onClick={() => setMl ("100ML")}>100ML</button>
                <button onClick={() => setMl ("200ML")}>200ML</button>
                <button onClick={() => setMl ("60ML")}>60ML</button>

        </div>

    )
}