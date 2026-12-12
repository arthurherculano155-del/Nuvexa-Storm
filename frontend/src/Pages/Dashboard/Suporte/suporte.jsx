import './suporte.scss';

import { jwtDecode } from "jwt-decode";

import MenuDash from "../../../Components/Menu-dash/menuDash";
import CadastroLogin from "../../../Components/Login-Cadastro/Login-Cadastro";
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import NotFound from '../../NotFound/notFound';

export default function SuporteDash() {
    const API_URL = "https://nuvexa-storm-backend.onrender.com";;

    const [finalizar, setFinalizar] = useState(null);

    const [suportePedido, setSuportePedido] = useState([]);

    const token = localStorage.getItem("token");
    const usuario = token ? jwtDecode(token) : null;

    async function FinalizarPedido(id) {
        const resposta = await fetch(`${API_URL}/suporte/finalizar/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert(dados.erro);
            return;
        }

        alert(dados.resposta);
    }

    useEffect(() => {
        async function getPedidosSuporte() {
            try {
                const resposta = await fetch(`${API_URL}/usuario/suporte/pedidos`, {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` }
                });

                const dados = await resposta.json();

                setSuportePedido(dados);

            } catch (error) {
                console.error("Erro ao buscar pedidos de suporte:", error);
            }
        }

        const interval = setInterval(() => {
            getPedidosSuporte();
        }, 3000);

        getPedidosSuporte();

        return () => clearInterval(interval);
    }, [
        token
    ])

    if (!usuario) {
        return (
            <CadastroLogin />
        );
    }

    if (usuario?.cargo !== 'Admin') {
        return <NotFound />;
    }
    return (
        <div>
            <MenuDash />

            <section className="informacoes-pedidos-suporte">
                {suportePedido.length > 0 ? (
                    suportePedido.map((pedido) => (
                        <div
                            key={pedido.id_suporte}
                            className='usuario-pedido'
                        >
                            <div className="user-info">
                                <img
                                    src={pedido.imagem_perfil}
                                    alt="Foto do usuário"
                                />

                                <h2>{pedido.nome}</h2>
                                <h3>{pedido.email}</h3>
                            </div>

                            <div className="informacoes-suporte">
                                <h1>Nick Discord: {pedido.nick_discord}</h1>

                                <div className="mensagem-pedido">
                                    <p>{pedido.mensagem}</p>
                                </div>
                            </div>

                            <button
                                onClick={() => setFinalizar(pedido.id_suporte)}
                                className='finalizar-suporte'
                            >
                                <i className="fa-solid fa-check" />
                                Marcar pedido de suporte como finalizado
                            </button>


                            {finalizar === pedido.id_suporte && createPortal(
                                <section className="fundo-modal">
                                    <div className="modal-excluir">
                                        <h3>Finalizar pedido?</h3>

                                        <p>
                                            Tem certeza que deseja finalizar o pedido de {pedido.email}?
                                        </p>

                                        <button
                                            className="confirmar-exclusao"
                                            onClick={() => FinalizarPedido(pedido.id_suporte)}
                                        >
                                            Confirmar
                                        </button>

                                        <button
                                            className="cancelar-exclusao"
                                            onClick={() => setFinalizar(null)}
                                        >
                                            Cancelar
                                        </button>
                                    </div>
                                </section>,
                                document.body
                            )}
                        </div>
                    ))
                ) : (
                    <h3>Nenhum pedido de suporte no momento...</h3>
                )}
            </section>
        </div>
    );
}