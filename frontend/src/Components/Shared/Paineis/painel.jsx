import './painel.scss';
import Fuse from 'fuse.js';

import { QRCodeSVG } from 'qrcode.react';
import { jwtDecode } from 'jwt-decode';
import { createPortal } from 'react-dom';
import { useEffect, useMemo, useState } from 'react';

export default function PaineisDisponiveis({
    Carrinho = false
}) {
    const API_URL = "https://nuvexa-storm-backend.onrender.com";;

    const token = localStorage.getItem("token");
    const usuario = token ? jwtDecode(token) : null;

    const [paineis, setPaineis] = useState([]);
    const [modalExcluir, setModalExcluir] = useState(null);

    const [codigoPix, setCodigoPix] = useState(null);

    const [modalComprar, setModalComprar] = useState(null);

    const [pesquisaPainel, setPesquisaPainel] = useState("");
    const [pesquisa, setPesquisa] = useState("");

    const [excluirCarrinho, setExcluirCarrinho] = useState(null);

    const paineisFiltrados = useMemo(() => {
        const termo = pesquisaPainel.trim();

        if (!termo)
            return paineis;

        const fuse = new Fuse(paineis, {
            keys: [
                { name: "nome", weight: 0.5 },
                { name: "categoria", weight: 0.4 },
                { name: "preco", weight: 0.3 },
                { name: "descricao", weight: 0.15 }
            ],
            threshold: 0.4,
            ignoreLocation: true
        })
        return fuse.search(termo).map((resultado) => resultado.item)
    }, [paineis, pesquisaPainel]);

    async function DeletarCarrinho(id) {
        const resposta = await fetch(`${API_URL}/carrinho/deletar`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                painel: id
            })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert(`Erro ao remover item do carrinho: ${dados.erro}`);
            return;
        };

        setPaineis((prev) =>
            prev.filter((painel) => painel.id_painel !== id)
        );

        setExcluirCarrinho(null);
    }

    async function DeletarPainel(id) {
        if (Carrinho) return;

        const resposta = await fetch(`${API_URL}/painel/deletar/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert(dados.erro);
            return;
        }

        setCodigoPix(dados.codigo_pix);
    }

    async function AdicionarCarrinho(painel) {
        const resposta = await fetch(`${API_URL}/painel/carrinho`, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                painel: painel
            })
        })

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert(`Erro ao adicionar ao carrinho: ${dados.erro}`);
            return;
        }
    }

    useEffect(() => {
        if (!Carrinho) return;

        async function getPaineisCarrinho() {
            const resposta = await fetch(`${API_URL}/paineis/usuario`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const dados = await resposta.json();

            if (!resposta.ok)
                return;

            setPaineis(dados);
        }

        getPaineisCarrinho();

        const interval = setInterval(() => {
            getPaineisCarrinho();
        }, 2000);

        return () => clearInterval(interval);
    }, [Carrinho, token, API_URL]);

    async function ComprarPainel(id) {
        const resposta = await fetch(`${API_URL}/gerar-pix/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        const dados = await resposta.json();

        if (!resposta.ok)
            return;

        setCodigoPix(dados.codigo_pix);
    }

    useEffect(() => {
        if (Carrinho) return;

        async function ChamarPaineis() {
            const resposta = await fetch(`${API_URL}/paineis/listar?categoria=`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const dados = await resposta.json();

            if (!resposta.ok) return;

            setPaineis(dados);
        }

        ChamarPaineis();

        const interval = setInterval(() => {
            ChamarPaineis();
        }, 2000);

        return () => clearInterval(interval);
    }, [Carrinho, token, API_URL]);

    useEffect(() => {
        if (!pesquisa) {
            setPesquisaPainel("")
        }
    }, [pesquisa])

    return (
        <>
            <div className="area-pesquisa">
                <div className="pesquisas-categorias">
                    <button
                        className={`pesquisa-categoria ${!pesquisaPainel ? "Ativo" : ""}`}
                        onClick={(e) => setPesquisaPainel(e.target.value)}
                        value=""
                    >
                        Todos
                    </button>

                    <button
                        className={`pesquisa-categoria ${pesquisaPainel.toLowerCase().includes("roblox") ? "Ativo" : ""}`}
                        onClick={(e) => setPesquisaPainel(e.target.value)}
                        value="Roblox"
                    >
                        Roblox
                    </button>

                    <button
                        className={`pesquisa-categoria ${pesquisaPainel.toLowerCase().includes("free fire") ? "Ativo" : ""}`}
                        onClick={(e) => setPesquisaPainel(e.target.value)}
                        value="Free Fire"
                    >
                        Free Fire
                    </button>

                    <button
                        className={`pesquisa-categoria ${pesquisaPainel.toLowerCase().includes("blood strike") ? "Ativo" : ""}`}
                        onClick={(e) => setPesquisaPainel(e.target.value)}
                        value="Blood Strike"
                    >
                        Blood Strike
                    </button>
                </div>

                <div className="pesquisar-nome">
                    <input
                        type="text"
                        className='Input-Pesquisar'
                        placeholder='Pesquisa por nome'
                        onChange={(e) => setPesquisa(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                setPesquisaPainel(e.target.value)
                            }
                        }}
                    />

                    <button
                        className="pesquisa"
                        onClick={() => setPesquisaPainel(pesquisa)}
                    >
                        <i className="fa-solid fa-magnifying-glass" />
                    </button>
                </div>
            </div>

            <div className="paineis-container">
                {paineisFiltrados.length > 0 ? (
                    paineisFiltrados.map((painel) => (
                        <div className="painel-infos">
                            {usuario.cargo === 'Admin' ? (
                                <button
                                    className="comprar-modal"
                                    onClick={() => setModalExcluir(painel.id_painel)}
                                >
                                    <i className='fa-solid fa-trash-can' />
                                </button>
                            ) : (
                                !Carrinho && (
                                    <button
                                        className="comprar-modal roxo"
                                        onClick={() => AdicionarCarrinho(painel.id_painel)}
                                    >
                                        <i className="fa-solid fa-cart-shopping" />
                                    </button>
                                )
                            )}

                            {Carrinho && (
                                <button
                                    className="comprar-modal"
                                    onClick={() => setExcluirCarrinho(painel.id_painel)}
                                >
                                    <i className='fa-solid fa-trash-can' />
                                </button>
                            )}


                            <img
                                src={painel.imagem_painel}
                                alt="Imagem do painel"
                                className="imagem-painel"
                            />

                            <h2 className="nome-painel">
                                {painel.nome}
                            </h2>

                            <p className="categoria-painel">
                                {painel.categoria}
                            </p>

                            <p className="descricao-painel">
                                {painel.descricao}
                            </p>

                            <p>A partir de</p>
                            <h2>
                                R$ {painel.preco.toFixed(2)}
                            </h2>
                            <p>À vista no pix</p>

                            <button
                                className="comprar"
                                onClick={() => {
                                    setModalComprar(painel.id_painel);
                                    ComprarPainel(painel.id_painel);
                                }}
                            >
                                Comprar Painel
                            </button>


                            {modalComprar === painel.id_painel && codigoPix && createPortal(
                                <section
                                    className="fundo-modal"
                                    onClick={(e) => {
                                        if (e.target === e.currentTarget) {
                                            setModalComprar(null);
                                            setCodigoPix(null);
                                        }
                                    }}
                                >
                                    <div className="modal-comprar">

                                        <button
                                            className="fechar-modal"
                                            onClick={() => {
                                                setModalComprar(null);
                                                setCodigoPix(null);
                                            }}
                                            aria-label="Fechar modal"
                                        >
                                            <i className="fa-solid fa-xmark" />
                                        </button>

                                        <div className="modal-comprar-produto">

                                            <div className="imagem-container-comprar">
                                                <img
                                                    src={painel.imagem_painel}
                                                    alt="Imagem do painel"
                                                    className="imagem-painel-comprar"
                                                />

                                                <span className="selo-pagamento">
                                                    <i className="fa-solid fa-shield-halved" />
                                                    Compra segura
                                                </span>
                                            </div>

                                            <div className="informacoes-comprar">

                                                <span className="categoria-comprar">
                                                    <i className="fa-solid fa-bag-shopping" />
                                                    RESUMO DA COMPRA
                                                </span>

                                                <h2 className="nome-painel-comprar">
                                                    {painel.nome}
                                                </h2>

                                                <h3 className="categoria-painel">
                                                    {painel.categoria}
                                                </h3>

                                                <div className="preco-container-comprar">
                                                    <span>Valor total</span>

                                                    <h2 className="preco-painel-comprar">
                                                        {painel.preco.toLocaleString('pt-BR', {
                                                            style: 'currency',
                                                            currency: 'BRL'
                                                        })}
                                                    </h2>
                                                </div>
                                            </div>

                                        </div>

                                        <div className="modal-comprar-pix">

                                            <div className="cabecalho-pix">
                                                <div className="icone-pix">
                                                    <i className="fa-brands fa-pix" />
                                                </div>

                                                <div>
                                                    <h3>Finalize seu pagamento</h3>
                                                    <p>Escaneie o QR Code ou copie o código PIX.</p>
                                                </div>
                                            </div>

                                            <div className="conteudo-pix">

                                                <div className="qr-container">
                                                    <QRCodeSVG
                                                        size={180}
                                                        value={codigoPix}
                                                        level="H"
                                                    />

                                                    <span>
                                                        <i className="fa-solid fa-mobile-screen-button" />
                                                        Escaneie com seu banco
                                                    </span>
                                                </div>

                                                <div className="informacoes-pix">

                                                    <div className="pix-status">
                                                        <span className="status-indicador" />
                                                        Aguardando pagamento
                                                    </div>

                                                    <h4>PIX Copia e Cola</h4>

                                                    <p>
                                                        Se preferir, copie o código abaixo e cole no
                                                        aplicativo do seu banco.
                                                    </p>

                                                    <div className="area-pix">

                                                        <p>{codigoPix}</p>

                                                        <button
                                                            className="copiar-codigo"
                                                            onClick={() => {
                                                                navigator.clipboard.writeText(codigoPix);
                                                            }}
                                                            aria-label="Copiar código PIX"
                                                            title="Copiar código PIX"
                                                        >
                                                            <i className="fa-solid fa-copy" />
                                                        </button>

                                                    </div>

                                                    <div className="aviso-pix">
                                                        <i className="fa-solid fa-circle-info" />
                                                        Confira o valor antes de confirmar o pagamento.
                                                    </div>

                                                    <button
                                                        className='Confirmar-Pagamento'
                                                        onClick={() => {
                                                            if(Carrinho)
                                                                DeletarCarrinho(painel.id_painel)

                                                            alert("Aproveite sua compra e volte sempre!");
                                                        }}
                                                    >
                                                        <i className='fa-solid fa-check' />
                                                        Já comprei e mostrei o comprovante para um adm
                                                    </button>

                                                </div>

                                            </div>

                                        </div>

                                        <div className="rodape-modal-comprar">
                                            <i className="fa-solid fa-shield-halved" />
                                            Ambiente de pagamento protegido
                                        </div>

                                    </div>
                                </section>,
                                document.body
                            )}

                            {modalExcluir === painel.id_painel && createPortal(
                                <section className="fundo-modal">
                                    <div className="modal-excluir">
                                        <h3>Excluir painel?</h3>

                                        <p>
                                            Tem certeza que deseja excluir {painel.nome}?
                                        </p>

                                        <button
                                            className="confirmar-exclusao"
                                            onClick={() => DeletarPainel(painel.id_painel)}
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

                            {excluirCarrinho === painel.id_painel && createPortal(
                                <section className="fundo-modal">
                                    <div className="modal-excluir">
                                        <h3>Excluir painel?</h3>

                                        <p>
                                            Tem certeza que deseja remover {painel.nome} do seu carrinho?
                                        </p>

                                        <button
                                            className="confirmar-exclusao"
                                            onClick={() => DeletarCarrinho(painel.id_painel)}
                                        >
                                            Confirmar
                                        </button>

                                        <button
                                            className="cancelar-exclusao"
                                            onClick={() => setExcluirCarrinho(null)}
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
                    <p>Nenhum painel encontrado.</p>
                )}
            </div>
        </>
    );
}