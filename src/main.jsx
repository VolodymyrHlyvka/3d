import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { TEXT, IMAGE_MAP } from './content';
import Portfolio from './Portfolio';
import SiteBar from './SiteBar';
import './styles.css';

function Gallery({ gallery, text, language, close, setIndex }) {
  const closeButton = useRef(null);
  const { project, index } = gallery;
  const total = project.images.length;
  const ukrainian = language === 'uk';

  function step(direction) {
    setIndex((current) => (current + direction + total) % total);
  }

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  function handleKeys(event) {
    switch (event.key) {
      case 'Escape':
        event.preventDefault();
        close();
        break;
      case 'ArrowLeft':
        event.preventDefault();
        step(-1);
        break;
      case 'ArrowRight':
        event.preventDefault();
        step(1);
        break;
    }
  }

  return (
    <div className="viewer open" id="viewer" role="dialog" aria-modal="true"
      aria-labelledby="viewerTitle" onKeyDown={handleKeys}>
      <div className="viewer-header">
        <div>
          <div className="viewer-eyebrow">{text[project.kind]}</div>
          <div className="viewer-title" id="viewerTitle">{text[project.title]}</div>
        </div>
        <button className="viewer-close" type="button" ref={closeButton} onClick={close}>
          <span>{text.close}</span><span className="close-x" aria-hidden="true">×</span>
        </button>
      </div>
      <div className="viewer-body">
        <div className="viewer-main">
          <img src={IMAGE_MAP[project.images[index]]}
            alt={`${text[project.title]}, ${ukrainian ? 'ракурс' : 'view'} ${index + 1}`} />
        </div>
        <button type="button" className="viewer-nav viewer-prev" hidden={total === 1}
          aria-label={ukrainian ? 'Попередній рендер' : 'Previous image'} onClick={() => step(-1)}>‹</button>
        <button type="button" className="viewer-nav viewer-next" hidden={total === 1}
          aria-label={ukrainian ? 'Наступний рендер' : 'Next image'} onClick={() => step(1)}>›</button>
      </div>
      <div className="viewer-footer">
        <div className="viewer-count">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</div>
        <div className="viewer-thumbs">
          {project.images.map((image, position) => (
            <button type="button" key={image}
              className={position === index ? 'viewer-thumb active' : 'viewer-thumb'}
              aria-label={`${ukrainian ? 'Переглянути рендер' : 'View image'} ${position + 1}`}
              aria-current={position === index} onClick={() => setIndex(() => position)}>
              <img alt="" src={IMAGE_MAP[image]} />
            </button>
          ))}
        </div>
        <div className="viewer-hint">{text.viewerHint}</div>
      </div>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState('en');
  const [gallery, setGallery] = useState(null);
  const opener = useRef(null);
  const text = TEXT[language];
  const isOpen = gallery !== null;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (!isOpen) opener.current?.focus();
  }, [isOpen]);

  function openProject(event, project, image = project.images[0]) {
    opener.current = event.currentTarget;
    setGallery({ project, index: project.images.indexOf(image) });
  }

  function setIndex(update) {
    setGallery((current) => ({ ...current, index: update(current.index) }));
  }

  const barProps = { text, language, setLanguage };
  return (
    <>
      <div inert={isOpen}>
        <div className="grain" aria-hidden="true" />
        <SiteBar {...barProps} />
        <Portfolio text={text} openProject={openProject} />
        <SiteBar {...barProps} footer />
      </div>
      {gallery && <Gallery gallery={gallery} text={text} language={language}
        close={() => setGallery(null)} setIndex={setIndex} />}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
