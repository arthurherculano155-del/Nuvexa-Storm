import { useState } from 'react';
import './Login-Cadastro.scss';

export default function CadastroLogin({
    cadastro = false,
    login = false
}) {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    const [entrando, setEntrando] = useState(false);
    const [cadastrando, setCadastrando] = useState(false);

    const [emailLogin, setEmailLogin] = useState("");
    const [senhaLogin, setSenhaLogin] = useState("");

    const [telaCadastro, setTelaCadastro] = useState(false);

    const API_URL = "https://nuvexa-storm-backend.onrender.com";

    async function CadastrarUsuario(e) {
        e.preventDefault();

        setCadastrando(true);

        const resposta = await fetch(`${API_URL}/usuario/cadastrar`, {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                nome: nome,
                email: email,
                senha: senha,
                cargo: "usuario",
                imagem_perfil: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpceVBBEFImlWrcDEVDWyMUmWN18oiAjGis2UnsdOSIA&s=10"
            })
        })

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert(dados.erro)
            setCadastrando(false);
            return;
        }

        alert(dados.resposta)

        setNome('');
        setSenha('');
        setEmail('');

        setCadastrando(false);
    }

    async function EntrarUsuario(e) {
        e.preventDefault();

        setEntrando(true);

        const resposta = await fetch(`${API_URL}/usuario/entrar`, {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify({
                email: emailLogin,
                senha: senhaLogin
            })
        })

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert(dados.erro);
            setEntrando(false);
            return;
        }

        localStorage.setItem("token", dados.token);

        setTimeout(() => {
            window.location.reload();
        }, 300)

        setSenhaLogin("");
        setEmailLogin("");

        setEntrando(false);
    }

    return (
        <>
            <section className="tela-login">
                <img src="./Assets/Images/Nuvexa-Logo.png" alt="Logo" />
                <article className='Cadastro-Informacoes'>
                    <h1>{telaCadastro ? "Cadastre-se!" : "Entre em sua conta!"}</h1>

                    {(cadastro || telaCadastro) && (
                        <form
                            className='formulário-cadastro'
                            onSubmit={CadastrarUsuario}
                        >
                            <label>
                                Nome <br />

                                <input
                                    type="text"
                                    value={nome}
                                    onChange={(e) => setNome(e.target.value)}
                                    placeholder='Como deseja ser chamado?'
                                    required
                                />

                                <br />

                            </label>

                            <label>
                                Email <br />

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder='Qual o seu Email?'
                                    required
                                />

                                <br />
                            </label>

                            <label>
                                Senha <br />

                                <input
                                    type="password"
                                    value={senha}
                                    onChange={(e) => setSenha(e.target.value)}
                                    placeholder='Informe uma senha para a sua conta'
                                    required
                                />
                            </label>

                            <input
                                type="submit"
                                disabled={cadastrando}
                                value={cadastrando ? "Cadastrando..." : "Cadastrar-se"} />
                        </form>
                    )}

                    {login && !telaCadastro && (
                        <form
                            className='formulário-cadastro'
                            onSubmit={EntrarUsuario}
                        >
                            <label>
                                Email <br />

                                <input
                                    type="email"
                                    value={emailLogin}
                                    onChange={(e) => setEmailLogin(e.target.value)}
                                    placeholder='Insira seu email'
                                    required
                                />

                                <br />

                            </label>

                            <label>
                                Senha <br />

                                <input
                                    type="password"
                                    value={senhaLogin}
                                    onChange={(e) => setSenhaLogin(e.target.value)}
                                    placeholder='Insira sua senha'
                                    required
                                />

                                <br />

                            </label>

                            <input
                                type="submit"
                                disabled={entrando}
                                value={entrando ? "Entrando..." : "Entrar"}
                            />
                        </form>
                    )}

                    <div className="trocar-aba">

                        <button
                            onClick={() => setTelaCadastro(false)}
                            className={`Botão ${!telaCadastro ? "Ativo" : ""}`}
                        >
                            Fazer login
                        </button>

                        <button
                            onClick={() => setTelaCadastro(true)}
                            className={`Botão ${telaCadastro ? "Ativo" : ""}`}
                        >
                            Criar conta
                        </button>
                    </div>
                </article>
            </section>
        </>
    )
}