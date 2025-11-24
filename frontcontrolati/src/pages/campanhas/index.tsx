import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addCampanha, type CampanhaInput } from '../../redux/campanhaSlice';
import type { AppDispatch } from '../../redux/store'; 

interface CampanhaFormData {
  titulo: string;
  tipo: string;
  status: string;
}

function Campanhas() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>(); 

  const initialState: CampanhaFormData = {
    titulo: '',
    tipo: '',
    status: 'Ativa' 
  };

  const [formData, setFormData] = useState<CampanhaFormData>(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    const novaCampanha: CampanhaInput = {
        titulo: formData.titulo,
        tipo: formData.tipo,
        status: formData.status
    };

    try {
      await dispatch(addCampanha(novaCampanha)).unwrap();
      
      setSuccessMessage("Campanha cadastrada com sucesso!");
      
      setTimeout(() => {
        navigate('/');
      }, 1000); 

    } catch (err: any) {
      setErrorMessage(err.message || "Erro ao cadastrar campanha. Verifique se está logado.");
      console.error("Erro no cadastro:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h1 className="text-center mb-4 text-primary">
                <i className="bi bi-megaphone-fill me-2"></i>
                Criar Nova Campanha
              </h1>

              {successMessage && <div className="alert alert-success">{successMessage}</div>}
              {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="titulo" className="form-label">Título da Campanha</label>
                  <input
                    type="text"
                    className="form-control"
                    id="titulo"
                    name="titulo"
                    value={formData.titulo}
                    onChange={handleInputChange}
                    placeholder="Ex: Campanha de Black Friday"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="tipo" className="form-label">Tipo (Canal)</label>
                  <select
                    className="form-select"
                    id="tipo"
                    name="tipo"
                    value={formData.tipo}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Selecione o tipo...</option>
                    <option value="Email Marketing">Email Marketing</option>
                    <option value="Redes Sociais">Redes Sociais</option>
                    <option value="Google Ads">Google Ads</option>
                    <option value="Mídia Impressa">Mídia Impressa</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="status" className="form-label">Status</label>
                  <select
                    className="form-select"
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Ativa">Ativa</option>
                    <option value="Pausada">Pausada</option>
                    <option value="Concluída">Concluída</option>
                    <option value="Rascunho">Rascunho</option>
                  </select>
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Cadastrando...
                      </>
                    ) : (
                      'Cadastrar Campanha'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Campanhas;