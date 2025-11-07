MB Essences - Tienda E-commerce de Perfumes

👑 Descripción del Proyecto

MB Essences es una plataforma de comercio electrónico de perfumes de nicho, diseño y árabes, construida con React y Firebase (Firestore) para la gestión del catálogo de productos y el procesamiento de pedidos.

Este proyecto simula la experiencia de compra completa, desde la navegación por categorías hasta la visualización de detalles del producto, la gestión del carrito y el formulario de checkout para generar órdenes de compra persistentes.

✨ Características Principales

Ruteo Dinámico: Navegación entre la página de inicio, categorías (/nicho, /diseñador, /arabes) y vistas de detalle de productos.

Detalle de Producto: Vista detallada de cada perfume con su imagen, descripción y selector de cantidad (implementado con StateComponent).

Gestión de Carrito: Uso de cartContext para añadir, eliminar y limpiar productos del carrito.

Checkout Persistente: Formulario de cliente (FormCheckout) que toma los datos del comprador y genera una orden de compra en Firebase Firestore.

Diseño Responsivo: Componentes estilizados con React Inline Styles para una interfaz limpia y adaptativa.

Datos en la Nube: Uso de Firebase para el almacenamiento de datos del catálogo y las nuevas órdenes generadas.

🛠️ Tecnología Utilizada

React: Biblioteca principal para la construcción de la interfaz de usuario.

Firebase / Firestore: Base de datos NoSQL utilizada para:

Almacenar y consultar el catálogo de productos.

Persistir las órdenes de compra generadas en el checkout.

React Router Dom: Para manejar la navegación y las rutas de la aplicación.

Context API: Para la gestión global del estado del carrito (cartContext).

⚙️ Estructura del Proyecto

El proyecto sigue una estructura modular estándar de React:

src/
├── components/
│   ├── CartContainer.jsx   
│   ├── FormCheckout.jsx     
│   ├── ItemDetailContainer.jsx  
│   ├── ItemListContainer              
│   ├── NavBar.jsx              
│   └── StateComponent.jsx      
├── context/
│   └── cartContext.js         
├── Data/
│   ├── firebase.js           
│   └── products.js           
└── App.jsx                 


 Instalación y Uso

1. Requisitos

Node.js (versión LTS recomendada)

npm 

2. Clonar el Repositorio

git clone [URL-DE-TU-REPOSITORIO]
cd proyecto-reactjs


3. Instalación de Dependencias

npm install



4. Configuración de Firebase

Para que la aplicación se conecte a Firestore, debes configurar tus credenciales:

Crea un proyecto en la consola de Firebase.

Habilita Firestore y las reglas de seguridad apropiadas.

Crea un archivo .env en la raíz del proyecto (basándote en el archivo .env que ya tienes) y añade tus credenciales.



5. Iniciar la Aplicación

Una vez configurado, ejecuta el comando para levantar el servidor de desarrollo:

npm run dev




# ProyectoFinal-Bustamante
