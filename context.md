# Contexto de la Aplicación para Agentes

## Descripción General
Esta aplicación móvil permite a los miembros de una casa gestionar de forma colaborativa las frutas y verduras almacenadas en el refrigerador. Cada usuario puede agregar, reservar o modificar la cantidad de alimentos disponibles, diferenciando entre comida para todos y comida apartada. La app está pensada para facilitar la organización y evitar desperdicios.

## Tecnologías y Arquitectura
- **React Native** (con Expo): Desarrollo multiplataforma para iOS y Android.
- **expo-router**: Navegación basada en archivos y rutas.
- **react-native-paper**: Componentes UI Material Design.
- **expo-blur**: Efectos de desenfoque compatibles con Android e iOS.
- **react-native-reanimated**: Animaciones fluidas y avanzadas.
- **Supabase**: Backend para autenticación y base de datos (PostgreSQL).
- **Context API**: Manejo de estado global (auth, frutas, snackbar).

## Estilo Visual
- Inspirado en el efecto "liquid glass" (vidrio líquido), con tarjetas y fondos translúcidos y desenfocados.
- Se utiliza **expo-blur** para lograr el efecto de desenfoque, asegurando compatibilidad tanto en Android como en iOS.
- No se usan librerías exclusivas de iOS como Expo GlassEffect.
- Paleta de colores moderna, con fondos claros y detalles en colores vibrantes.
- Animaciones suaves en FABs, tabs y transiciones.

## Estructura de Carpetas
- **contexts/**: Contextos globales (autenticación, frutas, snackbar).
- **components/**: Componentes reutilizables (Card, AddFruit, SnackBar, Background, etc.).
- **app/(tabs)/**: Pantallas principales (Home, Profile).
- **app/(auth)/**: Pantallas de autenticación (Login, Register).
- **utils/**: Funciones utilitarias (por ejemplo, para imágenes dinámicas).
- **api/**: Configuración del cliente Supabase.

## Funcionalidad Clave
- **Gestión de alimentos**: Agregar, editar y reservar frutas y verduras.
- **Control de cantidades**: Diferenciación entre comida para todos y comida apartada.
- **Autenticación**: Solo usuarios autenticados pueden interactuar con la app.
- **Notificaciones visuales**: Snackbars/toasts para mensajes de éxito, error, etc.
- **Imágenes dinámicas**: Visualización de imágenes según el nombre del alimento.
- **Animaciones y UI moderna**: Animaciones en FABs, tabs y otros elementos visuales.
- **Blur y diseño visual**: Efectos de desenfoque en tarjetas y fondos, compatibles con Android.

## Consideraciones para Agentes
- El diseño y los efectos visuales deben ser compatibles con Android e iOS.
- No usar librerías exclusivas de iOS para efectos de vidrio líquido.
- Mantener la experiencia visual "liquid glass" usando expo-blur y estilos personalizados.
- Seguir la arquitectura de Context API para manejo de estado global.
- Respetar la estructura de carpetas y la separación de responsabilidades.

---

Este archivo sirve como referencia rápida para agentes que necesiten comprender el contexto, la arquitectura y las decisiones de diseño de la aplicación.