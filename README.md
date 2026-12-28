# La última nevada de diciembre

**Experiencia web cinematográfica de fantasía invernal y Navidad**  
Duración aproximada: **5:50 – 6:00 minutos**  
Idioma: Español

Una historia de dos personas separadas por la distancia, unidas por cartas, dos estrellas de cristal y una antigua estación de tren donde el destino vuelve a cruzar sus caminos.

> *Hay historias que todavía esperan su siguiente página.*

---

## Cómo ejecutar

1. Clona el repositorio:
   ```bash
   git clone https://github.com/ElPrincipeBlanco/La-ultima-nevada-de-diciembre.git
   cd La-ultima-nevada-de-diciembre
   ```

2. Abre `index.html` en un navegador moderno (Chrome, Firefox, Edge o Safari recomendados).

   Para evitar posibles restricciones de módulos o CORS se recomienda servir con un servidor local:
   ```bash
   npx serve .
   # o
   python -m http.server 8000
   ```

3. Haz clic en **Comenzar**. El audio se activa únicamente tras la interacción del usuario.

---

## Controles

| Control              | Acción                              |
|----------------------|-------------------------------------|
| Espacio / botón      | Pausar / Reanudar                   |
| Barra de progreso    | Saltar a cualquier momento          |
| Icono de sonido      | Activar / silenciar                 |
| Reiniciar            | Volver al inicio                    |
| Pantalla completa    | Alternar modo pantalla completa     |

Los controles se ocultan parcialmente durante la reproducción y reaparecen al mover el ratón o tocar la pantalla.

---

## Estructura del proyecto

```
La-ultima-nevada-de-diciembre/
├── index.html
├── README.md
├── LICENSE
├── .gitignore
├── styles/
│   └── main.css
├── src/
│   ├── main.js
│   ├── timeline.js
│   ├── scene-manager.js
│   ├── camera.js
│   ├── particles.js
│   ├── audio-manager.js
│   ├── subtitles.js
│   └── scenes/
│       ├── scene1.js … scene8.js
├── assets/
│   ├── audio/          (narración y música)
│   ├── images/
│   └── fonts/
├── docs/
└── tests/
```

---

## Estado actual del desarrollo

El proyecto se construye de forma incremental directamente en este repositorio.

- [x] Estructura base y documentación
- [ ] Motor de timeline, partículas de nieve y sistema de subtítulos
- [ ] Las 8 escenas con narración y diálogos sincronizados
- [ ] Controles de reproducción y adaptación móvil
- [ ] Audio (música temporal + preparación para narración real)
- [ ] Refinamiento visual y continuidad de personajes/objetos

---

## Licencia

MIT — ver archivo [LICENSE](LICENSE).
