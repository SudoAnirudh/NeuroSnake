# 🐍 NeuroSnake

**NeuroSnake** is a futuristic, cyberpunk-themed reimagining of the classic Snake game, infused with AI elements and a terminal-inspired aesthetic. Navigate through a high-entropy neural landscape, evolve your system, and outmaneuver an adversarial AI.

![NeuroSnake Preview](https://via.placeholder.com/800x450?text=NeuroSnake+Game+Interface) *<!-- Replace with a real screenshot if available -->*

## 🚀 The Concept

In a world of decaying data and rising entropy, you control a **Neural Link** (the Snake). Your objective is to stabilize the system by consuming **Data Nodes** while avoiding collision with your own tail or the **Adversarial AI (A_X_09)**.

### Key Features

- **Adversarial AI**: You're not alone. A_X_09 tracks data nodes and competes with you for resources.
- **System Entropy**: Time is against you. Your synchronization level (HP) decays over time. Consume nodes to restore stability.
- **Neural Evolution**: Gain data to increase your **Training Level**, which affects the speed and complexity of the simulation.
- **CRT Terminal UI**: A vintage digital aesthetic featuring scanlines, CRT flicker, and a glitchy high-contrast interface.
- **Neural Link Overlay**: Activate a specialized AI overlay to visualize data pathways across the grid.

## 🛠️ Technology Stack

- **Framework**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Custom CSS (Vanilla) with CRT/Cyberpunk post-processing effects.

## 🎮 How to Play

1.  **Navigate**: Use the **Arrow Keys** to control your Neural Link.
2.  **Consume**: Collect the **Yellow Data Nodes** to score points and reduce entropy.
3.  **Avoid**: Don't hit the walls (wrap-around is active!), your own tail, or the **Red Adversary**.
4.  **Pause**: Press **Space** to halt the simulation.
5.  **Toggle AI Link**: Use the `LINK_AI` button to toggle the visual simulation grid.

## 🛠️ Installation & Setup

Ensure you have [Node.js](https://nodejs.org/) installed on your system.

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/NeuroSnake.git
    cd NeuroSnake
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Build for production**:
    ```bash
    npm run build
    ```

## 📜 License

This project is licensed under the MIT License.

---

*“Maintaining sync... Data acquisition in progress... Avoid the adversary.”*
