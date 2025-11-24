import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../redux/authSlice";
import type { AppDispatch } from "../../redux/store";

function Header(){
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return(
        <header className="bg-dark sticky-top">
            <nav className="navbar navbar-expand-lg navbar-dark px-3 d-flex justify-content-between align-items-center">
                {/* Espaço reservado para alinhar o título ao centro */}
                <div style={{width: '60px'}}></div>
                
                {/* Título Centralizado */}
                <span className="navbar-brand h1 mb-0 text-center mx-auto" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    GERENCIAMENTO DE MARKETING
                </span>


                <button className="btn btn-outline-light btn-sm d-flex align-items-center" onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Sair
                </button>
            </nav>
        </header>
    );
}

export default Header;