import { Outlet } from "react-router-dom";
import Header from "../header";
import Sidebar from "../sidebar";
import Footer from "../footer";
import { useSelector } from "react-redux";
import { type RootState} from "../../redux/store";
import { Navigate } from "react-router-dom";


function LayoutAdmin(){
    const { isAutenticado } = useSelector((state: RootState) => state.auth);

    // Se não estiver autenticado, redireciona para a página de login
    if (!isAutenticado) {
        return <Navigate to="/login" replace />;
    }
    
    return(
        // Estrutura do design "sanduíche"
        <div className="d-flex flex-column min-vh-100">
            <Header/>
            <div className="d-flex flex-grow-1">
                <Sidebar/>
                <div className="flex-grow-1 p-4 bg-light">
                    <Outlet/>
                </div>
            </div>
            
            <Footer/>
        </div>
    );
}

export default LayoutAdmin;