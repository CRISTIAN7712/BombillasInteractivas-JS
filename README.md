# 💡 Bombillas Interactivas

Un simulador de tablero LED dinámico desarrollado con tecnologías web estándar. Este proyecto permite la interacción táctil con bombillas individuales, la generación de mensajes desplazables personalizados y modos de animación automática con control de velocidad y color en tiempo real.

---

## 🚀 Características Principales

- **Matriz LED de 8x40**: Un tablero compuesto por 320 bombillas interactivas que responden individualmente al clic.  
- **Mensajes Personalizables**: Sistema de renderizado que convierte caracteres en patrones de puntos LED utilizando un diccionario de matrices binarias.  
- **Modo Fiesta 🎉**: Animación que activa ciclos cromáticos aleatorios en todo el tablero.  
- **Control de Parámetros**:
  - **Selector de Color**: Permite cambiar el color del texto LED en tiempo real.  
  - **Slider de Velocidad**: Ajusta la frecuencia de actualización del desplazamiento entre 30ms y 400ms.  
- **Gestión Dinámica de Frases**: Sistema para añadir múltiples campos de texto y concatenarlos en un solo mensaje.  

---

## 📸 Vista Previa

### Estado Inicial
El tablero presenta una estética "dark mode" con todas las bombillas apagadas al iniciar.  

![Tablero Apagado](./resources/doc/tablero_apagado.png)

### Renderizado de Texto
Visualización de mensajes en la matriz utilizando el algoritmo de desplazamiento de patrones.  

![Frase LED](./resources/doc/frase.png)

### Personalización en Tiempo Real
Interfaz para la selección de colores y ajuste de la velocidad de desplazamiento.  

![Selector de Color](./resources/doc/color.png)

### Animación Avanzada
El **Modo Fiesta** activa una explosión de colores aleatorios por toda la rejilla.  

![Modo Fiesta](./resources/doc/modo_fiesta.png)

---

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica y controles de formulario.  
- **CSS3**: Diseño de la matriz mediante **Grid Layout** y efectos de iluminación con `radial-gradient`.  
- **JavaScript (Vanilla)**:
  - Lógica de procesamiento de caracteres y generación de patrones.  
  - Manejo de asincronía para animaciones fluidas.  
  - Manipulación dinámica del DOM para la gestión de múltiples entradas de texto.  

---

## 📖 Diccionario de Caracteres

El sistema utiliza un objeto literal en JavaScript donde cada carácter está mapeado a un arreglo de 7 cadenas binarias (representando una cuadrícula de 5x7 puntos).  

### Ejemplo de la lógica de renderizado para la letra `"A"`:

```javascript
A: [
    "01110", // Fila 1
    "10001", // Fila 2
    "10001", // Fila 3
    "11111", // Fila 4 (Travesaño)
    "10001", // Fila 5
    "10001", // Fila 6
    "10001"  // Fila 7
]
```

Este diseño permite que el algoritmo `generarPatron()` recorra cada letra del mensaje, extraiga su matriz y construya una **"tira" de bits** que se desplaza horizontalmente por el tablero.

---

## 🎮 Instrucciones de Uso

### 🔘 Interacción Manual
Haz clic en cualquier bombilla para encenderla con un color aleatorio o apagarla.

### ✍️ Configurar Mensaje

1. Escribe tu texto en el campo principal.  
2. Usa el botón ➕ **Agregar Frase** para añadir más segmentos al mensaje de forma dinámica.  
3. Presiona **Mostrar Todo en LED** para iniciar el desplazamiento.  

### 🎨 Personalizar

- Ajusta el slider de **Velocidad** para cambiar el ritmo del scroll (en milisegundos).  
- Cambia el **Color del texto** para actualizar la apariencia visual al instante sin reiniciar la animación.  

### ⏹️ Control de Flujo

- **Detener**: Pausa cualquier animación o desplazamiento activo.  
- **Apagar todo**: Limpia el tablero por completo y resetea los estados de las bombillas.  

---

## 📄 Licencia

Este proyecto se distribuye bajo una **Licencia Educativa**. Está diseñado exclusivamente con fines pedagógicos para la enseñanza de:

- Lógica de programación y algoritmos de recorrido.  
- Manipulación avanzada del DOM.  
- Manejo de arreglos y estructuras de datos en JavaScript.  

Se permite su uso, modificación y distribución siempre que se mantenga el objetivo educativo y se reconozca la autoría original.

---

## 👤 Autor

Desarrollado por un **Trainer en Desarrollo de Software**

**Enfoque:** Educación técnica y creación de materiales didácticos para estudiantes de programación.  
**Especialidad:** Full Stack Development con énfasis en JavaScript, Java y arquitectura de software.  
**Propósito:** Facilitar la comprensión de conceptos abstractos mediante herramientas visuales e interactivas.

---

<p align="center">
  <img width="300" src="https://i.imgur.com/YYf2LgH.png" alt="Logo del autor">
</p>

---
<p align="center">
  2026
</p>