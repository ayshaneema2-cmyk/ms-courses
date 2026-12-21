import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import BatchSeatSection from './components/BatchSeatSection';
import WhyChooseUs from './components/WhyChooseUs';
import LatestBatches from './components/LatestBatches';
import TuitionDetails from './components/TuitionDetails';
import FaqSection from './components/FaqSection';
import LoginModal from './components/LoginModal';
import { BATCH_CONFIGS, type BatchCourse } from './data/landingData';
import './styles/landing.css';

function getBatchFromPath(pathname: string): BatchCourse {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '');
  if (normalized === '') return 'rms';
  if (normalized === '/plus-two' || normalized === '/zms') return 'zms';
  if (normalized === '/sslc' || normalized === '/rms') return 'rms';
  if (normalized === '/class-7-8-9') return 'junior';
  return 'ams';
}

export function App() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [currentBatch, setCurrentBatch] = useState<BatchCourse>(() =>
    getBatchFromPath(window.location.pathname)
  );
  const [stream, setStream] = useState(() => currentBatch === 'rms' ? 'SSLC' : '');

  const { code: batchCode, gradeLabel } = BATCH_CONFIGS[currentBatch];

  useEffect(() => {
    const { pathname, search, hash } = window.location;
    const normalized = pathname.toLowerCase().replace(/\/+$/, '');
    if (['/ams', '/zms', '/rms'].includes(normalized)) {
      window.history.replaceState({}, '', `${BATCH_CONFIGS[getBatchFromPath(pathname)].path}${search}${hash}`);
    }
  }, []);

  useEffect(() => {
    document.title = `MS Solutions — ${batchCode} Batch | Master ${gradeLabel} with Confidence`;
  }, [batchCode, gradeLabel]);

  useEffect(() => {
    function handlePopState() {
      const batch = getBatchFromPath(window.location.pathname);
      setCurrentBatch(batch);
      setStream(batch === 'rms' ? 'SSLC' : '');
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectBatch = (batch: BatchCourse) => {
    const targetPath = BATCH_CONFIGS[batch].path;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setCurrentBatch(batch);
    setStream(batch === 'rms' ? 'SSLC' : '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="landing-page" data-node-id="84:679">
      <Navbar
        currentBatch={currentBatch}
        onSelectBatch={handleSelectBatch}
        onLoginClick={() => setLoginOpen(true)}
      />
      <main key={currentBatch} data-node-id="84:680">
        <HeroBanner batch={currentBatch} />
        <BatchSeatSection batch={currentBatch} stream={stream} onStreamChange={setStream} />
        <WhyChooseUs />
        <LatestBatches batch={currentBatch} onSelectStream={setStream} />
        <TuitionDetails />
        <FaqSection batch={currentBatch} />
      </main>
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
}

export default App;
