---
applyTo: "frontend/src/**/*.{ts,tsx}"
---
- Componentes funcionales con hooks y TypeScript estricto.
- La URL de la API sale de `import.meta.env.VITE_API_URL`.
- Nunca pongas secretos en variables `VITE_*`: son públicas en el navegador.