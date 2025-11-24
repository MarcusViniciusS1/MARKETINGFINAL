import { createSlice, type PayloadAction } from "@reduxjs/toolkit"


interface Usuario {
  email: string,
  nome: string,
  empresaId: number | null // NOVO: ID da Empresa
}

interface AuthState {
  isAutenticado: boolean,
  usuario: Usuario | null,
  token: string | null
}

const initialState: AuthState = {
  isAutenticado: false,
  usuario: null,
  token: null
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSucesso: (state, action : PayloadAction<{usuario: Usuario, token: string}>) => {
            state.isAutenticado = true;
            state.token = action.payload.token;
            // Inclui o ID da empresa no estado
            state.usuario = {
              ...action.payload.usuario,
              empresaId: action.payload.usuario.empresaId || null 
            };   
        },
        logout: (state) => {
            state.isAutenticado = false;
            state.token = null;
            state.usuario = null;   
        }
    }
});

export const { loginSucesso, logout } = authSlice.actions;
export default authSlice.reducer;