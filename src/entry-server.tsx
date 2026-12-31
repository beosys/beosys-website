import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './app/App';
export { EMPRESA, NO_ENCONTRADA, PAGINAS, SITE } from './site/data';

export const render = (ruta: string) => renderToString(<StaticRouter location={ruta}><App /></StaticRouter>);
