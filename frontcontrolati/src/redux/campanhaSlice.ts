import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api";

// Tipagem da Campanha (substituindo Equipamento)
export interface Campanha {
    id: number;
    titulo: string; // Substitui 'patrimonio'
    tipo: string;
    status: string;
    empresaId: number; 
}

// Tipagem para criar/editar 
export interface CampanhaInput {
    titulo: string;
    tipo: string;
    status: string;
}

// Estado do Slice
interface CampanhaState {
    lista: Campanha[];
    loading: boolean;
    error: string | null;
}

const initialState: CampanhaState = {
    lista: [],
    loading: false,
    error: null
};

// --- THUNKS (Chamadas à API) ---

export const fetchCampanhas = createAsyncThunk('campanhas/fetch', async () => {
    const response = await api.get<Campanha[]>('campanhas'); 
    return response.data;
});

export const addCampanha = createAsyncThunk('campanhas/add', async (novo: CampanhaInput) => {
    const response = await api.post<Campanha>('campanhas', novo);
    return response.data;
});

export const updateCampanha = createAsyncThunk('campanhas/update', async ({ id, dados }: { id: number, dados: CampanhaInput }) => {
    const response = await api.put<Campanha>(`campanhas/${id}`, dados);
    return response.data;
});

export const deleteCampanha = createAsyncThunk('campanhas/delete', async (id: number) => {
    await api.delete(`campanhas/${id}`);
    return id;
});

// --- SLICE ---
const campanhaSlice = createSlice({
    name: 'campanhas',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch
            .addCase(fetchCampanhas.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchCampanhas.fulfilled, (state, action) => {
                state.loading = false;
                state.lista = action.payload;
            })
            .addCase(fetchCampanhas.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || "Erro ao buscar campanhas. Verifique sua conexão e permissões.";
            })
            // Add
            .addCase(addCampanha.fulfilled, (state, action) => {
                state.lista.push(action.payload);
            })
            // Update
            .addCase(updateCampanha.fulfilled, (state, action) => {
                const index = state.lista.findIndex(c => c.id === action.payload.id);
                if (index !== -1) {
                    state.lista[index] = action.payload;
                }
            })
            // Delete
            .addCase(deleteCampanha.fulfilled, (state, action) => {
                state.lista = state.lista.filter(c => c.id !== action.payload);
            });
    }
});

export default campanhaSlice.reducer;