import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { type RootState } from "../../redux/store"; // CORRIGIDO

function Sidebar(){

    const usuario = useSelector((state: RootState) => state.auth.usuario);
    const empresaId = usuario?.empresaId || 'N/A';
    
    return(
        <div className="bg-dark text-light p-3 d-flex flex-column" style={{ width: '250px', minHeight: 'calc(100vh - 69px)' }}>
          <div className="flex-shrink-0">
            {/* Área do Logo e identificação da empresa - Caminho corrigido para /logo.png */}
            <div className="text-center mb-4 border-bottom pb-3">
                <img
                    src="/logo.png" // Assumindo que você moveu para frontcontrolati/public/
                    alt="Logo da Empresa"
                    className="img-fluid"
                    style={{ height: '70px' }}
                />
                <p className="small mb-0 mt-2 text-white-50">Empresa ID: {empresaId}</p>
            </div>
          
            <ul className="nav flex-column">
                <li className="nav-item mb-2">
                    <Link to="/" className="nav-link text-light">
                        <i className="bi bi-house-door-fill me-2"></i> Home (Visão Geral)
                    </Link>
                </li>
                <li className="nav-item">
                    <a
                        className="nav-link text-light"
                        data-bs-toggle="collapse"
                        href="#submenucadastro"
                        role="button"
                        aria-expanded="false"
                        aria-controls="submenucadastro"
                    >
                        <i className="bi bi-plus-square-fill me-2"></i> Cadastro
                    </a>
                    <ul className="collapse list-unstyled ms-3" id="submenucadastro">
                        <li>
                            <Link to="/usuario" className="nav-link text-white">
                                <i className="bi bi-person-circle me-2"></i> Usuário
                            </Link>
                        </li>
                        <li>
                            <Link to="/campanhas" className="nav-link text-white">
                                <i className="bi bi-megaphone-fill me-2"></i> Campanhas
                            </Link>
                        </li>
                    </ul>
                </li>
            </ul>
        </div>
      </div>
    )
}

export default Sidebar;