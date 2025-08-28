# 💻 Frontend | Examen Final de Carrera
# 🎓 Frontend – Sistema de Gestión de Renta de Carros

## 📖 Descripción  
Este repositorio contiene el **frontend en React** del Sistema de Gestión de Renta de Carros.  
La aplicación ofrece una interfaz web intuitiva para que los usuarios puedan autenticarse y gestionar la información del sistema.  

El frontend se comunica con el backend mediante una API REST para ejecutar operaciones CRUD y validar credenciales de usuario.  

---

## 🚀 Tecnologías utilizadas  
- **React.js** – Biblioteca principal para la construcción de interfaces.  
- **React Router DOM** – Manejo de rutas y navegación.  
- **React Hook Form** – Gestión eficiente de formularios.  
- **Axios** – Cliente HTTP para la API backend.  
- **TailwindCSS** – Estilos responsivos.  
- **React Toastify** – Notificaciones.  
- **Vite** – Entorno de desarrollo rápido.  

---

## 📂 Estructura del proyecto  
```bash
frontend-webapp-main/
│── public/                # Archivos estáticos
│── src/
│   ├── components/        # Componentes reutilizables
│   ├── pages/             # Páginas principales del sistema
│   ├── routes/            # Configuración de rutas
│   ├── services/          # Consumo de la API backend
│   ├── context/           # Contexto global (ej. autenticación)
│   └── App.jsx            # Componente principal
│── package.json           # Dependencias y scripts
│── vite.config.js         # Configuración de Vite
```

---

## 📦 Instalación y ejecución  

1. **Clonar el repositorio (ejemplo)**    
   ```bash
   git clone https://github.com/CristianTambaco/frontend-car-rental-ms.git
   cd frontend-car-rental-ms
   ```

2. **Instalar dependencias**  
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**  
   Crear un archivo `.env` en la raíz del proyecto.  
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```

4. **Ejecutar en modo desarrollo**  
   ```bash
   npm run dev
   ```

5. **Construir para producción** 
   ```bash
   npm run build
   ```

---

## 🧩 Módulos del sistema  

### 🔹 Login  
- Permite a los usuarios autenticarse  
- Gestiona la sesión para acceder a los módulos internos  

### 🔹 Clientes  
- CRUD de clientes  
- Gestión de datos personales y de contacto  

### 🔹 Vehículos  
- CRUD de vehículos  
- Consulta disponibilidad y características  

### 🔹 Reservas  
- Registro de reservas de vehículos  
- Asociación de clientes con vehículos  
- Consulta y gestión de reservas activas  

---

## 👥 Autores  
- Jhonny Villanueva
- Cristian Tambaco 
