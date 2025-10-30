# 🎮 Tic-Tac-Toe (React + Vite)

Proyecto del curso **Desarrollo de Software 2025** — implementación completa del clásico *Ta-Te-Ti*, con arquitectura organizada y estructura **Screaming Architecture**.

---

## 🚀 Tecnologías utilizadas

- ⚛️ **React** (componentes funcionales)
- ⚡ **Vite** (entorno de desarrollo rápido)
- 💅 **CSS** para el diseño base
- 🎉 **canvas-confetti** para efectos de victoria

---

## 🧩 Estructura del proyecto

```plaintext
src/
├── app/
│   └── App.jsx                # Punto principal de la aplicación
├── game/
│   ├── constants.js           # Constantes del juego (turnos y combinaciones ganadoras)
│   ├── domain/                # Lógica pura del juego
│   │   ├── board.js
│   │   └── game.js
│   └── ui/                    # Componentes visuales del juego
│       ├── Board.jsx
│       ├── Square.jsx
│       ├── TurnIndicator.jsx
│       └── WinnerModal.jsx
├── ui/
│   └── ResetButton.jsx        # Componente de reinicio general
├── index.css
└── main.jsx
