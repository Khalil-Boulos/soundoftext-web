import { useRef, useState } from 'react';
import { load, save } from '../lib/storage';
import { findProblem, MAX_LENGTH, toLines } from '../lib/text';

const EXAMPLES = [
  { text: 'Où est la bibliothèque ?', voice: 'fr-FR', language: 'French' },
  { text: '¿Cómo te llamas?', voice: 'es-ES', language: 'Spanish' },
  { text: 'おはようございます', voice: 'ja-JP', language: 'Japanese' },
  { text: 'Schönes Wochenende!', voice: 'de-DE', language: 'German' },
];

export default function SoundsForm({ voices, onSubmit }) {
  const [text, setText] = useState('');
  const [voice, setVoice] = useState(() => load('voice', 'en-US'));
  const [problem, setProblem] = useState(null);
  const textarea = useRef(null);

  const lines = toLines(text);
  const longest = Math.max(0, ...lines.map((line) => line.length));
  const known = voices.some(({ code }) => code === voice);
  const selected = known ? voice : (voices[0]?.code ?? '');

  function changeVoice(code) {
    setVoice(code);
    save('voice', code);
  }

  function changeText(value) {
    setText(value);
    setProblem(null);
  }

  function submit(event) {
    event.preventDefault();

    const found = findProblem(lines);
    setProblem(found);
    textarea.current.focus();
    if (found) return;

    onSubmit(lines, selected);
    setText('');
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      event.currentTarget.form.requestSubmit();
    }
  }

  function applyExample(example) {
    changeText(example.text);
    changeVoice(example.voice);
    textarea.current.focus();
  }

  return (
    <>
      <form className="bubble" onSubmit={submit} noValidate>
        <label htmlFor="text">Text</label>
        <textarea
          id="text"
          ref={textarea}
          dir="auto"
          lang={selected}
          rows="3"
          value={text}
          onChange={(event) => changeText(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a word or phrase"
          aria-describedby="text-hint text-problem"
          aria-invalid={problem !== null}
        />
        <div className="bubble__notes">
          <span id="text-hint">Each line becomes its own sound.</span>
          <span className={longest > MAX_LENGTH ? 'over' : undefined}>
            {longest} / {MAX_LENGTH}
            {lines.length > 1 && ' in longest line'}
          </span>
        </div>
        <p id="text-problem" className="problem" role="alert">
          {problem}
        </p>
        <div className="bubble__actions">
          <div className="voice">
            <label htmlFor="voice">Voice</label>
            <select
              id="voice"
              value={selected}
              onChange={(event) => changeVoice(event.target.value)}
            >
              {voices.map(({ code, name }) => (
                <option key={code} value={code}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          <button type="submit" className="button" title="Ctrl or ⌘ + Enter">
            {lines.length > 1
              ? `Create ${lines.length} sounds`
              : 'Create sound'}
          </button>
        </div>
      </form>
      <div className="examples">
        <span id="examples-label">Or try</span>
        <ul aria-labelledby="examples-label">
          {EXAMPLES.map((example) => (
            <li key={example.voice}>
              <button
                type="button"
                lang={example.voice}
                title={example.language}
                onClick={() => applyExample(example)}
              >
                {example.text}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
