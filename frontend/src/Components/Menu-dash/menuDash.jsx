import { NavLink } from 'react-router-dom';
import './menuDash.scss';
import { useEffect, useState } from 'react';

export default function MenuDash() {
    const API_URL = "https://nuvexa-storm-backend.onrender.com";;

    const token = localStorage.getItem("token");

    const [pedidos, setPedidos] = useState(0);

    useEffect(() => {
        async function ConsultarPedidos() {
            const resposta = await fetch(`${API_URL}/suportes/contar`, {
                headers: { Authorization: `Bearer ${token}` }
            })

            const dados = await resposta.json();

            if (!resposta.ok) {
                return;
            }

            setPedidos(dados.numero_pedidos);
        }

        ConsultarPedidos();

        const interval = setInterval(() => {
            ConsultarPedidos();
        }, 2000);

        return () => clearInterval(interval);
    }, [
        token
    ])
    return (
        <main
            className="menu-dash"
        >
            <NavLink
                className={({ isActive }) => isActive ? "Ativo" : ""}
                to='/'
            >
                <i className="fa-solid fa-circle-chevron-left" />
                Voltar ao Início
            </NavLink>

            <NavLink
                className={({ isActive }) => isActive ? "Ativo" : ""}
                to='/dashboard/usuarios'
            >
                <i className="fa-solid fa-users" />
                Usuários
            </NavLink>

            <NavLink
                className={({ isActive }) => isActive ? "Ativo" : ""}
                to='/dashboard/paineis'
            >
                <i className="fa-solid fa-gamepad" />
                Paineis
            </NavLink>

            <NavLink
                className={({ isActive }) => isActive ? "Ativo" : ""}
                to='/dashboard/novidades'
            >
                <i className="fa-solid fa-bolt" />
                Novidades
            </NavLink>

            <NavLink
                className={({ isActive }) => isActive ? "Ativo suporte-link" : "suporte-link"}
                to='/dashboard/suporte'
            >
                <i className="fa-solid fa-headset" />
                Suporte

                <div className="num-pedidos">
                {pedidos > 0 && (
                    <h3 className="num-pedidos-contador">
                        {pedidos}
                    </h3>
                )}
            </div>
            </NavLink>
        </main>
    )
}