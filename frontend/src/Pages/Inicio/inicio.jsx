
import { useEffect, useState } from 'react';
import './inicio.scss';

import CadastroLogin from '../../Components/Login-Cadastro/Login-Cadastro.jsx';
import Menu from '../../Components/Shared/Menu/menu.jsx';
import Hero from '../../Components/Shared/Hero-Section/hero.jsx';
import Footer from '../../Components/Shared/Rodape/footer.jsx';

import { jwtDecode } from 'jwt-decode';

export default function Inicio() {
    const [login, setLogin] = useState(false);

    const token = localStorage.getItem("token");
    const usuario = token ? jwtDecode(token) : null;

    useEffect(() => {
        if (!usuario) {
            setLogin(true);
        }
    }, [usuario]);

    return (
        <>
            {login ? (
                <CadastroLogin login={true} />
            ) : (
                <>
                    <Menu />

                    <main className="inicio">

                        <Hero
                            mensagem="Domine o jogo,"
                            mensagem_span="Desbloqueie o impossível"
                            descricao="Uma plataforma de produtos digitais, ferramentas e soluções para transformar sua experiência."
                            botoes={true}
                        />

                        <section className="funcionamento">
                            <div className="funcionamento-titulo">
                                <span className="tag">PROCESSO DE COMPRA</span>

                                <h2>
                                    Como <span>funciona?</span>
                                </h2>

                                <p>
                                    Comprar na Nuvexa é simples. Siga as etapas
                                    abaixo para concluir seu pedido.
                                </p>
                            </div>

                            <div className="etapas">

                                <div className="etapa">
                                    <span className="numero">01</span>

                                    <h3>Escolha seu produto</h3>

                                    <p>
                                        Explore nosso catálogo e encontre
                                        o produto digital que deseja adquirir.
                                    </p>
                                </div>

                                <div className="etapa">
                                    <span className="numero">02</span>

                                    <h3>Realize o pagamento</h3>

                                    <p>
                                        Siga as instruções disponibilizadas
                                        durante a finalização da compra.
                                    </p>
                                </div>

                                <div className="etapa">
                                    <span className="numero">03</span>

                                    <h3>Envie o comprovante</h3>

                                    <p>
                                        Após o pagamento, envie o comprovante
                                        ao administrador responsável pela
                                        verificação do pedido.
                                    </p>
                                </div>

                                <div className="etapa">
                                    <span className="numero">04</span>

                                    <h3>Aguarde a confirmação</h3>

                                    <p>
                                        O administrador verificará o pagamento
                                        e realizará a liberação do produto
                                        conforme as condições da compra.
                                    </p>
                                </div>

                            </div>
                        </section>

                        <section className="comprovante">
                            <div className="comprovante-conteudo">
                                <span className="tag">SEGURANÇA NA COMPRA</span>

                                <h2>
                                    Seu pagamento,
                                    <span> nossa confirmação.</span>
                                </h2>

                                <p>
                                    Para garantir que seu pedido seja processado
                                    corretamente, é necessário apresentar o
                                    comprovante de pagamento ao administrador.
                                </p>

                                <p>
                                    Após a análise e confirmação do pagamento,
                                    seu pedido poderá ser liberado. Guarde
                                    sempre o comprovante até a conclusão
                                    do atendimento.
                                </p>
                            </div>

                            <div className="comprovante-card">
                                <div className="comprovante-icon">
                                    ✓
                                </div>

                                <h3>Pagamento em análise</h3>

                                <p>
                                    Seu comprovante será verificado
                                    pelo administrador.
                                </p>

                                <span>LIBERAÇÃO APÓS CONFIRMAÇÃO</span>
                            </div>
                        </section>

                    </main>

                    <Footer />
                </>
            )}
        </>
    );
}