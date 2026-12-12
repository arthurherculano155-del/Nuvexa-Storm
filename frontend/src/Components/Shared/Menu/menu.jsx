import { Link, NavLink } from 'react-router-dom';
import './menu.scss';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { jwtDecode } from 'jwt-decode';
import PaineisDisponiveis from '../Paineis/painel';

export default function Menu() {
    const API_URL = "https://nuvexa-storm-backend.onrender.com";;

    const token = localStorage.getItem("token");

    const [usuario, setUsuario] = useState(() => {
        try {
            const token = localStorage.getItem("token");
            const usuarioSalvo = localStorage.getItem("usuario");

            return usuarioSalvo
                ? JSON.parse(usuarioSalvo)
                : token
                    ? jwtDecode(token)
                    : null;
        } catch {
            return null;
        }
    });

    const [personalizacaoModal, setpersonalizacaoModal] = useState(false);
    const [modalSair, setModalSair] = useState(false);

    const [carrinho, setCarrinho] = useState(false);

    const [nomeUsuario, setNomeUsuario] = useState(usuario?.nome || "");
    const [fotoPerfil, setFotoPerfil] = useState(null);
    const [perfilUsuario, setPerfilUsuario] = useState(
        usuario?.imagem_perfil || ""
    );

    const [pedidos, setPedidos] = useState(0);

    const [carregando, setCarregando] = useState(false);

    const [menuMobile, setMenuMobile] = useState(false);
    const [mobile, setMobile] = useState(false);

    const isAdmin = usuario?.cargo === 'Admin';

    function Sair() {
        localStorage.removeItem("token");

        window.location.reload();
    }

    function SelecionarFoto(e) {
        const arquivo = e.target.files[0];

        if (!arquivo) return;

        const formatosPermitidos = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!formatosPermitidos.includes(arquivo.type)) {
            alert("Formato inválido. Utilize JPG, PNG ou WEBP.");
            e.target.value = "";
            return;
        }

        if (arquivo.size > 5 * 1024 * 1024) {
            alert("A imagem deve ter no máximo 5 MB.");
            e.target.value = "";
            return;
        }

        setFotoPerfil(arquivo ? arquivo : usuario?.imagem_perfil);
        setPerfilUsuario(URL.createObjectURL(arquivo));
    }

    async function SalvarAlteracoes() {
        if (carregando) return;

        setCarregando(true);

        try {
            const formulario = new FormData();

            formulario.append(
                "nome",
                nomeUsuario || usuario?.nome
            );

            if (fotoPerfil) {
                formulario.append("foto", fotoPerfil);
            }

            const resposta = await fetch(
                `${API_URL}/usuario/atualizar`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    body: formulario
                }
            );

            const dados = await resposta.json();

            if (!resposta.ok) {
                alert(dados.erro || "Erro ao atualizar informações.");
                return;
            }

            const imagemAtualizada =
                dados.imagem_url ||
                dados.usuario?.imagem_perfil ||
                usuario?.imagem_perfil;

            const usuarioAtualizado = {
                ...usuario,
                nome: nomeUsuario || usuario?.nome,
                imagem_perfil: imagemAtualizada
            };

            setUsuario(usuarioAtualizado);
            setPerfilUsuario(imagemAtualizada);
            setNomeUsuario(usuarioAtualizado.nome);
            setFotoPerfil(null);

            alert("Informações atualizadas com sucesso!");

            setpersonalizacaoModal(false);
        }
        catch (err) {
            console.error(err);
            alert("Erro ao atualizar informações.");
        }
        finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        async function ContarPedidos() {
            const resposta = await fetch(`${API_URL}/paineis/carrinho/contar`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const dados = await resposta.json();

            if (!resposta.ok)
                return;

            setPedidos(dados);
        }

        ContarPedidos();

        const interval = setInterval(() => {
            ContarPedidos();
        }, 2000)

        return () => clearInterval(interval);
    }, [pedidos, token])

    useEffect(() => {
        const media = window.matchMedia("(max-width: 1024px)");

        function verificarTela() {
            setMobile(media.matches);

            if (!media.matches) {
                setMenuMobile(false);
            }
        }

        verificarTela();

        media.addEventListener("change", verificarTela);

        return () => media.removeEventListener("change", verificarTela);
    }, []);

    useEffect(() => {
        return () => {
            if (perfilUsuario?.startsWith("blob:")) {
                URL.revokeObjectURL(perfilUsuario);
            }
        };
    }, [perfilUsuario]);

    return (
        <>
            {mobile && (
                <button
                    className="abrir-menu"
                    onClick={() => setMenuMobile(!menuMobile)}
                    aria-label={menuMobile ? "Fechar menu" : "Abrir menu"}
                >
                    <i className={`fa-solid ${menuMobile ? 'fa-xmark' : 'fa-bars'}`} />
                </button>
            )}

            {mobile && menuMobile && (
                <div
                    className="fundo-menu-mobile"
                    onClick={() => setMenuMobile(false)}
                />
            )}

            <main
                className={`menu ${mobile ? 'menu-mobile' : 'menu-desktop'} ${menuMobile ? 'menu-aberto' : ''}`}
            >
                <div className="perfil-nome">
                    <img
                        src="./Assets/Images/Nuvexa-Logo.png"
                        alt="Logo Nuvexa Storm"
                    />

                    <h3>
                        Nuvexa <br />
                        <span>Storm</span>
                    </h3>
                </div>

                <div className="links">
                    <NavLink
                        to="/"
                        className={({ isActive }) => isActive ? "Ativo" : ""}
                        onClick={() => setMenuMobile(false)}
                    >
                        <i className="fa-solid fa-house" />
                        Início
                    </NavLink>

                    <NavLink
                        to="/paineis"
                        className={({ isActive }) => isActive ? "Ativo" : ""}
                        onClick={() => setMenuMobile(false)}
                    >
                        <i className="fa-solid fa-gamepad" />
                        Painéis
                    </NavLink>

                    <NavLink
                        to="/novidades"
                        className={({ isActive }) => isActive ? "Ativo" : ""}
                        onClick={() => setMenuMobile(false)}
                    >
                        <i className="fa-solid fa-bolt" />
                        Novidades
                    </NavLink>

                    <NavLink
                        to="/suporte"
                        className={({ isActive }) => isActive ? "Ativo" : ""}
                        onClick={() => setMenuMobile(false)}
                    >
                        <i className="fa-solid fa-headset" />
                        Suporte
                    </NavLink>
                </div>

                <div
                    className="area-usuario"
                    onClick={() => setpersonalizacaoModal(true)}
                >
                    <img
                        src={
                            usuario?.imagem_perfil ||
                            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpceVBBEFImlWrcDEVDWyMUmWN18oiAjGis2UnsdOSIA&s=10"
                        }
                        alt={`Foto de perfil de ${usuario?.nome}`}
                    />

                    <h2>{usuario?.nome}</h2>
                </div>

                {isAdmin && (
                    <Link
                        to='/dashboard/usuarios'
                    >
                        <button
                            className="dashboard-admin"
                        >
                            Painel administrativo
                        </button>
                    </Link>
                )}

                <button
                    className="carrinho-compras"
                    onClick={() => setCarrinho(true)}
                >
                    <i className="fa-solid fa-cart-shopping" />

                    <div className="num-pedidos">
                        {pedidos > 0 && (
                            <h3 className="num-pedidos-contador">
                                {pedidos}
                            </h3>
                        )}
                    </div>
                </button>

                <button
                    className="botao-sair"
                    onClick={() => setModalSair(true)}
                    aria-label="Sair da conta"
                >
                    <i className="fa-solid fa-right-from-bracket" />
                </button>

                {modalSair && createPortal(
                    <section className="fundo-modal">
                        <article className="modal-sair">
                            <img
                                src="./Assets/Images/Nuvexa-Logo.png"
                                alt="Logo Nuvexa Storm"
                            />

                            <h2>
                                Tem certeza que deseja sair de sua conta, {usuario?.nome}?
                            </h2>

                            <button
                                className="sair-confirmar"
                                onClick={Sair}
                            >
                                Sim
                            </button>

                            <button
                                className="sair-confirmar"
                                onClick={() => setModalSair(false)}
                            >
                                Não
                            </button>
                        </article>
                    </section>,
                    document.body
                )}

                {personalizacaoModal && createPortal(
                    <section className="fundo-modal">
                        <button
                            className="fechar-modal"
                            onClick={() => setpersonalizacaoModal(false)}
                            aria-label="Fechar personalização"
                        >
                            <i className="fa-solid fa-xmark" />
                        </button>

                        <article className="personalizar-perfil">
                            <div className="personalizar-visualizacao">
                                <img
                                    src={
                                        perfilUsuario ||
                                        usuario?.imagem_perfil
                                    }
                                    alt={`Perfil de ${usuario?.nome}`}
                                />

                                <h3>{nomeUsuario || usuario?.nome}</h3>

                                <p>{usuario?.email}</p>
                            </div>

                            <div className="personalizar-informacoes">
                                <label>
                                    Nome

                                    <input
                                        className="input-personalizacao"
                                        maxLength={15}
                                        type="text"
                                        value={nomeUsuario}
                                        placeholder="Insira como deseja ser chamado"
                                        onChange={(e) => setNomeUsuario(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                SalvarAlteracoes();
                                            }
                                        }}
                                    />
                                </label>

                                <label className="foto-perfil">
                                    Foto de perfil
                                </label>

                                <label className="input-perfil-container">
                                    <input
                                        className="input-perfil"
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        onChange={SelecionarFoto}
                                        disabled={carregando}
                                    />

                                    <span>
                                        <i className="fa-solid fa-cloud-arrow-up" />
                                        Selecionar foto de perfil
                                    </span>
                                </label>

                                <button
                                    className="salvar-alterações"
                                    onClick={SalvarAlteracoes}
                                    disabled={carregando}
                                >
                                    {!carregando ? "Salvar alterações" : "Salvando..."}
                                </button>
                            </div>
                        </article>
                    </section>,
                    document.body
                )}

                {carrinho && createPortal(
                    <section className="fundo-modal">
                        <button
                            className="fechar-modal"
                            onClick={() => setCarrinho(false)}
                        >
                            <i className="fa-solid fa-xmark" />
                        </button>

                        <div className="carrinho-compras">
                            <div className="informacao">
                                <i className="fa-solid fa-cart-shopping" />
                                <h1 className='carrinho-info'>
                                    Carrinho de painéis
                                </h1>
                            </div>

                            <div className="paineis-carrinho">
                                <PaineisDisponiveis
                                    Carrinho={true}
                                />
                            </div>
                        </div>
                    </section>,
                    document.body
                )}
            </main>
        </>
    );
}