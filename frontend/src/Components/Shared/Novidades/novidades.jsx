import { useEffect, useState } from 'react';
import './novidades.scss';
import { jwtDecode } from 'jwt-decode';
import { createPortal } from 'react-dom';

export default function NovidadesDisponiveis() {
    const API_URL = "https://nuvexa-storm-backend.onrender.com";;

    const token = localStorage.getItem("token");
    const usuario = token ? jwtDecode(token) : null;

    const [novidades, setNovidades] = useState([]);

    const [excluir, setExcluir] = useState(null);

    async function TrocarStatus(id) {
        const resposta = await fetch(`${API_URL}/novidades/trocar-status`, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                id_novidade: id
            })
        })

        const dados = await resposta.json();

        if (!resposta.ok) {
            alert(dados.erro);
            return;
        }
    }

    async function deletarNovidade(id){
        const resposta = await fetch(`${API_URL}/novidade/deletar`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                id_novidade: id
            })
        })

        const dados = await resposta.json();

        if(!resposta.ok){
            alert(dados.erro);
            return;
        }
    }

    useEffect(() => {
        async function getNovidades() {
            const resposta = await fetch(`${API_URL}/novidades/buscar`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            const dados = await resposta.json();

            if (!resposta.ok) return;

            setNovidades(dados);
        }

        getNovidades();

        const interval = setInterval(() => {
            getNovidades();
        }, 2000)
        return () => clearInterval(interval)
    }, [token]);

    return (
        <section className='Novidades-Disponiveis'>
            {novidades.map((novidade) => (
                <div
                    className="novidade-container"
                    key={novidade.id_novidade}
                >
                    <div className="admin-responsavel">
                        <img src={novidade.imagem_perfil} alt="" />
                        <h2 className='nome-usuario'>{novidade.nome}</h2>

                        <div className="cargo">
                            <h2>{novidade.Data}</h2>
                        </div>
                    </div>

                    <div className="Novidade-Informacoes">
                        <div className="area-titulo">
                            <h1 className="Titulo-Novidade">
                                {novidade.titulo.toUpperCase()}
                            </h1>

                            <h3
                                className={`Status-Novidade 
                                ${novidade.status_novidade === 'Concluído' ? "Confere" : ""}`
                                }
                            >
                                {novidade.status_novidade}
                            </h3>

                            {novidade.status_novidade !== "Concluído" && usuario?.cargo === 'Admin' && (
                                <button
                                    className="Confirmar-Conclusao"
                                    onClick={() => TrocarStatus(novidade.id_novidade)}
                                >
                                    <i className='fa-solid fa-check' />
                                </button>
                            )}

                            {usuario?.cargo === 'Admin' && (
                                <button
                                    className="exluir-modal"
                                    onClick={() => setExcluir(novidade.id_novidade)}
                                >
                                    <i className='fa-solid fa-trash-can' />
                                </button>
                            )}
                        </div>

                        <div className="mensagem">
                            <p className="Mensagem-Novidade">
                                {novidade.mensagem}
                            </p>
                        </div>
                    </div>

                    {excluir === novidade.id_novidade && createPortal(
                        <section className="fundo-modal">
                            <div className="modal-excluir">
                                <h3>Excluir novidade?</h3>

                                <p>
                                    Tem certeza que deseja excluir a novidade "{novidade.titulo}"?
                                </p>

                                <button
                                    className="confirmar-exclusao"
                                    onClick={() => {
                                        deletarNovidade(novidade.id_novidade);
                                        setExcluir(null);
                                    }}
                                >
                                    Confirmar
                                </button>

                                <button
                                    className="cancelar-exclusao"
                                    onClick={() => setExcluir(null)}
                                >
                                    Cancelar
                                </button>
                            </div>
                        </section>,
                        document.body
                    )}
                </div>
            ))}
        </section>
    )
}