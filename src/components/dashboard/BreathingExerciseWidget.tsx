
'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wind, Play, Pause, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

const PHASES = {
  INHALE: 'Inhale',
  HOLD_INHALE: 'Hold',
  EXHALE: 'Exhale',
  HOLD_EXHALE: 'Hold',
};

const DEFAULT_DURATIONS = {
  [PHASES.INHALE]: 4,      // seconds
  [PHASES.HOLD_INHALE]: 4, // seconds
  [PHASES.EXHALE]: 6,      // seconds
  [PHASES.HOLD_EXHALE]: 2, // seconds
};

const BreathingExerciseWidget = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(PHASES.INHALE);
  const [timeLeftInPhase, setTimeLeftInPhase] = useState(DEFAULT_DURATIONS[PHASES.INHALE]);
  const [cycleCount, setCycleCount] = useState(0); 

  const phaseOrder = [PHASES.INHALE, PHASES.HOLD_INHALE, PHASES.EXHALE, PHASES.HOLD_EXHALE];

  const handleNextPhase = useCallback(() => {
    const currentPhaseIndex = phaseOrder.indexOf(currentPhase);
    const nextPhaseIndex = (currentPhaseIndex + 1) % phaseOrder.length;
    const nextPhase = phaseOrder[nextPhaseIndex];
    setCurrentPhase(nextPhase);
    setTimeLeftInPhase(DEFAULT_DURATIONS[nextPhase as keyof typeof DEFAULT_DURATIONS]);
    if (nextPhase === PHASES.INHALE) {
        setCycleCount(prev => prev + 1); 
    }
  }, [currentPhase, phaseOrder]);

  useEffect(() => {
    let timerId: NodeJS.Timeout | undefined;
    if (isRunning && timeLeftInPhase > 0) {
      timerId = setTimeout(() => {
        setTimeLeftInPhase(prevTime => prevTime - 1);
      }, 1000);
    } else if (isRunning && timeLeftInPhase === 0) {
      handleNextPhase();
    }
    return () => clearTimeout(timerId);
  }, [isRunning, timeLeftInPhase, handleNextPhase]);

  const togglePlayPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setCurrentPhase(PHASES.INHALE);
    setTimeLeftInPhase(DEFAULT_DURATIONS[PHASES.INHALE]);
    setCycleCount(0);
  };
  
  const getCircleSizeClass = () => {
    if (!isRunning) return 'scale-75'; 
    switch (currentPhase) {
      case PHASES.INHALE:
        return 'scale-100'; 
      case PHASES.HOLD_INHALE:
        return 'scale-100'; 
      case PHASES.EXHALE:
        return 'scale-50';  
      case PHASES.HOLD_EXHALE:
        return 'scale-50';  
      default:
        return 'scale-75';
    }
  };
  
  const getAnimationDuration = () => {
     if (!isRunning) return 0.5; // Smooth transition to resting/paused state
     switch (currentPhase) {
        case PHASES.INHALE: return DEFAULT_DURATIONS[PHASES.INHALE];
        case PHASES.EXHALE: return DEFAULT_DURATIONS[PHASES.EXHALE];
        default: return 0.5; // Fast transition for hold phases
     }
  };

  const getCircleBgOpacityClass = () => {
    if (!isRunning) return 'bg-primary/20';
    switch (currentPhase) {
      case PHASES.INHALE:
      case PHASES.HOLD_INHALE:
        return 'bg-primary/30'; // Slightly more opaque
      case PHASES.EXHALE:
      case PHASES.HOLD_EXHALE:
        return 'bg-primary/10'; // Slightly less opaque
      default:
        return 'bg-primary/20';
    }
  };

  const getInstructionText = () => {
    if (!isRunning) {
      return "Press start to begin.";
    }
    switch (currentPhase) {
      case PHASES.INHALE:
        return "Breathe in slowly...";
      case PHASES.HOLD_INHALE:
        return "Hold your breath...";
      case PHASES.EXHALE:
        return "Breathe out gently...";
      case PHASES.HOLD_EXHALE:
        return "Hold your breath...";
      default:
        return ""; // Should not happen
    }
  };

  return (
    <Card className="shadow-lg bg-card text-card-foreground col-span-1 md:col-span-2 transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30 flex flex-col">
      <CardHeader>
        <CardTitle className="text-xl flex items-center">
          <Wind className="mr-2 h-6 w-6 text-primary" />
          Mindful Moment
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Follow this simple breathing exercise to find calm and center yourself. A few moments of focused breathing can make a difference.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center space-y-6 flex-grow py-8">
        <div 
            key={cycleCount} 
            className={cn(
            "relative w-40 h-40 rounded-full flex items-center justify-center transition-all ease-in-out", // Added transition-all for bg color change
             getCircleSizeClass(),
             getCircleBgOpacityClass() 
            )}
            style={{ transitionDuration: `${getAnimationDuration()}s`}} // Applies to transform and background-color
        >
          <div className="absolute w-32 h-32 bg-primary/50 rounded-full animate-pulse"></div> {/* Adjusted opacity, removed delay-75 */}
          <div className="relative z-10 text-center">
            <p className="text-2xl font-semibold text-primary-foreground">{currentPhase}</p>
            {isRunning && <p className="text-4xl font-bold text-primary-foreground">{timeLeftInPhase}</p>}
          </div>
        </div>
        <p className="text-sm text-muted-foreground min-h-[1.25rem] text-center px-4">
          {getInstructionText()}
        </p>
      </CardContent>
      <CardFooter className="flex justify-center space-x-3">
        <Button onClick={togglePlayPause} className="w-28 bg-primary hover:bg-primary/90 text-primary-foreground">
          {isRunning ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
          {isRunning ? 'Pause' : 'Start'}
        </Button>
        <Button onClick={handleReset} variant="outline" className="w-28 border-primary text-primary hover:bg-primary/10">
          <RotateCcw className="mr-2 h-5 w-5" />
          Reset
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BreathingExerciseWidget;
