import { useState } from "react";

export default function FormCheckout(props){
    const [formData, setFormData] =useState({
        username: "", phone: "", email: ""
    })
    
    // Corregimos la función para que no use 'FormData' sino 'formData' y 'value'
    function handleSubmit(event){
        event.preventDefault();
        console.log("submit form", formData)
        props.handleCheckout(formData) // Corregido: props.hadleCheckout -> props.handleCheckout
    }

    function handleInputChange(event){
        const value = event.target.value; // Corregido: valeu -> value
        const inputName = event.target.name;

        const newFormData = {...formData} // Corregido: FormData -> formData
        newFormData[inputName] = value;
        setFormData(newFormData)

    }
    function resetForm(){
        setFormData({
      username: "", phone: "", email: ""

        })
    }

    // --- ESTILOS EN LÍNEA ---
    const formContainerStyle = {
        padding: '30px',
        backgroundColor: '#fff',
        borderRadius: '10px',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.05)',
        marginTop: '30px',
        maxWidth: '450px',
        margin: '30px auto 0 auto',
    };

    const titleStyle = {
        fontSize: '1.5rem',
        fontWeight: '700',
        color: '#5c3b00', // Marrón oscuro, a tono con tu tienda
        marginBottom: '20px',
        borderBottom: '2px solid #f7d794', // Dorado suave
        paddingBottom: '10px',
        textAlign: 'center',
    };

    const formStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
    };

    const labelStyle = {
        display: 'flex',
        flexDirection: 'column',
        fontSize: '0.95rem',
        fontWeight: '600',
        color: '#333',
    };

    const inputStyle = {
        padding: '12px',
        marginTop: '5px',
        border: '1px solid #ddd',
        borderRadius: '6px',
        fontSize: '1rem',
        transition: 'border-color 0.3s',
    };

    const buttonGroupStyle = {
        display: 'flex',
        gap: '15px',
        marginTop: '10px',
        justifyContent: 'space-between',
    };

    const submitButtonStyle = {
        padding: '12px 20px',
        backgroundColor: '#b35a00', // Marrón principal
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '1rem',
        fontWeight: 'bold',
        flex: 1,
        transition: 'background-color 0.3s',
        minWidth: '120px',
    };

    const resetButtonState = {
        padding: '12px 20px',
        backgroundColor: '#f0f0f0', // Gris claro
        color: '#333',
        border: '1px solid #ccc',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '1rem',
        fontWeight: 'bold',
        flex: 1,
        transition: 'background-color 0.3s',
        minWidth: '120px',
    };

   return (
    <div style={formContainerStyle}>
      <h4 style={titleStyle}>Completa tu formulario</h4>
      <form onSubmit={handleSubmit} style={formStyle}>
          <label style={labelStyle}>Nombre
             <input 
                 style={inputStyle}
                 value={formData.username}
                 onChange={handleInputChange}
                 name="username" 
                 type="text" 
                 placeholder="Mariano"
                 required> 
              </input>
          </label>

              <label style={labelStyle}>Email
                  <input
                   style={inputStyle}
                   value={formData.email}
                   onChange={handleInputChange}
                   name="email"
                   type="email" // Usamos type="email"
                   placeholder="mail@mail.com" 
                   required>  
                  </input>
              </label>

        <label style={labelStyle}>Teléfono
         <input
          style={inputStyle}
          value={formData.phone}
          onChange={handleInputChange} 
          name="phone" 
          type="tel" 
          placeholder="123456789"
          required>
         </input>
        </label>

                <div style={buttonGroupStyle}>
            <button type="submit" style={submitButtonStyle}>Enviar</button>
            <button type="button" onClick={resetForm} style={resetButtonState}>Reiniciar</button>
                </div>
     </form>
    </div>
  );
}