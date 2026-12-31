import { LazyMotion, domAnimation } from 'motion/react';
import { Route, Routes } from 'react-router';
import { Layout } from '../site/Layout';
import * as P from '../site/pages';

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
    <Layout>
      <Routes>
        <Route path="/" element={<P.Inicio />} />
        <Route path="/servicios" element={<P.Servicios />} />
        <Route path="/servicios/:slug" element={<P.ServicioDetalle />} />
        <Route path="/sector-publico" element={<P.SectorPublico />} />
        <Route path="/empresas-adjudicatarias" element={<P.Adjudicatarias />} />
        <Route path="/seguros" element={<P.PaginaSeguros />} />
        <Route path="/empresa" element={<P.Empresa />} />
        <Route path="/ficha-de-proveedor" element={<P.Ficha />} />
        <Route path="/contacto" element={<P.Contacto />} />
        <Route path="/aviso-legal" element={<P.AvisoLegal />} />
        <Route path="/politica-de-privacidad" element={<P.Privacidad />} />
        <Route path="/politica-de-cookies" element={<P.Cookies />} />
        <Route path="*" element={<P.NoEncontrada />} />
      </Routes>
    </Layout>
    </LazyMotion>
  );
}
