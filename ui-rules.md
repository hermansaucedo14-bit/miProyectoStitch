# Directivas de Migración: HTML (Stitch) a Vue 3 (TypeScript) + Motion

## 1. Tecnologías Obligatorias
- **Framework:** Vue 3 con Composición API (`<script setup lang="ts">`).
- **Tipado:** Usar TypeScript estricto para las propiedades (props) y eventos (emits).
- **Animaciones:** Biblioteca `@motion-vue` para cualquier transición o estado dinámico.

## 2. Lógica de Estructuración
- El código HTML plano proveniente de Stitch debe ser fragmentado en componentes de Vue limpios y reutilizables dentro de `src/components/`.
- Mantener las clases CSS o Tailwind que traiga el diseño original de Stitch. Si hay CSS nativo, añadirlo dentro de `<style scoped>`.

## 3. Reglas de Animación con Motion
- Cada vez que un componente se monte, debe tener una animación de entrada fluida (ej: `initial="{ opacity: 0, y: 20 }" animate="{ opacity: 1, y: 0 }"`).
- Si hay elementos dinámicos que aparecen y desaparecen de la pantalla, envolverlos siempre en `<AnimatePresence>` utilizando el componente `<Motion>`.
- Las transiciones deben ser elegantes: usar `ease: "easeInOut"` con una duración por defecto de `0.4` segundos.