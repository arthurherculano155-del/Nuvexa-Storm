import { useEffect, useState } from 'react';
import './novidades.scss';

import { jwtDecode } from 'jwt-decode';

import CadastroLogin from '../../Components/Login-Cadastro/Login-Cadastro.jsx';
import Menu from '../../Components/Shared/Menu/menu.jsx';
import NovidadesDisponiveis from '../../Components/Shared/Novidades/novidades.jsx';
import Footer from '../../Components/Shared/Rodape/footer.jsx';

export default function Novidades(){
    const [login, setLogin] = useState(false);

    const token = localStorage.getItem("token");
    const usuario = token ? jwtDecode(token) : null;

    useEffect(() => {
        if(!usuario){
            setLogin(true)
        }
    }, [usuario])
    return(
        <>
            {login ? (
                <CadastroLogin
                    login={true}
                />
            ) :
            (
                <>
                    <Menu />

                    <section className="novidades-disponiveis">
                        <NovidadesDisponiveis />
                    </section>

                    <Footer />
                </>
            )}
        </>
    )
}