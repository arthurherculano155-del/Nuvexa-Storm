import './suporte.scss';

import CadastroLogin from '../../Components/Login-Cadastro/Login-Cadastro.jsx';
import Menu from '../../Components/Shared/Menu/menu.jsx';

import { useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';

export default function Suporte() {
    const API_URL = "https://nuvexa-storm-backend.onrender.com";;
    const [login, setLogin] = useState(false);

    const token = localStorage.getItem("token");
    const usuario = token ? jwtDecode(token) : null;

    const [discord, setDiscord] = useState('');
    const [duvida, setDuvida] = useState('');

    const [letras, setLetras] = useState(0);
    const [letras2, setLetras2] = useState(0);

    async function enviarSuportePedido(e){
        e.preventDefault();
        const resposta = await fetch(`${API_URL}/usuario/suporte`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                nick_discord: discord,
                mensagem: duvida
            })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert('Erro ao enviar pedido de suporte: ' + dados.erro);
            return;
        }

        alert('Pedido de suporte enviado com sucesso!');
        setDiscord('');
        setDuvida('');
        setLetras(0);
        setLetras2(0);
    }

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

                        <section className="informacoes">
                            <h2>Suporte</h2>
                            <p>Você precisa estar no nosso servidor do Discord para ser atendido.</p>

                            <form 
                                className='form-suporte'
                                onSubmit={(e) => enviarSuportePedido(e)}
                            >
                                <label>Nick do Discord: <br />
                                    <input
                                        type="text"
                                        id="discord"
                                        placeholder='Insira seu nick do Discord'
                                        className='input-discord'
                                        maxLength={100}
                                        value={discord}
                                        required
                                        onChange={(e) => { 
                                            setDiscord(e.target.value); 
                                            setLetras(e.target.value.length);
                                        }}
                                    /> <br />
                                    <p>{letras}/100</p>
                                </label> <br />

                                <label>Dúvida: <br />
                                    <textarea
                                        placeholder='Digite sua dúvida'
                                        className='input-duvida'
                                        required
                                        value={duvida}
                                        maxLength={4000}
                                        onChange={(e) => { 
                                            setDuvida(e.target.value); 
                                            setLetras2(e.target.value.length);
                                        }}
                                    /> <br />
                                    <p>{letras2}/4000</p>
                                </label>

                                    <input 
                                        type="submit"
                                        className='btn-enviar'
                                        value="Enviar"
                                    />
                            </form>
                        </section>
                    </>
                )}
        </>
    )
}