import './usuarios.scss'

import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import CadastroLogin from "../../../Components/Login-Cadastro/Login-Cadastro";
import { createPortal } from 'react-dom';
import MenuDash from '../../../Components/Menu-dash/menuDash';
import NotFound from '../../NotFound/notFound';


export default function Usuario() {
    const API_URL = "https://nuvexa-storm-backend.onrender.com";;

    const [login, setLogin] = useState(false);
    const [users, setUsers] = useState([]);

    const [modalExcluir, setModalExcluir] = useState(null)

    const [trocando, setTrocando] = useState(null)

    const [nomeUser, setNomeUser] = useState("");

    const token = localStorage.getItem("token");
    const usuario = token ? jwtDecode(token) : null;

    async function DeletarUser(email) {
        const resposta = await fetch(`${API_URL}/usuario/deletar/${email}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` }
        })

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert(dados.erro);
            return;
        }

        alert(dados.resposta)
        setModalExcluir(null);
    }

    async function trocarCargo(email) {
        setTrocando(email);

        try {
            const resposta = await fetch(`${API_URL}/usuario/trocar-cargo/${email}`, {
                method: "PUT",
                headers: { Authorization: `Bearer ${token}` }
            });

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.erro);
                return;
            }

        } catch (erro) {
            console.error(erro);
        } finally {
            setTrocando(null);
        }
    }

    useEffect(() => {
        if (!usuario) {
            setLogin(true)
        }
    }, [usuario])

    useEffect(() => {
        async function ChamarUsuarios() {
            const usuarios = await fetch(`${API_URL}/usuarios/listar?email=${nomeUser}`, {
                method: "GET",
                headers:
                    { Authorization: `Bearer ${token}` }
            })
            const dados = await usuarios.json();

            setUsers(dados);
        }

        ChamarUsuarios();

        const interval = setInterval(() => {
            ChamarUsuarios()
        }, 2000);

        return () => clearInterval(interval);
    }, [
        API_URL,
        token,
        nomeUser
    ])

    if (!usuario) {
        return <CadastroLogin />;
    }

    if (usuario?.cargo !== 'Admin') {
        return <NotFound />;
    }

    return (
        <>
            {login ? (
                <CadastroLogin
                    login={true}
                />
            ) :
                (
                    <>
                        <MenuDash />
                        <section className='tela-dashboard'>
                            <input
                                type="text"
                                onChange={(e) => setNomeUser(e.target.value)}
                                className='Input-Pesquisa'
                                placeholder='Pesquisa por email'
                            />

                            {Array.isArray(users) ? users.map((usuarioInfo) => (
                                <div
                                    className="usuario-info"
                                    key={usuarioInfo.id_usuario}
                                >
                                    <img
                                        src={usuarioInfo.imagem_perfil}
                                        alt={`Perfil de ${usuarioInfo.nome}`}
                                        className="Perfil-Usuario"
                                    />

                                    <p
                                        className="Nome-Usuario"
                                    >
                                        {usuarioInfo.nome}
                                    </p>

                                    <h3 className='Cargo-Usuario'>
                                        {usuarioInfo.cargo}
                                    </h3>

                                    <p
                                        className="Email-Usuario"
                                    >
                                        {usuarioInfo.email}
                                    </p>

                                    <button
                                        className="troca-cargo"
                                        onClick={() => trocarCargo(usuarioInfo.email)}
                                        disabled={trocando === usuarioInfo.email}
                                    >
                                        <i className=
                                            'fa-solid fa-arrows-rotate'
                                        />
                                    </button>

                                    {usuarioInfo.cargo !== 'Admin' && (
                                        <button
                                            className="deletar-usuario"
                                            onClick={() => {
                                                setModalExcluir(usuarioInfo.email)
                                            }}
                                        >
                                            <i className='fa-solid fa-trash-can' />
                                        </button>
                                    )}

                                    {modalExcluir === usuarioInfo.email && createPortal(
                                        <section className="fundo-modal">
                                            <div className="modal-excluir">
                                                <h3>Excluir usuário?</h3>

                                                <p>
                                                    Tem certeza que deseja excluir {usuarioInfo.nome}?
                                                </p>

                                                <button
                                                    className="confirmar-exclusao"
                                                    onClick={() => DeletarUser(usuarioInfo.email)}
                                                >
                                                    Confirmar
                                                </button>

                                                <button
                                                    className="cancelar-exclusao"
                                                    onClick={() => setModalExcluir(null)}
                                                >
                                                    Cancelar
                                                </button>
                                            </div>
                                        </section>,
                                        document.body
                                    )}
                                </div>
                            )) : (
                                <p>Nenhum usuário encontrado</p>
                            )}
                        </section>
                    </>
                )}
        </>
    )
}