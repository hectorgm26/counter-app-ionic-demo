# 🔢 Contador Ionic + Angular

Mi primer proyecto con **Ionic 8** y **Angular** - Una aplicación simple de contador con persistencia de datos.

## 📱 Descripción

Aplicación móvil de contador que permite incrementar y decrementar un valor numérico con los siguientes límites:
- **Mínimo:** 0
- **Máximo:** 9999

El valor del contador se guarda automáticamente en el almacenamiento local del dispositivo usando **Capacitor Preferences**, por lo que se mantiene incluso después de cerrar la app.

## 🚀 Tecnologías

- **Ionic 8** - Framework para desarrollo móvil híbrido
- **Angular** - Framework web (standalone components)
- **Capacitor** - Para funcionalidades nativas
- **TypeScript** - Lenguaje de programación

## 📦 Plugins de Capacitor

- `@capacitor/preferences` - Almacenamiento local persistente
- `@capacitor/assets` - Generación de iconos para plataformas

## ⚙️ Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>

# Instalar dependencias
npm install

# Añadir plataformas (si es necesario)
npx cap add android
npx cap add ios
```

## 🎨 Generación de Iconos

Para generar los iconos de la aplicación para cada plataforma, usa los siguientes comandos:

```bash
# Android
npm run generate-icons-android

# iOS
npm run generate-icons-ios

# PWA
npm run generate-icons-pwa
```

> **Nota:** Los assets deben estar en la carpeta `resources/` en la raíz del proyecto.

## 🏃‍♂️ Ejecución

### En el navegador
```bash
ionic serve
```

### En dispositivo Android
```bash
ionic cap run android
```

### En dispositivo iOS
```bash
ionic cap run ios
```

## 📂 Estructura del Proyecto

```
src/
├── app/
│   ├── home/
│   │   ├── home.page.ts         # Lógica del contador
│   │   ├── home.page.html       # Interfaz del contador
│   │   └── home.page.scss       # Estilos
│   └── app.component.ts         # Componente raíz
└── ...
```

## 🔑 Características Principales

### 1. Persistencia de Datos
Utiliza `@capacitor/preferences` para guardar el valor del contador:

```typescript
// Guardar valor
await Preferences.set({
  key: 'ddr_key_number',
  value: this.num.toString()
});

// Recuperar valor
const value = await Preferences.get({ key: 'ddr_key_number' });
```

### 2. Validación de Datos
- Verifica que el valor recuperado sea un número válido
- Valida que esté dentro del rango permitido (0-9999)
- Corrige automáticamente valores inválidos

### 3. Iconos de Ionicons
Uso de iconos personalizados mediante la función `addIcons` y se buscan en **https://ionic.io/ionicons**:

```typescript
import { addIcons } from 'ionicons';
import { caretUpOutline, caretDownOutline } from 'ionicons/icons';

addIcons({
  caretUpOutline,
  caretDownOutline,
});
```

### 4. Componentes Standalone
Utiliza la nueva sintaxis de Angular con componentes standalone:

```typescript
@Component({
  selector: 'app-home',
  imports: [IonButton, IonHeader, IonContent, IonFooter, IonIcon],
  // ...
})
```

## 💡 Aprendizajes Clave

- ✅ Configuración inicial de un proyecto Ionic con Angular
- ✅ Uso de componentes standalone de Ionic
- ✅ Implementación de Capacitor Preferences para almacenamiento local
- ✅ Integración de Ionicons
- ✅ Generación de assets para múltiples plataformas
- ✅ Ciclo de vida de componentes Ionic (`ionViewWillEnter`)

## 🎯 Próximos Pasos

Este es un proyecto de práctica introductoria. Posibles mejoras:

- [ ] Añadir botón de reset
- [ ] Implementar historial de cambios
- [ ] Agregar animaciones
- [ ] Soporte para temas claro/oscuro
- [ ] Múltiples contadores

## 📝 Notas de Desarrollo

- El operador `+` convierte string a number: `const num = +stringValue`
- `Preferences.set()` es una operación asíncrona pero no requiere `await` si no necesitas esperar su resultado
- Los valores en Preferences deben guardarse como strings

## 📄 Licencia

Este es un proyecto de práctica personal con fines educativos.

---

⭐ **Mi primer proyecto con Ionic** - Aprendiendo desarrollo móvil híbrido
