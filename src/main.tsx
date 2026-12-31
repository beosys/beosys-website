import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './app/App';
import '@fontsource-variable/archivo/wdth.css';
import './styles/site.css';

const raiz = document.getElementById('root')!;
const app = <BrowserRouter><App /></BrowserRouter>;
if (raiz.firstElementChild) hydrateRoot(raiz, app);
else createRoot(raiz).render(app);
