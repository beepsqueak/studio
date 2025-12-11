'use client';

import { useState, useEffect, useRef } from 'react';
import * as Tone from 'tone';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const synth = useRef<Tone.PolySynth | null>(null);
  const pattern = useRef<Tone.Pattern | null>(null);

  useEffect(() => {
    // This effect runs only once on the client after hydration
    synth.current = new Tone.PolySynth(Tone.Synth, {
      oscillator: {
        type: 'fatsine2',
        count: 3,
        spread: 30,
      },
      envelope: {
        attack: 1,
        decay: 0.1,
        sustain: 0.5,
        release: 1,
      },
    }).toDestination();
    synth.current.volume.value = -12; // Lower volume

    const chords = [
      ['C4', 'E4', 'G4'],
      ['G3', 'B3', 'D4'],
      ['A3', 'C4', 'E4'],
      ['F3', 'A3', 'C4'],
    ];

    pattern.current = new Tone.Pattern(
      (time, chord) => {
        synth.current?.triggerAttackRelease(chord, '2n', time);
      },
      chords,
      'random'
    );
    pattern.current.interval = '1m'; // Slower chord changes

    return () => {
      // Cleanup on component unmount
      pattern.current?.dispose();
      synth.current?.dispose();
      Tone.Transport.stop();
      Tone.Transport.cancel();
    };
  }, []);

  const togglePlay = async () => {
    if (Tone.context.state !== 'running') {
      await Tone.start();
    }

    if (isPlaying) {
      Tone.Transport.pause();
      setIsPlaying(false);
    } else {
      Tone.Transport.start();
      pattern.current?.start(0);
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (isMuted) {
      Tone.Destination.mute = false;
      setIsMuted(false);
    } else {
      Tone.Destination.mute = true;
      setIsMuted(true);
    }
  };

  return (
    <TooltipProvider>
      <div className="flex items-center gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={togglePlay}
              className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="top">
            <p>{isPlaying ? 'Pause Music' : 'Play Calming Music'}</p>
          </TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMute}
              className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="top">
            <p>{isMuted ? 'Unmute' : 'Mute'}</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
