import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import Footer from './components/Footer';
import Header from './components/Header';
import Docs from './pages/Docs';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Supporters from './pages/Supporters';

/** The router does not scroll by itself: go to the #hash, or to the top. */
function useScrollToLocation() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else if (key !== 'default') window.scrollTo(0, 0);
  }, [pathname, hash, key]);
}

export default function App() {
  useScrollToLocation();

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex="-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/supporters" element={<Supporters />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
