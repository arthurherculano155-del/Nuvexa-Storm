import { Link } from 'react-router-dom';
import './hero.scss';

export default function Hero({
    mensagem = "Adicione",
    mensagem_span = "uma mensagem",
    descricao = "descrição aqui",
    botoes = false
}) {
    return (
        <div className="hero-container">
            <img
                className="hero-background"
                src="./Assets/Images/Hero-Fundo.png"
                alt="Fundo da hero section"
            />

            <section className="hero-section">
                <h1>
                    {mensagem} <br />
                    <span>{mensagem_span}</span>
                </h1>

                <p>{descricao}</p>

                {botoes && (
                    <div className='area-botoes'>
                        <Link 
                            to="/paineis"
                        >
                        <button>
                            <i className='fa-solid fa-crosshairs' />
                            Explorar paineis
                        </button>
                        </Link>

                        <a 
                            href="https://discord.gg/tJqmSSGVd"    
                            target='_blank'
                            rel='noreferrer'
                        >
                            <button
                                className='discord'                            
                            >
                                <i className='fa-brands fa-discord' />
                                Nosso Discord
                            </button>    
                        </a> 
                    </div>
                )}
            </section>
        </div>
    );
}