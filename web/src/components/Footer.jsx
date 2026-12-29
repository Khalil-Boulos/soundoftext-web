import { Link } from 'react-router';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <a href="https://twitter.com/SoundOfTextApp">Twitter</a>
        <a href="https://github.com/ncpierson/soundoftext-web">GitHub</a>
        <a href="mailto:contact@soundoftext.com">Email</a>
        <Link to="/docs">API</Link>
      </div>
    </footer>
  );
}
