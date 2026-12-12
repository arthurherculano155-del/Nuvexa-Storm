import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Inicio from './Pages/Inicio/inicio.jsx';
import Novidades from './Pages/Novidades/novidades.jsx';
import Paineis from './Pages/Paineis/paineis.jsx';
import Suporte from './Pages/Suporte/suporte.jsx';

import Usuarios from './Pages/Dashboard/Usuarios/usuarios.jsx';
import PaineisDash from './Pages/Dashboard/Paineis/paineis.jsx';
import NovidadesDash from './Pages/Dashboard/Novidades/novidades.jsx';
import SuporteDash from './Pages/Dashboard/Suporte/suporte.jsx';

import NotFound from './Pages/NotFound/notFound.jsx';

export function Rotear() {
    return (
        <React.StrictMode>
            <BrowserRouter>
                <Routes>

                    <Route path='/' element={< Inicio />} />
                    <Route path='/novidades' element={< Novidades />} />
                    <Route path='/paineis' element={< Paineis />} />
                    <Route path='/suporte' element={< Suporte />} />


                    <Route path='/dashboard/usuarios' element={< Usuarios />} />
                    <Route path='/dashboard/paineis' element={< PaineisDash />} />
                    <Route path='/dashboard/novidades' element={< NovidadesDash />} />
                    <Route path='/dashboard/suporte' element={< SuporteDash />} />


                    <Route path='*' element={< NotFound />} />
                    

                </Routes>
            </BrowserRouter>
        </React.StrictMode>
    )
}