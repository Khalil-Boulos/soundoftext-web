import { useEffect, useState } from 'react';
import { fetchVoices } from './api';
import bundledVoices from './voices';

export function useVoices() {
  const [voices, setVoices] = useState(bundledVoices);

  useEffect(() => {
    const controller = new AbortController();

    fetchVoices(controller.signal)
      .then(setVoices)
      .catch(() => {}); // The bundled list stays in place.

    return () => controller.abort();
  }, []);

  return voices;
}
