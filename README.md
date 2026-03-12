# 🛒 Pierce E-commerce - Prueba Técnica Frontend

[cite_start]Aplicación frontend de un e-commerce desarrollada como parte de la prueba técnica para **Pierce**[cite: 1, 2]. [cite_start]El proyecto se enfoca en la calidad del código, performance, arquitectura escalable y una excelente experiencia de usuario (UX)[cite: 4].

## 🚀 Características Principales

Se han implementado todos los requisitos funcionales y técnicos solicitados, además de los "Plus" valorados:

* [cite_start]**Catálogo de Productos:** Integración con *FakeStore API* [cite: 12] [cite_start]simulando cucardas de descuento[cite: 22].
* [cite_start]**Vista Rápida (Quick View):** Modal interactivo sin recargar la página para ver detalles rápidos del producto y agregar al carrito [cite: 27-35].
* [cite_start]**Filtros y Búsqueda Combinada:** Búsqueda por nombre desde el Header [cite: 40, 42] [cite_start]y filtro por rango de precio[cite: 41].
* [cite_start]**Detalle de Producto Completo:** Información detallada, simulador de stock en tiempo real, slider de recomendados y reseñas de clientes [cite: 43-60].
* [cite_start]**Carrito de Compras Persistente:** Uso de Context API y `localStorage` para mantener los productos guardados tras recargar la página, con contador en el Header [cite: 64-67].
* [cite_start]**Sistema de Usuarios (Mock):** Flujo simulado de Login y vista de Perfil de solo lectura protegida [cite: 61-63].
* [cite_start]**Paginación:** Manejo de datos en el cliente para navegar entre páginas del catálogo[cite: 36, 37].
* [cite_start]**UI/UX:** Maquetado 100% responsive (Mobile First) [cite: 70][cite_start], loaders de carga y "Empty States" (mensajes de "Sin resultados")[cite: 93, 94].

## 🛠️ Tecnologías y Herramientas

* [cite_start]**React (Vite):** Seleccionado por su rapidez y uso de estándares modernos[cite: 69, 74].
* **Context API:** Para el manejo del estado global (Carrito y Autenticación).
* **CSS Puro / Variables CSS:** Para un maquetado ligero y control total sobre el responsive sin depender de librerías externas pesadas.

## 📂 Arquitectura del Proyecto

[cite_start]El proyecto sigue una estructura de "Separación por capas" para garantizar escalabilidad y mantenibilidad[cite: 79]:

```text
src/
 ├── components/    # Componentes UI reutilizables (Header, ProductCard, Modals)
 ├── context/       # Estado global de la aplicación (CartContext, AuthContext)
 ├── hooks/         # Lógica de negocio separada de la vista (useProducts)
 ├── pages/         # Vistas principales (Home, ProductDetail, Login, Profile)
 ├── services/      # Lógica de conexión con APIs externas (FakeStore API)
 ├── App.jsx        # Orquestador de navegación y layout
 └── main.jsx       # Punto de entrada y Providers