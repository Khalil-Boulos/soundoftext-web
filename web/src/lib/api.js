export const API_URL = import.meta.env.VITE_SOUNDS_API;

const POLL_ATTEMPTS = 6;
const FIRST_POLL_DELAY = 1000;

export async function fetchVoices(signal) {
  const voices = await request('/voices', { signal });

  if (!Array.isArray(voices) || voices.length === 0) {
    throw new Error('The voice list was empty.');
  }

  return voices;
}

/** Creates a sound and resolves to the URL of its MP3 once it is ready. */
export async function createSound({ text, voice }, signal) {
  const { success, id, message } = await request('/sounds', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ engine: 'Google', data: { text, voice } }),
    signal,
  });

  if (!success || !id) throw new Error(message || 'The sound was rejected.');

  for (let attempt = 0; attempt < POLL_ATTEMPTS; attempt++) {
    await wait(FIRST_POLL_DELAY * 2 ** attempt, signal);

    const sound = await request(`/sounds/${id}`, { signal });

    if (sound.location) return sound.location;
    if (sound.status !== 'Pending') {
      throw new Error(sound.message || 'The sound could not be created.');
    }
  }

  throw new Error('This is taking too long. Try again in a minute.');
}

async function request(path, options) {
  let response;

  try {
    response = await fetch(`${API_URL}${path}`, options);
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('Could not reach the server. Check your connection.');
  }

  // Failures carry a JSON message too, so the body is read either way.
  const body = await response.json().catch(() => null);

  if (!response.ok || body === null) {
    throw new Error(body?.message || `Server error (${response.status}).`);
  }

  return body;
}

function wait(duration, signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, duration);

    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        reject(signal.reason);
      },
      { once: true },
    );
  });
}
