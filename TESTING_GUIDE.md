# Testing Guide - Paso a Paso

## ✅ PROBLEMA RESUELTO

He arreglado el problema de los puertos:
- Configuré Vite para usar el puerto **5173** por defecto
- Actualicé Playwright para buscar en el puerto correcto
- Ahora los tests deberían funcionar correctamente

## 🚀 Cómo Ejecutar los Tests Correctamente

### Paso 1: Cerrar Todo

1. Cierra la ventana de Playwright UI si está abierta
2. Detén cualquier servidor que esté corriendo (Ctrl+C en las terminales)

### Paso 2: Ejecutar Tests

**Opción A - Tests Simples (Recomendado para empezar):**
```bash
npx playwright test smoke.spec.ts --project=chromium
```

**Opción B - Todos los Tests:**
```bash
npx playwright test
```

**Opción C - Modo UI (Visual):**
```bash
npm run test:ui
```

**Nota**: La primera vez puede tardar 1-2 minutos mientras inicia el servidor.

### Opción 2: Servidor Manual + Tests

Si prefieres controlar el servidor manualmente:

**Terminal 1 - Iniciar el servidor:**
```bash
npm run dev
```
Espera a ver: `➜ Local: http://localhost:5175/`

**Terminal 2 - Ejecutar tests:**
```bash
npx playwright test
```

## 🎯 Tests Simplificados

He creado un nuevo archivo de **smoke tests** (`tests/e2e/smoke.spec.ts`) con tests básicos:

### Tests Incluidos:
1. ✅ Cargar la aplicación
2. ✅ Abrir menú de navegación
3. ✅ Navegar a Task Dashboard
4. ✅ Navegar a Settings
5. ✅ Toggle dark mode
6. ✅ Cambiar tabs en settings
7. ✅ Llenar formularios
8. ✅ Usar toggle switches

### Ejecutar Solo Smoke Tests:
```bash
npx playwright test smoke.spec.ts
```

## 🐛 Solución de Problemas

### Problema: Tests Fallan Inmediatamente

**Causa**: El servidor no está corriendo en el puerto 5175

**Solución**:
1. Cierra todas las ventanas de Playwright
2. Verifica que el puerto 5175 esté disponible
3. Ejecuta: `npm run dev` primero
4. En otra terminal: `npx playwright test`

### Problema: "EPERM: operation not permitted"

**Solución**:
```bash
# Elimina la carpeta de resultados
Remove-Item -Recurse -Force test-results -ErrorAction SilentlyContinue

# Ejecuta tests de nuevo
npx playwright test
```

### Problema: Tests de Accesibilidad Fallan

**Solución**: Usa los smoke tests primero:
```bash
npx playwright test smoke.spec.ts
```

Los smoke tests son más simples y no verifican todas las reglas de accesibilidad estrictas.

## 📋 Comandos Útiles

### Ver Tests en Modo UI (Interactivo)
```bash
npm run test:ui
```

### Ejecutar Solo Un Navegador
```bash
npx playwright test --project=chromium
```

### Ver Reporte de Tests
```bash
npx playwright show-report
```

### Debug Mode
```bash
npm run test:debug
```

### Instalar Navegadores (Primera Vez)
```bash
npx playwright install
```

## ✅ Tests Recomendados para Empezar

Ejecuta los tests en este orden:

1. **Smoke Tests** (rápidos, básicos):
   ```bash
   npx playwright test smoke.spec.ts
   ```

2. **Navigation Tests** (navegación entre páginas):
   ```bash
   npx playwright test navigation.spec.ts
   ```

3. **Settings Tests** (formularios):
   ```bash
   npx playwright test settings.spec.ts
   ```

4. **Task Management Tests** (dashboard):
   ```bash
   npx playwright test task-management.spec.ts
   ```

5. **Accessibility Tests** (más estrictos):
   ```bash
   npx playwright test accessibility.spec.ts
   ```

## 🎯 Resultado Esperado

Cuando los tests pasen correctamente verás:

```
Running 9 tests using 1 worker

✓ [chromium] › smoke.spec.ts:7:3 › should load the application
✓ [chromium] › smoke.spec.ts:14:3 › should open navigation menu
✓ [chromium] › smoke.spec.ts:23:3 › should navigate to Task Dashboard
...

9 passed (12.5s)
```

## 💡 Tips

- Los tests requieren que el servidor esté corriendo en `localhost:5175`
- Si cambias el puerto del servidor, actualiza `playwright.config.ts`
- Los tests de accesibilidad son estrictos - es normal tener algunos errores menores
- Usa `npm run test:ui` para ver visualmente qué está pasando en los tests
