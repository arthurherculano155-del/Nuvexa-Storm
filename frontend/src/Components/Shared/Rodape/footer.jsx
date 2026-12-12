import './footer.scss';

import {
    Activity,
    Zap,
    ShieldCheck
} from 'lucide-react';

export default function Footer() {
    return (
        <footer className="footer">

            <div className="footer-main">

                <div className="footer-brand">

                    <div className="footer-logo">
                        <img 
                            src="./Assets/Images/Nuvexa-Logo.png" 
                            alt="Logo-Nuvexa" 
                        />

                        <div>
                            <h2>NUVEXA</h2>
                            <span>STORM</span>
                        </div>
                    </div>

                    <p>
                        Tecnologia, inovação e possibilidades.
                        Construindo experiências que vão além
                        dos limites.
                    </p>
                </div>

                <div className="footer-content">

                    <div className="footer-section">

                        <span className="footer-label">
                            01 / NOSSO PROPÓSITO
                        </span>

                        <h3>
                            Mais que uma plataforma.
                            <span> Uma nova experiência.</span>
                        </h3>

                        <p>
                            A Nuvexa Storm nasceu da vontade de
                            transformar ideias em experiências,
                            unindo tecnologia, criatividade e
                            inovação em um único universo.
                        </p>
                    </div>

                    <div className="footer-section">

                        <span className="footer-label">
                            02 / NOSSO COMPROMISSO
                        </span>

                        <div className="footer-features">

                            <div>
                                <ShieldCheck size={19} />
                                <span>Experiência e confiança</span>
                            </div>

                            <div>
                                <Zap size={19} />
                                <span>Inovação constante</span>
                            </div>

                            <div>
                                <Activity size={19} />
                                <span>Evolução contínua</span>
                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </footer>
    );
}