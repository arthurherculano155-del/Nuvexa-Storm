import './paineis.scss';

import { jwtDecode } from 'jwt-decode';
import { useEffect, useState } from 'react';

import CadastroLogin from '../../Components/Login-Cadastro/Login-Cadastro.jsx';
import Menu from '../../Components/Shared/Menu/menu.jsx';
import PaineisDisponiveis from '../../Components/Shared/Paineis/painel.jsx';
import Footer from '../../Components/Shared/Rodape/footer.jsx';

export default function Paineis() {
    const [login, setLogin] = useState(false);

    const token = localStorage.getItem("token");
    const usuario = token ? jwtDecode(token) : null;

    useEffect(() => {
        if (!usuario) {
            setLogin(true)
        }
    }, [usuario])
    return (
        <>
            {login ? (
                <CadastroLogin
                    login={true}
                />
            ) :
                (
                    <>
                        <Menu />

                        <section className="paineis-users">
                            <PaineisDisponiveis />
                        </section>

                        <Footer />
                    </>
                )}
        </>
    )
}