import { h, render } from 'preact';
import { useEffect, useState } from 'preact/hooks';
import { ControlbarP } from './components/ControlbarPopup'; // Import the Controlbar component
import {  getPopupTextArea } from '../tools/elementFinder'
let textArea: HTMLTextAreaElement | null
textArea=getPopupTextArea();
const App = () => {
  const [textarea, setTextarea] = useState<HTMLTextAreaElement | null>(null);

  return (
    <div>
      <ControlbarP textarea={textArea} />
    </div>
  );
};

// Render the App component into the specified DOM element
const rootElement = document.getElementById('controlbar');
if (rootElement) {
  render(<App />, rootElement);
}