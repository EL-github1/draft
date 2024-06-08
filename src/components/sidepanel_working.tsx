import React, { useEffect, useRef } from 'react';

function SidePanel() {
  const rootElementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rootElement = document.createElement('div');
    rootElement.style.setProperty('all', 'initial');

    const className = 'sidebar';
    const width = 400;
    const rootShadow = rootElement.attachShadow({ mode: 'closed' });
    rootShadow.innerHTML = `
      <style>
        .${className} {
          height: 100vh;
          width: ${width}px;
          position: fixed;
          top: 0px;
          background-color: white;
          transition: right 0.15s ease-in;
          transition-delay: 0.3s;
          z-index: ${Number.MAX_SAFE_INTEGER}
        }
      </style>
      <div class="${className}">
        Hello there!
      </div>
    `;
    const sidebar = rootShadow.querySelector(`.${className}`) as HTMLDivElement;
    sidebar.style.setProperty('right', `${-width}px`);

    if (rootElementRef.current) {
      rootElementRef.current.appendChild(rootElement);
    }

    return () => {
      if (rootElementRef.current) {
        rootElementRef.current.removeChild(rootElement);
      }
    };
  }, []);

  return <div ref={rootElementRef}></div>;
}

export default SidePanel;
