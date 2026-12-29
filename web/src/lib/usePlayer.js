import { useEffect, useRef, useState } from 'react';

/** One audio element for the whole list, so sounds never overlap. */
export function usePlayer({ slow, onError }) {
  const audio = useRef(null);
  const [playingId, setPlayingId] = useState(null);

  useEffect(() => () => audio.current?.pause(), []);

  function stop() {
    audio.current?.pause();
    setPlayingId(null);
  }

  async function play(sound) {
    stop();

    const element = new Audio(sound.url);
    audio.current = element;
    element.playbackRate = slow ? 0.7 : 1;
    element.onended = () => {
      if (audio.current === element) setPlayingId(null);
    };
    setPlayingId(sound.id);

    try {
      await element.play();
    } catch (error) {
      if (audio.current !== element || error.name === 'AbortError') return;
      setPlayingId(null);
      onError(sound);
    }
  }

  return { playingId, play, stop };
}
