# 🛒 Pierce E-commerce - Prueba Técnica Frontend

Aplicación frontend de un e-commerce desarrollada como parte de la prueba técnica para **Pierce**. El proyecto se enfoca en la calidad del código, performance, arquitectura escalable y una excelente experiencia de usuario (UX).

## 🚀 Características Principales

Se han implementado todos los requisitos funcionales y técnicos solicitados, además de los "Plus" valorados:

* **Catálogo de Productos:** Integración con *FakeStore API* simulando cucardas de descuento.
* **Vista Rápida (Quick View):** Modal interactivo sin recargar la página para ver detalles rápidos del producto y agregar al carrito.
* **Filtros y Búsqueda Combinada:** Búsqueda por nombre desde el Header y filtro por rango de precio.
* **Detalle de Producto Completo:** Información detallada, simulador de stock en tiempo real, slider de recomendados y reseñas de clientes.
* **Carrito de Compras Persistente:** Uso de Context API y `localStorage` para mantener los productos guardados tras recargar la página, con contador en el Header.
* **Sistema de Usuarios (Mock):** Flujo simulado de Login y vista de Perfil de solo lectura protegida.
* **Paginación:** Manejo de datos en el cliente para navegar entre páginas del catálogo.
* **UI/UX:** Maquetado 100% responsive (Mobile First), loaders de carga y "Empty States" (mensajes de "Sin resultados").

## 🛠️ Tecnologías y Herramientas

* **React (Vite):** Seleccionado por su rapidez y uso de estándares modernos.
* **Context API:** Para el manejo del estado global (Carrito y Autenticación).
* **CSS Puro / Variables CSS:** Para un maquetado ligero y control total sobre el responsive sin depender de librerías externas pesadas.

## 📂 Arquitectura del Proyecto

El proyecto sigue una estructura de "Separación por capas" para garantizar escalabilidad y mantenibilidad:

```text
src/
 ├── components/    # Componentes UI reutilizables (Header, ProductCard, Modals)
 ├── context/       # Estado global de la aplicación (CartContext, AuthContext)
 ├── hooks/         # Lógica de negocio separada de la vista (useProducts)
 ├── pages/         # Vistas principales (Home, ProductDetail, Login, Profile)
 ├── services/      # Lógica de conexión con APIs externas (FakeStore API)
 ├── App.jsx        # Orquestador de navegación y layout
 └── main.jsx       # Punto de entrada y Providers
```

## Instrucciones para correr el proyecto localmente

Para evaluar el código y correr el proyecto en tu entorno local, sigue estos pasos:

Clonar el repositorio:

```
git clone https://github.com/iamsteveosorio/ecommerce-pierce.git
```

Navegar al directorio del proyecto:

```
cd ecommerce-pierce
```

Instalar las dependencias:

```
npm install
```

Ejecutar el servidor de desarrollo:

```
npm run dev
```

Abrir en el navegador:

La aplicación estará disponible típicamente en ```http://localhost:5173```