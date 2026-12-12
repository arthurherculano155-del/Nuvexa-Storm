import { jwtDecode } from 'jwt-decode';
import './paineis.scss';
import CadastroLogin from '../../../Components/Login-Cadastro/Login-Cadastro';
import MenuDash from '../../../Components/Menu-dash/menuDash';
import { useState } from 'react';
import PaineisDisponiveis from '../../../Components/Shared/Paineis/painel';
import NotFound from '../../NotFound/notFound';

export default function PaineisDash() {
    const API_URL = "https://nuvexa-storm-backend.onrender.com";;
    const token = localStorage.getItem("token");
    const usuario = token ? jwtDecode(token) : null;

    const [postando, setPostando] = useState(false)

    const [nomePainel, setNomePainel] = useState("");
    const [categoriaPainel, setCategoriaPainel] = useState("");
    const [descricaoPainel, setDescricaoPainel] = useState("");
    const [precoPainel, setPrecoPainel] = useState(null);
    const [imagemPainel, setImagemPainel] = useState(null);

    async function PostarPainel(e) {
        e.preventDefault();

        setPostando(true);

        const formulario = new FormData();

        formulario.append("nome", nomePainel);
        formulario.append("categoria", categoriaPainel.toUpperCase());
        formulario.append("descricao", descricaoPainel);
        formulario.append("preco", precoPainel);
        formulario.append("imagem_painel", imagemPainel);

        try {
            const resposta = await fetch(`${API_URL}/painel/postar`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: formulario
            });

            const texto = await resposta.text();

            let dados;

            try {
                dados = texto ? JSON.parse(texto) : {};
            } catch {
                dados = {
                    erro: texto || "O servidor retornou uma resposta inválida."
                };
            }

            if (!resposta.ok) {
                alert(dados.erro || "Erro ao publicar painel.");
                return;
            }

            alert(`Painel postado com sucesso! ID: ${dados.resposta}`);

            setDescricaoPainel("");
            setImagemPainel(null);
            setNomePainel("");
            setCategoriaPainel("");
            setPrecoPainel("");
        } catch (erro) {
            console.error("Erro ao postar painel:", erro);
            alert("Não foi possível conectar ao servidor.");
        }
        finally {
            setPostando(false);
        }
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

        setImagemPainel(arquivo);
    }

    if (!usuario) {
        return <CadastroLogin />;
    }

    if (usuario?.cargo !== 'Admin') {
        return <NotFound />;
    }

    return (
        <>
            <MenuDash />

            <section className="postar-painel">
                <div className="info-postagem">
                    <i className="fa-solid fa-n" />
                    Postar Painel
                </div>

                <div className="inputs-info">
                    <form onSubmit={PostarPainel}>
                        <label>
                            Nome do Painel <br />
                            <input
                                type="text"
                                className='painel-info'
                                placeholder='Nome do painel'
                                onChange={(e) => setNomePainel(e.target.value)}
                                value={nomePainel}
                                required
                            /> <br />
                        </label>

                        <label>
                            Categoria (jogo):<br />
                            <select 
                                onChange={(e) => setCategoriaPainel(e.target.value)}
                                required
                                className={`select-categoria ${categoriaPainel === "" ? "placeholder" : ""}`}
                                value={categoriaPainel}
                            >
                                <option value="" disabled>Selecione</option>
                                <option value="Roblox">Roblox</option>
                                <option value="Free Fire">Free Fire</option>
                                <option value="Bloodstrike">Blood Strike</option>
                                <option value="Counter Strike">Counter Strike</option>
                            </select> <br />
                        </label>

                        <label>
                            Descrição do painel <br />
                            <input
                                type="text"
                                className='painel-info'
                                placeholder='Descrição do painel'
                                onChange={(e) => setDescricaoPainel(e.target.value)}
                                value={descricaoPainel}
                                required
                            /> <br />
                        </label>

                        <label>
                            Preço do Painel <br />
                            <input
                                type="number"
                                className='painel-info'
                                placeholder='Preço do painel'
                                onChange={(e) => setPrecoPainel(e.target.value)}
                                value={precoPainel}
                                required
                            />
                        </label>

                        <input
                            type="file"
                            className='painel-imagem'
                            accept="image/jpeg, image/png, image/webp"
                            onChange={SelecionarFoto}
                            required
                        />

                        <input
                            type="submit"
                            value={!postando ? "Postar painel" : "Postando..."}
                            disabled={postando}
                        />
                    </form>
                </div>
            </section>

            <section className="paineis">
                <div className="info-paineis">
                    <i className="fa-solid fa-layer-group" />
                    <p className='paineis-disponiveis'>
                        Paineis disponíveis
                    </p>
                </div>

                <div
                    className='paineis-visualizacao'
                >
                    <PaineisDisponiveis />
                </div>
            </section>
        </>
    );
}