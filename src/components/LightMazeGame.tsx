import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Timer, Award, Sun, Music, Maximize2, Minimize2, RotateCw, RotateCcw, Lightbulb, Zap } from 'lucide-react';
import Confetti from 'react-confetti';
import { useGameAudio } from '../hooks/useGameAudio';

interface LightBeam {
  x: number;
  y: number;
  angle: number;
  color: string;
  intensity: number;
}

interface Mirror {
  id: string;
  x: number;
  y: number;
  angle: number;
  type: 'mirror' | 'prism';
  isPlaced: boolean;
  isLocked: boolean;
}

interface Target {
  id: string;
  x: number;
  y: number;
  color: string;
  isLit: boolean;
  requiredIntensity: number;
  currentIntensity: number;
}

interface Level {
  id: number;
  name: string;
  description: string;
  lightSources: {
    x: number;
    y: number;
    angle: number;
    color: string;
    intensity: number;
  }[];
  targets: {
    x: number;
    y: number;
    color: string;
    requiredIntensity: number;
  }[];
  availableMirrors: {
    type: 'mirror' | 'prism';
    count: number;
  }[];
  obstacles: {
    x: number;
    y: number;
    width: number;
    height: number;
  }[];
  timeLimit: number;
  points: number;
}

const levels: Level[] = [
  {
    id: 1,
    name: 'البداية المشرقة',
    description: 'وجه شعاع الضوء إلى الهدف باستخدام المرآة',
    lightSources: [
      { x: 100, y: 300, angle: 0, color: '#ffffff', intensity: 1 }
    ],
    targets: [
      { x: 700, y: 300, color: '#ffffff', requiredIntensity: 0.7 }
    ],
    availableMirrors: [
      { type: 'mirror', count: 2 }
    ],
    obstacles: [],
    timeLimit: 60,
    points: 100
  },
  {
    id: 2,
    name: 'انعكاس الألوان',
    description: 'استخدم المنشور لتحليل الضوء الأبيض إلى ألوانه',
    lightSources: [
      { x: 100, y: 300, angle: 0, color: '#ffffff', intensity: 1 }
    ],
    targets: [
      { x: 700, y: 200, color: '#ff0000', requiredIntensity: 0.5 },
      { x: 700, y: 300, color: '#00ff00', requiredIntensity: 0.5 },
      { x: 700, y: 400, color: '#0000ff', requiredIntensity: 0.5 }
    ],
    availableMirrors: [
      { type: 'mirror', count: 2 },
      { type: 'prism', count: 1 }
    ],
    obstacles: [
      { x: 400, y: 100, width: 20, height: 200 }
    ],
    timeLimit: 90,
    points: 150
  }
];

const LightMazeGame: React.FC<{ onComplete: (score: number) => void }> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [currentLevel, setCurrentLevel] = useState<number>(1);
  const [mirrors, setMirrors] = useState<Mirror[]>([]);
  const [targets, setTargets] = useState<Target[]>([]);
  const [lightBeams, setLightBeams] = useState<LightBeam[]>([]);
  const [selectedMirror, setSelectedMirror] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [scale, setScale] = useState<number>(1);
  const [rotation, setRotation] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStartPos, setDragStartPos] = useState<{x: number, y: number}>({x: 0, y: 0});
  const [mirrorStartPos, setMirrorStartPos] = useState<{x: number, y: number}>({x: 0, y: 0});
  const { playSound } = useGameAudio('memory');
  const animationFrameRef = useRef<number>();
  const [availableMirrors, setAvailableMirrors] = useState<{type: 'mirror' | 'prism', count: number}[]>([]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      handleGameOver();
    }
  }, [timeLeft, isActive]);

  useEffect(() => {
    if (isActive) {
      initializeLevel(currentLevel);
      if (canvasRef.current) {
        const canvas = canvasRef.current;
        canvas.addEventListener('mousedown', handleCanvasMouseDown);
        canvas.addEventListener('mousemove', handleCanvasMouseMove);
        canvas.addEventListener('mouseup', handleCanvasMouseUp);
        
        return () => {
          canvas.removeEventListener('mousedown', handleCanvasMouseDown);
          canvas.removeEventListener('mousemove', handleCanvasMouseMove);
          canvas.removeEventListener('mouseup', handleCanvasMouseUp);
        };
      }
    }
  }, [isActive]);

  useEffect(() => {
    if (isActive && canvasRef.current) {
      animationFrameRef.current = requestAnimationFrame(updateCanvas);
      return () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };
    }
  }, [isActive, mirrors, targets, lightBeams]);

  const initializeLevel = (levelId: number) => {
    const level = levels.find(l => l.id === levelId) || levels[0];
    
    // Initialize light beams
    setLightBeams(level.lightSources.map(source => ({
      x: source.x,
      y: source.y,
      angle: source.angle,
      color: source.color,
      intensity: source.intensity
    })));
    
    // Initialize targets
    setTargets(level.targets.map(target => ({
      id: Math.random().toString(),
      x: target.x,
      y: target.y,
      color: target.color,
      isLit: false,
      requiredIntensity: target.requiredIntensity,
      currentIntensity: 0
    })));
    
    // Initialize available mirrors
    setAvailableMirrors(level.availableMirrors);
    
    // Set time limit
    setTimeLeft(level.timeLimit);
    
    // Clear existing mirrors
    setMirrors([]);
  };

  const handleCanvasMouseDown = (e: MouseEvent) => {
    if (!canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Check if clicked on a mirror
    const clickedMirror = mirrors.find(mirror => {
      const dx = mirror.x - x;
      const dy = mirror.y - y;
      return Math.sqrt(dx * dx + dy * dy) < 20;
    });
    
    if (clickedMirror) {
      if (!clickedMirror.isLocked) {
        setSelectedMirror(clickedMirror.id);
        setIsDragging(true);
        setDragStartPos({x, y});
        setMirrorStartPos({x: clickedMirror.x, y: clickedMirror.y});
        playSound('click');
      }
    }
  };

  const handleCanvasMouseMove = (e: MouseEvent) => {
    if (!isDragging || !selectedMirror || !canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const dx = x - dragStartPos.x;
    const dy = y - dragStartPos.y;
    
    setMirrors(prev => prev.map(mirror => 
      mirror.id === selectedMirror 
        ? { 
            ...mirror, 
            x: mirrorStartPos.x + dx, 
            y: mirrorStartPos.y + dy 
          } 
        : mirror
    ));
  };

  const handleCanvasMouseUp = () => {
    setIsDragging(false);
    setSelectedMirror(null);
  };

  const updateCanvas = () => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    
    // Draw background
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    
    // Draw grid
    drawGrid(ctx);
    
    // Draw obstacles
    const level = levels.find(l => l.id === currentLevel);
    if (level) {
      drawObstacles(ctx, level.obstacles);
    }
    
    // Draw targets
    drawTargets(ctx);
    
    // Draw mirrors
    drawMirrors(ctx);
    
    // Draw light beams
    drawLightBeams(ctx);
    
    // Check if all targets are lit
    const allTargetsLit = targets.every(target => target.isLit);
    if (allTargetsLit && isActive) {
      handleLevelComplete();
    }
    
    animationFrameRef.current = requestAnimationFrame(updateCanvas);
  };

  const drawGrid = (ctx: CanvasRenderingContext2D) => {
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 1;
    
    // Draw vertical lines
    for (let x = 0; x <= 800; x += 50) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 600);
      ctx.stroke();
    }
    
    // Draw horizontal lines
    for (let y = 0; y <= 600; y += 50) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(800, y);
      ctx.stroke();
    }
  };

  const drawObstacles = (ctx: CanvasRenderingContext2D, obstacles: {x: number, y: number, width: number, height: number}[]) => {
    ctx.fillStyle = '#333';
    
    obstacles.forEach(obstacle => {
      ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    });
  };

  const drawTargets = (ctx: CanvasRenderingContext2D) => {
    targets.forEach(target => {
      // Draw target circle
      ctx.beginPath();
      ctx.arc(target.x, target.y, 15, 0, Math.PI * 2);
      ctx.fillStyle = target.isLit ? target.color : '#333';
      
      // Add glow effect if lit
      if (target.isLit) {
        ctx.shadowBlur = 15;
        ctx.shadowColor = target.color;
      }
      
      ctx.fill();
      ctx.shadowBlur = 0;
      
      // Draw target border
      ctx.beginPath();
      ctx.arc(target.x, target.y, 15, 0, Math.PI * 2);
      ctx.strokeStyle = target.color;
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  };

  const drawMirrors = (ctx: CanvasRenderingContext2D) => {
    mirrors.forEach(mirror => {
      ctx.save();
      ctx.translate(mirror.x, mirror.y);
      ctx.rotate((mirror.angle * Math.PI) / 180);
      
      if (mirror.type === 'mirror') {
        // Draw mirror line
        ctx.beginPath();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#silver';
        ctx.moveTo(-20, 0);
        ctx.lineTo(20, 0);
        ctx.stroke();
        
        // Draw mirror handle
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.fillStyle = mirror.isLocked ? '#555' : '#16a34a';
        ctx.fill();
      } else {
        // Draw prism (triangle)
        ctx.beginPath();
        ctx.moveTo(0, -15);
        ctx.lineTo(15, 15);
        ctx.lineTo(-15, 15);
        ctx.closePath();
        ctx.fillStyle = 'rgba(173, 216, 230, 0.7)';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ADD8E6';
        ctx.stroke();
      }
      
      ctx.restore();
      
      // Highlight selected mirror
      if (mirror.id === selectedMirror) {
        ctx.beginPath();
        ctx.arc(mirror.x, mirror.y, 25, 0, Math.PI * 2);
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    });
  };

  const drawLightBeams = (ctx: CanvasRenderingContext2D) => {
    // Reset target lit status
    setTargets(prev => prev.map(target => ({
      ...target,
      isLit: false,
      currentIntensity: 0
    })));
    
    // Draw each light beam
    lightBeams.forEach(beam => {
      traceLightPath(ctx, beam);
    });
  };

  const traceLightPath = (ctx: CanvasRenderingContext2D, initialBeam: LightBeam) => {
    let currentBeam = { ...initialBeam };
    let bounces = 0;
    const maxBounces = 10; // Prevent infinite reflections
    
    while (bounces < maxBounces && currentBeam.intensity > 0.1) {
      // Calculate end point of the beam
      const endX = currentBeam.x + Math.cos(currentBeam.angle * Math.PI / 180) * 1000;
      const endY = currentBeam.y + Math.sin(currentBeam.angle * Math.PI / 180) * 1000;
      
      // Draw the beam
      ctx.beginPath();
      ctx.moveTo(currentBeam.x, currentBeam.y);
      
      // Check for intersections
      const intersection = findIntersection(currentBeam, { x: endX, y: endY });
      
      if (intersection) {
        // Draw beam to intersection point
        ctx.lineTo(intersection.point.x, intersection.point.y);
        ctx.strokeStyle = currentBeam.color;
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = currentBeam.color;
        ctx.stroke();
        ctx.shadowBlur = 0;
        
        // If hit a target, stop the beam
        if (intersection.type === 'target') {
          // Update target status
          const targetId = intersection.targetId;
          if (targetId) {
            setTargets(prev => prev.map(target => 
              target.id === targetId 
                ? { 
                    ...target, 
                    isLit: currentBeam.intensity >= target.requiredIntensity,
                    currentIntensity: Math.max(target.currentIntensity, currentBeam.intensity)
                  }
                : target
            ));
          }
          break;
        }
        
        // Continue with reflection
        currentBeam = {
          x: intersection.point.x,
          y: intersection.point.y,
          angle: intersection.reflectionAngle || currentBeam.angle,
          color: currentBeam.color,
          intensity: currentBeam.intensity * 0.8 // Reduce intensity after reflection
        };
        
        bounces++;
      } else {
        // No intersection, draw to end of canvas
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = currentBeam.color;
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = currentBeam.color;
        ctx.stroke();
        ctx.shadowBlur = 0;
        break;
      }
    }
  };

  const findIntersection = (beam: LightBeam, endPoint: {x: number, y: number}) => {
    let closestIntersection = null;
    let minDistance = Infinity;
    
    // Check mirror intersections
    mirrors.forEach(mirror => {
      const intersection = checkMirrorIntersection(beam, endPoint, mirror);
      if (intersection) {
        const distance = Math.hypot(
          intersection.point.x - beam.x,
          intersection.point.y - beam.y
        );
        
        if (distance < minDistance) {
          minDistance = distance;
          closestIntersection = intersection;
        }
      }
    });
    
    // Check target intersections
    targets.forEach(target => {
      const intersection = checkTargetIntersection(beam, endPoint, target);
      if (intersection) {
        const distance = Math.hypot(
          intersection.point.x - beam.x,
          intersection.point.y - beam.y
        );
        
        if (distance < minDistance) {
          minDistance = distance;
          closestIntersection = {
            ...intersection,
            type: 'target',
            targetId: target.id
          };
        }
      }
    });
    
    // Check obstacle intersections
    const level = levels.find(l => l.id === currentLevel);
    if (level) {
      level.obstacles.forEach(obstacle => {
        const intersection = checkObstacleIntersection(beam, endPoint, obstacle);
        if (intersection) {
          const distance = Math.hypot(
            intersection.point.x - beam.x,
            intersection.point.y - beam.y
          );
          
          if (distance < minDistance) {
            minDistance = distance;
            closestIntersection = {
              ...intersection,
              type: 'obstacle'
            };
          }
        }
      });
    }
    
    return closestIntersection;
  };

  const checkMirrorIntersection = (beam: LightBeam, endPoint: {x: number, y: number}, mirror: Mirror) => {
    // Convert mirror angle to radians
    const mirrorAngleRad = (mirror.angle * Math.PI) / 180;
    
    // Calculate mirror line endpoints (perpendicular to the angle)
    const mirrorDirX = Math.cos(mirrorAngleRad);
    const mirrorDirY = Math.sin(mirrorAngleRad);
    
    const mirrorStart = {
      x: mirror.x - mirrorDirY * 20,
      y: mirror.y + mirrorDirX * 20
    };
    
    const mirrorEnd = {
      x: mirror.x + mirrorDirY * 20,
      y: mirror.y - mirrorDirX * 20
    };
    
    // Line-line intersection
    const x1 = beam.x;
    const y1 = beam.y;
    const x2 = endPoint.x;
    const y2 = endPoint.y;
    
    const x3 = mirrorStart.x;
    const y3 = mirrorStart.y;
    const x4 = mirrorEnd.x;
    const y4 = mirrorEnd.y;
    
    const denominator = (y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1);
    
    // Lines are parallel
    if (denominator === 0) {
      return null;
    }
    
    const ua = ((x4 - x3) * (y1 - y3) - (y4 - y3) * (x1 - x3)) / denominator;
    const ub = ((x2 - x1) * (y1 - y3) - (y2 - y1) * (x1 - x3)) / denominator;
    
    // Check if intersection is on both line segments
    if (ua < 0 || ua > 1 || ub < 0 || ub > 1) {
      return null;
    }
    
    const intersectionX = x1 + ua * (x2 - x1);
    const intersectionY = y1 + ua * (y2 - y1);
    
    // Calculate reflection angle
    let reflectionAngle;
    
    if (mirror.type === 'mirror') {
      // For mirror: angle of incidence equals angle of reflection
      const incidentAngle = (beam.angle * Math.PI) / 180;
      const normalAngle = mirrorAngleRad + Math.PI / 2;
      
      // Calculate the angle between incident ray and normal
      const angleDiff = normalAngle - incidentAngle;
      
      // Reflection angle = normal angle + (normal angle - incident angle)
      reflectionAngle = (normalAngle + angleDiff) * 180 / Math.PI;
      
      // Normalize angle to 0-360
      reflectionAngle = (reflectionAngle + 360) % 360;
    } else {
      // For prism: refraction effect (simplified)
      // Just change the angle by a fixed amount based on color
      reflectionAngle = (beam.angle + 30) % 360;
    }
    
    return {
      point: { x: intersectionX, y: intersectionY },
      reflectionAngle,
      type: 'mirror'
    };
  };

  const checkTargetIntersection = (beam: LightBeam, endPoint: {x: number, y: number}, target: Target) => {
    // Line-circle intersection
    const x1 = beam.x;
    const y1 = beam.y;
    const x2 = endPoint.x;
    const y2 = endPoint.y;
    
    const cx = target.x;
    const cy = target.y;
    const r = 15; // Target radius
    
    // Vector from line start to circle center
    const dx = x2 - x1;
    const dy = y2 - y1;
    
    // Normalize direction vector
    const len = Math.sqrt(dx * dx + dy * dy);
    const nx = dx / len;
    const ny = dy / len;
    
    // Vector from line start to circle center
    const lx = cx - x1;
    const ly = cy - y1;
    
    // Project lx,ly onto nx,ny
    const projLen = lx * nx + ly * ny;
    
    // Closest point on line to circle center
    const projX = x1 + nx * projLen;
    const projY = y1 + ny * projLen;
    
    // Distance from closest point to circle center
    const dist = Math.sqrt((projX - cx) * (projX - cx) + (projY - cy) * (projY - cy));
    
    // Check if line intersects circle
    if (dist <= r) {
      // Calculate intersection point (simplified - just use the closest point)
      return {
        point: { x: projX, y: projY },
        reflectionAngle: beam.angle, // No reflection for targets
        type: 'target'
      };
    }
    
    return null;
  };

  const checkObstacleIntersection = (beam: LightBeam, endPoint: {x: number, y: number}, obstacle: {x: number, y: number, width: number, height: number}) => {
    // Line-rectangle intersection
    const x1 = beam.x;
    const y1 = beam.y;
    const x2 = endPoint.x;
    const y2 = endPoint.y;
    
    // Rectangle edges
    const edges = [
      // Top edge
      { x1: obstacle.x, y1: obstacle.y, x2: obstacle.x + obstacle.width, y2: obstacle.y },
      // Right edge
      { x1: obstacle.x + obstacle.width, y1: obstacle.y, x2: obstacle.x + obstacle.width, y2: obstacle.y + obstacle.height },
      // Bottom edge
      { x1: obstacle.x, y1: obstacle.y + obstacle.height, x2: obstacle.x + obstacle.width, y2: obstacle.y + obstacle.height },
      // Left edge
      { x1: obstacle.x, y1: obstacle.y, x2: obstacle.x, y2: obstacle.y + obstacle.height }
    ];
    
    let closestIntersection = null;
    let minDistance = Infinity;
    
    edges.forEach(edge => {
      // Line-line intersection
      const x3 = edge.x1;
      const y3 = edge.y1;
      const x4 = edge.x2;
      const y4 = edge.y2;
      
      const denominator = (y4 - y3) * (x2 - x1) - (x4 - x3) * (y2 - y1);
      
      // Lines are parallel
      if (denominator === 0) {
        return;
      }
      
      const ua = ((x4 - x3) * (y1 - y3) - (y4 - y3) * (x1 - x3)) / denominator;
      const ub = ((x2 - x1) * (y1 - y3) - (y2 - y1) * (x1 - x3)) / denominator;
      
      // Check if intersection is on both line segments
      if (ua < 0 || ua > 1 || ub < 0 || ub > 1) {
        return;
      }
      
      const intersectionX = x1 + ua * (x2 - x1);
      const intersectionY = y1 + ua * (y2 - y1);
      
      const distance = Math.hypot(
        intersectionX - x1,
        intersectionY - y1
      );
      
      if (distance < minDistance) {
        minDistance = distance;
        closestIntersection = {
          point: { x: intersectionX, y: intersectionY },
          reflectionAngle: null, // Light stops at obstacles
          type: 'obstacle'
        };
      }
    });
    
    return closestIntersection;
  };

  const handleMirrorRotate = (mirrorId: string, angle: number) => {
    setMirrors(prev => prev.map(mirror => 
      mirror.id === mirrorId
        ? { ...mirror, angle: (mirror.angle + angle) % 360 }
        : mirror
    ));
    playSound('click');
  };

  const addMirror = (type: 'mirror' | 'prism') => {
    // Check if we have available mirrors of this type
    const mirrorTypeInfo = availableMirrors.find(m => m.type === type);
    if (!mirrorTypeInfo || mirrorTypeInfo.count <= 0) return;
    
    // Add new mirror
    const newMirror: Mirror = {
      id: `mirror-${Date.now()}`,
      x: 400,
      y: 300,
      angle: 45,
      type,
      isPlaced: true,
      isLocked: false
    };
    
    setMirrors([...mirrors, newMirror]);
    
    // Decrease available count
    setAvailableMirrors(prev => prev.map(m => 
      m.type === type
        ? { ...m, count: m.count - 1 }
        : m
    ));
    
    playSound('click');
  };

  const handleLevelComplete = () => {
    setIsActive(false);
    setShowConfetti(true);
    
    // Calculate score based on time left and level points
    const level = levels.find(l => l.id === currentLevel);
    const timeBonus = Math.floor(timeLeft * 2);
    const levelPoints = level ? level.points : 100;
    const finalScore = levelPoints + timeBonus;
    
    setScore(prev => prev + finalScore);
    playSound('complete');
    
    setTimeout(() => {
      setShowConfetti(false);
      if (currentLevel < levels.length) {
        setCurrentLevel(currentLevel + 1);
        initializeLevel(currentLevel + 1);
        setIsActive(true);
      } else {
        onComplete(score + finalScore);
      }
    }, 2000);
  };

  const handleGameOver = () => {
    setIsActive(false);
    playSound('fail');
    onComplete(score);
  };

  const resetLevel = () => {
    initializeLevel(currentLevel);
    playSound('click');
  };

  if (!isActive) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-4 title-font">متاهة النور</h2>
          <p className="text-gray-600 mb-6 body-font">
            استخدم المرايا والمناشير لتوجيه الضوء إلى الأهداف المحددة
            <br />
            كل هدف مضاء يمنحك نقاطاً إضافية!
          </p>
          <motion.button 
            className="btn-primary"
            onClick={() => {
              setIsActive(true);
              playSound('click');
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Lightbulb className="w-5 h-5" />
            <span>ابدأ اللعبة</span>
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {showConfetti && <Confetti />}

      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <motion.div 
            className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-xl"
            animate={{ scale: timeLeft <= 10 ? [1, 1.1, 1] : 1 }}
            transition={{ repeat: timeLeft <= 10 ? Infinity : 0, duration: 0.5 }}
          >
            <Timer className="w-5 h-5 text-primary-500" />
            <span className={`font-bold ${timeLeft <= 10 ? 'text-red-500' : ''}`}>
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
            </span>
          </motion.div>
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-xl">
            <Star className="w-5 h-5 text-primary-500" />
            <span className="font-bold">{score} نقطة</span>
          </div>
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-xl">
            <Lightbulb className="w-5 h-5 text-primary-500" />
            <span className="font-bold">المستوى {currentLevel}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-32 space-y-4">
          <h3 className="text-lg font-semibold title-font">الأدوات</h3>
          {availableMirrors.map((tool, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: tool.count > 0 ? 1.05 : 1 }}
              whileTap={{ scale: tool.count > 0 ? 0.95 : 1 }}
              className={`bg-gray-100 p-4 rounded-xl cursor-pointer ${tool.count <= 0 ? 'opacity-50' : ''}`}
              onClick={() => tool.count > 0 && addMirror(tool.type)}
            >
              <div className="text-center">
                <span className="block text-2xl mb-2">
                  {tool.type === 'mirror' ? '⬜' : '▲'}
                </span>
                <span className="text-sm">
                  {tool.type === 'mirror' ? 'مرآة' : 'منشور'}
                </span>
                <span className="block text-xs text-gray-500">
                  {tool.count} متبقي
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex-1">
          <div className="relative">
            <canvas
              ref={canvasRef}
              width={800}
              height={600}
              className="bg-gray-900 rounded-xl shadow-inner"
              style={{
                transform: `scale(${scale}) rotate(${rotation}deg)`,
                transformOrigin: 'center center',
                transition: 'transform 0.3s ease'
              }}
            />

            <div className="absolute top-4 right-4 flex gap-2">
              <motion.button 
                className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setScale(Math.max(0.5, scale - 0.1))}
              >
                <Minimize2 className="w-5 h-5" />
              </motion.button>
              <motion.button 
                className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setScale(Math.min(1.5, scale + 0.1))}
              >
                <Maximize2 className="w-5 h-5" />
              </motion.button>
              <motion.button 
                className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setRotation((rotation - 90) % 360)}
              >
                <RotateCcw className="w-5 h-5" />
              </motion.button>
              <motion.button 
                className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setRotation((rotation + 90) % 360)}
              >
                <RotateCw className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          <div className="flex justify-center gap-4 mt-4">
            {selectedMirror && (
              <>
                <motion.button 
                  className="btn-primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleMirrorRotate(selectedMirror, -15)}
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>تدوير للخلف</span>
                </motion.button>
                <motion.button 
                  className="btn-primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleMirrorRotate(selectedMirror, 15)}
                >
                  <RotateCw className="w-5 h-5" />
                  <span>تدوير للأمام</span>
                </motion.button>
              </>
            )}
          </div>
        </div>

        <div className="w-full md:w-48 bg-gray-50 rounded-xl p-4">
          <h3 className="text-lg font-semibold mb-4 title-font">المستوى {currentLevel}</h3>
          
          <div className="mb-4">
            <h4 className="font-semibold mb-2 title-font">الوصف:</h4>
            <p className="text-sm text-gray-600 body-font">
              {levels.find(l => l.id === currentLevel)?.description || ''}
            </p>
          </div>
          
          <div className="mb-4">
            <h4 className="font-semibold mb-2 title-font">الأهداف:</h4>
            <div className="space-y-2">
              {targets.map((target, index) => (
                <div 
                  key={index}
                  className={`flex items-center gap-2 p-2 rounded-xl ${
                    target.isLit ? 'bg-green-100' : 'bg-gray-100'
                  }`}
                >
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: target.color }}
                  />
                  <div className="flex-1">
                    <div className="text-sm font-medium">هدف {index + 1}</div>
                    <div className="w-full bg-gray-200 rounded-full h-1 mt-1">
                      <div
                        className="bg-primary-500 h-1 rounded-full transition-all duration-300"
                        style={{ width: `${target.currentIntensity * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-2">
            <motion.button 
              className="btn-primary w-full"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={resetLevel}
            >
              <Zap className="w-5 h-5" />
              <span>إعادة المحاولة</span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LightMazeGame;