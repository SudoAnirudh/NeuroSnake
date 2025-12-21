import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Terminal, Cpu, Database, Activity, Shield, Zap, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GRID_SIZE = 25;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_ENEMY = [{ x: 20, y: 20 }, { x: 20, y: 21 }];

function App() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [enemy, setEnemy] = useState(INITIAL_ENEMY);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [trainingLevel, setTrainingLevel] = useState(1);
  const [entropy, setEntropy] = useState(0);
  const [aiLinkActive, setAiLinkActive] = useState(false);
  const [logs, setLogs] = useState(['> INITIALIZING NEURAL LINK...', '> SYSTEM READY.']);

  const gameLoopRef = useRef();
  const lastUpdateRef = useRef(0);
  const speed = Math.max(50, 150 - (trainingLevel * 5));

  const addLog = (msg) => {
    setLogs(prev => [msg, ...prev].slice(0, 5));
  };

  const generateFood = useCallback((currentSnake, currentEnemy) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      const onSnake = currentSnake.some(seg => seg.x === newFood.x && seg.y === newFood.y);
      const onEnemy = currentEnemy.some(seg => seg.x === newFood.x && seg.y === newFood.y);
      if (!onSnake && !onEnemy) break;
    }
    return newFood;
  }, []);

  const moveEnemy = (currentEnemy, target, currentSnake) => {
    // Simple AI: Move towards target (food or player head)
    const head = currentEnemy[0];
    const dx = target.x - head.x;
    const dy = target.y - head.y;

    let nextDir = { x: 0, y: 0 };
    if (Math.abs(dx) > Math.abs(dy)) {
      nextDir.x = dx > 0 ? 1 : -1;
    } else {
      nextDir.y = dy > 0 ? 1 : -1;
    }

    const newHead = {
      x: (head.x + nextDir.x + GRID_SIZE) % GRID_SIZE,
      y: (head.y + nextDir.y + GRID_SIZE) % GRID_SIZE
    };

    const newEnemy = [newHead, ...currentEnemy.slice(0, -1)];
    return newEnemy;
  };

  const handleKeyDown = useCallback((e) => {
    switch (e.key) {
      case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
      case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
      case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
      case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
      case ' ': setIsPaused(p => !p); break;
    }
  }, [direction]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const update = useCallback((time) => {
    if (isPaused || isGameOver) return;

    if (time - lastUpdateRef.current > speed) {
      lastUpdateRef.current = time;

      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
          y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE
        };

        // Collision Check
        if (prevSnake.some(seg => seg.x === newHead.x && seg.y === newHead.y)) {
          setIsGameOver(true);
          addLog('> FATAL ERROR: NEURAL COLLISION DETECTED');
          return prevSnake;
        }

        // Enemy Collision
        if (enemy.some(seg => seg.x === newHead.x && seg.y === newHead.y)) {
          setIsGameOver(true);
          addLog('> FATAL ERROR: ADVERSARIAL INTERFERENCE');
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Eat Food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setEntropy(prev => Math.max(0, prev - 15));
          setFood(generateFood(newSnake, enemy));
          addLog(`> NODE CONSUMED. DATA GAIN: +10`);
          if ((score + 10) % 50 === 0) {
            setTrainingLevel(l => l + 1);
            addLog(`> EVOLUTION COMPLETE. LEVEL ${trainingLevel + 1}`);
          }
        } else {
          newSnake.pop();
          setEntropy(prev => {
            const next = prev + 0.2;
            if (next >= 100) {
              setIsGameOver(true);
              addLog('> FATAL ERROR: SYSTEM ENTROPY CRITICAL');
            }
            return next;
          });
        }

        return newSnake;
      });

      setEnemy(prevEnemy => moveEnemy(prevEnemy, food, snake));
    }

    gameLoopRef.current = requestAnimationFrame(update);
  }, [direction, food, isPaused, isGameOver, speed, enemy, score, trainingLevel, generateFood, snake]);

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(gameLoopRef.current);
  }, [update]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setEnemy(INITIAL_ENEMY);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setEntropy(0);
    setTrainingLevel(1);
    setLogs(['> REBOOTING SYSTEM...', '> LINK ESTABLISHED.']);
  };

  return (
    <div className="crt-container">
      <div className="scanline"></div>
      
      <div className="game-layout">
        {/* Left Panel: Stats */}
        <div className="panel">
          <div className="terminal-header">
            <div className="terminal-title">NEURAL_INTERFACE</div>
          </div>
          
          <div className="stat-item">
            <span className="stat-label"><Activity size={12} className="inline mr-1"/> SYSTEM_HP</span>
            <div style={{ width: '100%', height: '10px', background: '#222', border: '1px solid #444' }}>
              <div style={{ width: `${100 - entropy}%`, height: '100%', background: entropy > 80 ? 'var(--enemy-color)' : 'var(--accent-color)', transition: 'width 0.3s' }}></div>
            </div>
            <span className="stat-value" style={{ fontSize: '0.6rem' }}>{Math.floor(100 - entropy)}% SYNC</span>
          </div>

          <div className="stat-item">
            <span className="stat-label"><Cpu size={12} className="inline mr-1"/> CORE_LOAD</span>
            <span className="stat-value">LVL {trainingLevel}</span>
          </div>

          <div className="stat-item">
            <span className="stat-label"><Database size={12} className="inline mr-1"/> DATA_CACHE</span>
            <span className="stat-value">{score.toString().padStart(6, '0')}</span>
          </div>

          <div className="stat-item">
            <span className="stat-label"><Shield size={12} className="inline mr-1"/> ADVERSARY_ID</span>
            <span className="stat-value" style={{ color: 'var(--enemy-color)' }}>A_X_09</span>
          </div>

          <button onClick={() => setAiLinkActive(!aiLinkActive)} className={aiLinkActive ? 'glitch-text' : ''}>
            {aiLinkActive ? 'UNLINK_AI' : 'LINK_AI'}
          </button>
        </div>

        {/* Center: Main Game Screen */}
        <div className="main-screen">
          <AnimatePresence>
            {(isGameOver || isPaused) && (
              <motion.div 
                className="overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {isGameOver ? (
                  <>
                    <h2 className="glitch-text">SYSTEM FAILURE</h2>
                    <p style={{ fontFamily: 'Press Start 2P', fontSize: '0.8rem' }}>EVALUATION: {score > highScore ? 'NEW RECORD' : 'INSUFFICIENT'}</p>
                    <button onClick={resetGame}>RESTART_CORE</button>
                  </>
                ) : (
                  <>
                    <h2 style={{ color: 'var(--accent-color)' }}>PAUSED</h2>
                    <p style={{ fontSize: '0.7rem' }}>PRESS SPACE TO RESUME</p>
                    <button onClick={() => setIsPaused(false)}>RESUME</button>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div 
            className="grid" 
            style={{ 
              gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
              gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
              width: '600px',
              height: '600px'
            }}
          >
            {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
              const x = i % GRID_SIZE;
              const y = Math.floor(i / GRID_SIZE);
              
              const isSnake = snake.some(s => s.x === x && s.y === y);
              const isSnakeHead = snake[0].x === x && snake[0].y === y;
              const isFood = food.x === x && food.y === y;
              const isEnemy = enemy.some(e => e.x === x && e.y === y);

              let cellClass = "cell";
              if (isSnakeHead) cellClass += " snake-head";
              else if (isSnake) cellClass += " snake";
              if (isFood) cellClass += " food";
              if (isEnemy) cellClass += " enemy";

              return (
                <div 
                  key={i} 
                  className={cellClass}
                  style={{
                    backgroundColor: aiLinkActive && (x === food.x || y === food.y) ? 'rgba(0, 255, 65, 0.05)' : ''
                  }}
                ></div>
              );
            })}
          </div>
        </div>

        {/* Right Panel: Logs & Info */}
        <div className="panel">
          <div className="terminal-header">
            <div className="terminal-title">LOG_STREAM</div>
          </div>
          
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.65rem', overflow: 'hidden' }}>
            {logs.map((log, i) => (
              <div key={i} style={{ opacity: 1 - (i * 0.2) }}>{log}</div>
            ))}
          </div>

          <div className="stat-item" style={{ marginTop: 'auto' }}>
            <span className="stat-label"><Info size={12} className="inline mr-1"/> INSTRUCTIONS</span>
            <div style={{ fontSize: '0.6rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
              - USE ARROWS TO NAVIGATE<br/>
              - CONSUME YELLOW NODES<br/>
              - AVOID THE ADVERSARY (RED)<br/>
              - MAINTAIN SYNC LEVELS<br/>
              - SPACE TO PAUSE
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
