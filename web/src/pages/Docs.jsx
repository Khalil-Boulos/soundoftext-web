import { useState } from 'react';
import { API_URL } from '../lib/api';
import { useVoices } from '../lib/useVoices';

const CREATE_EXAMPLE = `curl ${API_URL}/sounds \\
  -H 'Content-Type: application/json' \\
  -d '{
    "engine": "Google",
    "data": {
      "text": "Hello, world",
      "voice": "en-US"
    }
  }'`;

const CREATED = `{
  "success": true,
  "id": "416eda90-552e-11e7-9a60-63d42f732a9c"
}`;

const REJECTED = `{
  "success": false,
  "message": "Request failed due to..."
}`;

const SHOW_EXAMPLE = `curl ${API_URL}/sounds/416eda90-552e-11e7-9a60-63d42f732a9c`;

const PENDING = `{
  "status": "Pending"
}`;

const DONE = `{
  "status": "Done",
  "location": "https://hostname/path/to/audio.mp3"
}`;

const ERROR = `{
  "status": "Error",
  "message": "Failed to create sound due to..."
}`;

export default function Docs() {
  return (
    <section className="band" id="index">
      <title>API documentation · Sound of Text</title>
      <div className="wrap docs">
        <nav aria-label="On this page">
          <a href="#intro">Introduction</a>
          <a href="#create-sound">POST /sounds</a>
          <a href="#show-sound">GET /sounds/:id</a>
          <a href="#voices">Supported voices</a>
          <a href="#libraries">Client libraries</a>
        </nav>
        <div className="prose">
          <h1>API documentation</h1>

          <section id="intro">
            <p>
              The Sound of Text API gives you all the same functions as the
              website. It is currently free and there are no plans to change
              that. That being said, it's not free for me to host, so please
              don't abuse it. If you have questions or run into difficulties,
              contact me by <a href="mailto:contact@soundoftext.com">email</a>{' '}
              or <a href="https://twitter.com/SoundOfTextApp">Twitter</a>.
            </p>
            <p>
              The API lives at <code>{API_URL}</code>. Create a sound to get an
              id, then use the id to get the public URL of the MP3.
            </p>
          </section>

          <section id="create-sound">
            <h2>POST /sounds</h2>
            <p>
              Creates a sound. <code>text</code> (up to 200 characters) and{' '}
              <code>voice</code> are required. <code>engine</code> is currently
              ignored, but more engines might be used in the future. The{' '}
              <code>Content-Type</code> header must be{' '}
              <code>application/json</code>.
            </p>
            <Code>{CREATE_EXAMPLE}</Code>
            <p>On success, the status is 200 and you get an id:</p>
            <Code>{CREATED}</Code>
            <p>On failure, the status is 400 or 500 and you get a message:</p>
            <Code>{REJECTED}</Code>
          </section>

          <section id="show-sound">
            <h2>GET /sounds/:id</h2>
            <p>
              Returns the status of a sound, and the public URL of the MP3 once
              it is ready.
            </p>
            <Code>{SHOW_EXAMPLE}</Code>
            <p>
              The sound is pending until the server has finished creating it.
              Wait a second before asking again, and longer each time after
              that:
            </p>
            <Code>{PENDING}</Code>
            <p>When it is ready:</p>
            <Code>{DONE}</Code>
            <p>If something went wrong:</p>
            <Code>{ERROR}</Code>
          </section>

          <section id="voices">
            <h2>Supported voices</h2>
            <p>
              Voices come from Google Translate, so they might be added or
              removed at any time. Always send the code, never the full name.
            </p>
            <Voices />
          </section>

          <section id="libraries">
            <h2>Client libraries</h2>
            <p>
              These already handle some of the details for you. If you write one
              yourself, let me know so that I can add it to the list!
            </p>
            <ul>
              <li>
                <a href="https://github.com/ncpierson/soundoftext-js">NodeJS</a>
              </li>
              <li>
                <a href="https://github.com/berk76/soundoftext-java">
                  Java (berk76)
                </a>
              </li>
              <li>
                <a href="https://github.com/srwaggon/soundoftext-java">
                  Java (srwaggon)
                </a>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}

function Code({ children }) {
  return (
    <pre tabIndex="0">
      <code>{children}</code>
    </pre>
  );
}

function Voices() {
  const voices = useVoices();
  const [query, setQuery] = useState('');

  const wanted = query.trim().toLowerCase();
  const matches = voices.filter(({ code, name }) =>
    `${code} ${name}`.toLowerCase().includes(wanted),
  );

  return (
    <>
      <label htmlFor="voice-filter">Find a voice</label>
      <input
        id="voice-filter"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Portuguese"
      />
      {matches.length === 0 ? (
        <p>No voice matches “{query}”.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th scope="col">Voice</th>
              <th scope="col">Code</th>
            </tr>
          </thead>
          <tbody>
            {matches.map(({ code, name }) => (
              <tr key={code}>
                <td>{name}</td>
                <td>
                  <code>{code}</code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
