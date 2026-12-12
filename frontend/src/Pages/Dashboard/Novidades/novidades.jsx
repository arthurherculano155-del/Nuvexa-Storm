import './novidades.scss';
import MenuDash from '../../../Components/Menu-dash/menuDash';
import { jwtDecode } from 'jwt-decode';
import { useEffect, useState } from 'react';
import NotFound from '../../NotFound/notFound';
import NovidadesDisponiveis from '../../../Components/Shared/Novidades/novidades';

export default function NovidadesDash() {
    const API_URL = "https://nuvexa-storm-backend.onrender.com";;

    const token = localStorage.getItem("token");
    const usuario = token ? jwtDecode(token) : null;

    const [titulo, setTitulo] = useState("");
    const [mensagem, setMensagem] = useState("");

    const [postando, setPostando] = useState(false);

    async function postarNovidade(e) {
        e.preventDefault();
        setPostando(true);

        const resposta = await fetch(`${API_URL}/novidade`, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                titulo: titulo,
                mensagem: mensagem
            })
        })

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert(`Erro ao postar novidade: ${dados.erro}`)
            return;
        }

        alert(`Novidade publicada com sucesso com id ${dados.ID}`);

        setTitulo("");
        setMensagem("");

        setPostando(false);
    }

    useEffect(() => {
        if (usuario?.cargo !== 'Admin')
            return <NotFound />
    }, [usuario])

    return (
        <>
            <MenuDash />

            <section className="postar-painel">
                <div className="info-postagem">
                    <i className="fa-solid fa-n" />
                    Postar Novidade
                </div>

                <div className="inputs-info">
                    <form onSubmit={postarNovidade}>
                        <label>
                            Título da novidade <br />
                            <input
                                type="text"
                                className='painel-info'
                                placeholder='Título da novidade'
                                onChange={(e) => setTitulo(e.target.value)}
                                value={titulo}
                                required
                            />
                        </label>

                        <label>
                            Mensagem da novidade <br />
                            <input
                                type="text"
                                className='painel-info'
                                placeholder='Mensagem da novidade'
                                onChange={(e) => setMensagem(e.target.value)}
                                value={mensagem}
                                required
                            />
                        </label>

                        <input
                            type="submit"
                            className='botao-postar'
                            value={!postando ? "Postar painel" : "Postando..."}
                            disabled={postando}
                        />
                    </form>
                </div>
            </section>

            <section className="Novidades-Disp">
                <NovidadesDisponiveis />
            </section>
        </>
    )
}