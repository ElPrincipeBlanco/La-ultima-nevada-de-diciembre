# La última nevada de diciembre

**Experiencia web cinematográfica de fantasía invernal y Navidad**  
Duración aproximada: **5:50 minutos**  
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

2. Abre `index.html` en un navegador moderno (Chrome, Firefox, Edge o Safari).

   Recomendado servir con un servidor local:
   ```bash
   npx serve .
   # o
   python -m http.server 8000
   ```

3. Haz clic en **Comenzar**.

---

## Controles

| Control              | Acción                              |
|----------------------|-------------------------------------|
| Espacio / botón      | Pausar / Reanudar                   |
| Barra de progreso    | Saltar a cualquier momento          |
| Icono de sonido      | Activar / silenciar                 |
| Reiniciar            | Volver al inicio                    |
| Pantalla completa    | Alternar modo pantalla completa     |

Los controles se ocultan durante la reproducción y reaparecen al mover el ratón o tocar la pantalla.

---

## Estado actual (28 dic 2026)

### Implementado y funcional

- [x] Estructura del proyecto + LICENSE + README
- [x] Portada con nieve procedural
- [x] Motor de timeline maestro (~350 s)
- [x] Las **8 escenas** con fondos, siluetas de estación, ventanas, estrellas de papel y de cristal
- [x] Sistema de **nieve en múltiples profundidades** (semilla fija, reproducible)
- [x] **Subtítulos sincronizados** (narración + diálogos) de todo el guion
- [x] Controles: play/pausa, seek, reinicio, sonido, pantalla completa
- [x] Responsive básico + `prefers-reduced-motion`
- [x] Transiciones de escena y elementos narrativos clave (estrella de papel, estrellas de cristal con grieta, estación reconocible)

### Pendiente / en refinamiento

- [ ] Personajes animados con continuidad visual (actualmente se sugieren mediante siluetas y composición)
- [ ] Audio real (música instrumental + narración hablada). El sistema está preparado; se pueden colocar archivos en `assets/audio/`
- [ ] Partículas y bloom más elaborados en momentos clave
- [ ] Más detalle en capas de fondo (bosque, lago, ciudad)
- [ ] Pruebas de rendimiento en dispositivos modestos

---

## Estructura actual

```
├── index.html
├── README.md
├── LICENSE
├── .gitignore
├── styles/
│   └── main.css
├── src/
│   ├── main.js          ← motor principal
│   ├── timeline.js      ← escenas + subtítulos
│   └── particles.js     ← nieve y destellos
└── assets/
    └── audio/           ← (preparado para narración/música)
```

---

## Licencia

MIT — ver [LICENSE](LICENSE).

---

**Repositorio oficial:** https://github.com/ElPrincipeBlanco/La-ultima-nevada-de-diciembre
