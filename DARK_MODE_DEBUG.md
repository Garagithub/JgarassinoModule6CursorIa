# Dark Mode Debugging Guide

## ¿Cómo Verificar si el Dark Mode Está Funcionando?

### Paso 1: Abrir DevTools del Navegador

1. En tu navegador, presiona `F12` o `Ctrl+Shift+I` (Windows) / `Cmd+Option+I` (Mac)
2. Ve a la pestaña "Console"

### Paso 2: Verificar si la Clase 'dark' se Aplica

En la consola del navegador, ejecuta este comando:

```javascript
document.documentElement.classList.contains('dark')
```

**Resultado esperado:**
- `true` → Dark mode está activado
- `false` → Dark mode está desactivado

### Paso 3: Verificar el localStorage

En la consola, ejecuta:

```javascript
localStorage.getItem('darkMode')
```

**Resultado esperado:**
- `"true"` → Dark mode guardado como activado
- `"false"` → Dark mode guardado como desactivado  
- `null` → No hay preferencia guardada (usará preferencia del sistema)

### Paso 4: Inspeccionar el Elemento HTML

1. En DevTools, ve a la pestaña "Elements" o "Inspector"
2. Busca el elemento `<html>` (primera línea)
3. Verifica si tiene la clase `dark`:

```html
<!-- Con dark mode activado -->
<html lang="en" class="h-full dark">

<!-- Sin dark mode -->
<html lang="en" class="h-full">
```

### Paso 5: Verificar el Context Provider

En la consola, ejecuta:

```javascript
// Esto debería mostrar true si el DarkModeProvider está montado
!!document.querySelector('#root')
```

### Paso 6: Forzar Dark Mode Manualmente

Si quieres forzar el dark mode para probar:

```javascript
// Activar dark mode manualmente
document.documentElement.classList.add('dark');
localStorage.setItem('darkMode', 'true');

// Desactivar dark mode manualmente
document.documentElement.classList.remove('dark');
localStorage.setItem('darkMode', 'false');
```

## Problemas Comunes y Soluciones

### Problema 1: La clase 'dark' NO se agrega al HTML

**Causa:** El Context Provider no está funcionando

**Solución:**
1. Verificar que App.tsx tenga el DarkModeProvider
2. Verificar que no haya errores en la consola
3. Recargar la página completamente (Ctrl+F5)

### Problema 2: La clase 'dark' SÍ está, pero no se ve oscuro

**Causa:** Los componentes tienen fondos fijos sin dark mode

**Solución:**
1. Buscar elementos con `bg-white` que no tengan `dark:bg-gray-800`
2. Buscar elementos con `bg-gray-50` que no tengan `dark:bg-gray-900`

### Problema 3: Solo parte de la página se oscurece

**Causa:** Fondos anidados que sobrescriben el fondo principal

**Verificar en DevTools:**
1. Inspeccionar el elemento que NO se oscurece
2. Buscar en sus clases CSS si tiene `bg-white` o `bg-gray-XX`
3. Verificar si tiene el correspondiente `dark:bg-gray-XX`

### Problema 4: El toggle no hace nada

**Causa:** El evento onClick no está conectado correctamente

**Solución:**
```javascript
// En la consola, buscar el botón
const darkModeButton = document.querySelector('[aria-label*="dark mode"]');
console.log(darkModeButton);

// Intentar hacer clic programáticamente
darkModeButton?.click();
```

## Comando de Depuración Completo

Ejecuta este script en la consola del navegador para ver el estado completo:

```javascript
console.log('=== DARK MODE DEBUG INFO ===');
console.log('HTML has dark class:', document.documentElement.classList.contains('dark'));
console.log('localStorage value:', localStorage.getItem('darkMode'));
console.log('HTML classes:', document.documentElement.className);
console.log('System prefers dark:', window.matchMedia('(prefers-color-scheme: dark)').matches);
console.log('DarkMode button:', document.querySelector('[aria-label*="dark mode"]'));
console.log('MainApp root:', document.querySelector('#root > div'));
console.log('Root classes:', document.querySelector('#root > div')?.className);
```

## Si Todo Falla

1. **Limpiar caché y localStorage:**
```javascript
localStorage.clear();
location.reload();
```

2. **Verificar que Tailwind CSS esté cargado:**
```javascript
// Debería mostrar estilos de Tailwind
const styles = window.getComputedStyle(document.body);
console.log('Body bg color:', styles.backgroundColor);
```

3. **Verificar errores de React:**
- Buscar errores rojos en la consola
- Verificar que no haya "Warning: Cannot update..." errors

## Estructura Esperada del DOM

```html
<html class="h-full dark">
  <body class="h-full">
    <div id="root" class="h-full">
      <div class="relative min-h-screen bg-gray-50 dark:bg-gray-900">
        <!-- MainApp -->
        <div class="min-h-screen">
          <!-- TeamDashboard o cualquier otra página -->
        </div>
      </div>
    </div>
  </body>
</html>
```

## Información de Versiones

- React: 18+
- Tailwind CSS: v4
- Vite: 7.3.1

## Siguiente Paso

Después de ejecutar estos comandos, copia TODOS los resultados de la consola y repórtalos para continuar con la depuración.
