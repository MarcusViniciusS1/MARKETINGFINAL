import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "../../redux/store";

import { 
    fetchCampanhas, 
    updateCampanha, 
    deleteCampanha, 
    type Campanha, 
    type CampanhaInput 
} from "../../redux/campanhaSlice"; // ATUALIZADO: Usando CampanhaSlice

function Home() {
    const dispatch = useDispatch<AppDispatch>();
    
    // ATUALIZADO: Puxando do slice 'campanhas'
    const { lista: campanhas, loading, error } = useSelector((state: RootState) => state.campanhas); 

    const [searchTerm, setSearchTerm] = useState("");

    const [isModalOpen, setIsModalOpen] = useState(false);
    // ATUALIZADO: Usando Campanha no estado
    const [editingCampanha, setEditingCampanha] = useState<Campanha | null>(null);

    useEffect(() => {
        // ATUALIZADO: Buscando Campanhas
        dispatch(fetchCampanhas());
    }, [dispatch]);

    
    // ATUALIZADO: Filtrando por campos de Campanha (Título e Tipo)
    const campanhasFiltradas = campanhas.filter(campanha => 
        campanha.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        campanha.tipo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        campanha.status.toLowerCase().includes(searchTerm.toLowerCase())||
        campanha.id.toString().includes(searchTerm)
    );


    // ATUALIZADO: Tipagem para Campanha
    const handleEditClick = (campanha: Campanha) => {
        setEditingCampanha(campanha);
        setIsModalOpen(true);
    };
    
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingCampanha(null);
    };
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        if (editingCampanha) {
            const { name, value } = e.target;
            setEditingCampanha({ ...editingCampanha, [name]: value });
        }
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingCampanha) return;

        // ATUALIZADO: Usando CampanhaInput
        const updatedData: CampanhaInput = {
            titulo: editingCampanha.titulo,
            tipo: editingCampanha.tipo,
            status: editingCampanha.status,
        };

        // ATUALIZADO: Chamando updateCampanha
        await dispatch(updateCampanha({ id: editingCampanha.id, dados: updatedData }));
        handleCloseModal();
    };

    const handleDelete = async (id: number) => {
        if (window.confirm("Tem certeza de que deseja excluir esta campanha?")) {
            // ATUALIZADO: Chamando deleteCampanha
            dispatch(deleteCampanha(id));
        }
    };


    if (loading) {
        return <div className="container text-center mt-5"><p>Carregando lista de campanhas...</p></div>;
    }

    if (error) {
        return <div className="container mt-5"><div className="alert alert-danger" role="alert">{error}</div></div>;
    }

    return (
        <div className="container mt-4">
            <h1 className="text-center mb-4 text-primary">
                <i className="bi bi-bar-chart-line-fill me-2"></i> Listagem de Campanhas
            </h1>

            <div className="row justify-content-center mb-4">
                <div className="col-md-6">
                    <div className="input-group shadow-sm">
                        <span className="input-group-text bg-white border-end-0">
                            <i className="bi bi-search text-muted"></i>
                        </span>
                        <input 
                            type="text" 
                            className="form-control border-start-0" 
                            placeholder="Pesquisar por título ou tipo..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {campanhasFiltradas.length === 0 ? (
                <div className="alert alert-info text-center">
                    {searchTerm ? "Nenhuma campanha encontrada para a pesquisa." : "Não há campanhas cadastradas para sua empresa/permissão."}
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-striped table-hover table-bordered shadow-sm align-middle">
                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Empresa ID</th> {/* NOVO: Para administradores */}
                                <th>Título</th>
                                <th>Tipo</th>
                                <th>Status</th>
                                <th className="text-center">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {campanhasFiltradas.map((campanha) => (
                                <tr key={campanha.id}>
                                    <td>{campanha.id}</td>
                                    <td>{campanha.empresaId}</td> {/* Novo campo exibido */}
                                    <td>{campanha.titulo}</td> {/* ATUALIZADO: Campo titulo */}
                                    <td>{campanha.tipo}</td>
                                    <td>
                                        <span className={`badge bg-${
                                            campanha.status === 'Ativa' ? 'success' :
                                            campanha.status === 'Pausada' ? 'warning text-dark' :
                                            campanha.status === 'Rascunho' ? 'info text-dark' :
                                            'danger'
                                        }`}>{campanha.status}</span>
                                    </td>
                                    <td className="text-center">
                                        <button className="btn btn-warning btn-sm me-2" onClick={() => handleEditClick(campanha)} title="Editar">
                                            <i className="bi bi-pencil-fill"></i>
                                        </button>
                                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(campanha.id)} title="Excluir">
                                            <i className="bi bi-trash-fill"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {isModalOpen && editingCampanha && (
                <div className="modal show fade" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Editar Campanha (ID: {editingCampanha.id})</h5>
                                <button type="button" className="btn-close" onClick={handleCloseModal}></button>
                            </div>
                            <div className="modal-body">
                                <form onSubmit={handleUpdate}>
                                    <div className="mb-3">
                                        <label htmlFor="titulo" className="form-label">Título</label>
                                        <input type="text" className="form-control" id="titulo" name="titulo"
                                            value={editingCampanha.titulo} onChange={handleInputChange} required />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="tipo" className="form-label">Tipo (Canal)</label>
                                        <select className="form-select" id="tipo" name="tipo"
                                            value={editingCampanha.tipo} onChange={handleInputChange} required>
                                            <option value="Email Marketing">Email Marketing</option>
                                            <option value="Redes Sociais">Redes Sociais</option>
                                            <option value="Google Ads">Google Ads</option>
                                            <option value="Mídia Impressa">Mídia Impressa</option>
                                        </select>
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="status" className="form-label">Status</label>
                                        <select className="form-select" id="status" name="status"
                                            value={editingCampanha.status} onChange={handleInputChange} required>
                                            <option value="Ativa">Ativa</option>
                                            <option value="Pausada">Pausada</option>
                                            <option value="Concluída">Concluída</option>
                                            <option value="Rascunho">Rascunho</option>
                                        </select>
                                    </div>
                                    <div className="modal-footer pb-0">
                                        <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cancelar</button>
                                        <button type="submit" className="btn btn-primary">Salvar Alterações</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Home;