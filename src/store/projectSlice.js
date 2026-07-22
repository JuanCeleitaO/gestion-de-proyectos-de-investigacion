import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  proyectos: [],
  cargando: false,
  error: null,
};

export const obtenerProyectos = createAsyncThunk(
  "projects/obtenerProyectos",
  async () => {
    const response = await fetch("http://localhost:3001/api/proyectos");
    const datos = await response.json();
    return datos;
  },
);

export const projectSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    agregarProyecto: (state, action) => {
      state.proyectos.push(action.payload);
    },
    eliminarProyecto: (state, action) => {
      state.proyectos = state.proyectos.filter(
        (pr) => pr.id !== action.payload,
      );
    },
    actualizarProyecto: (state, action) => {
      const { id, nombre, estado } = action.payload;
      const proyectoExistente = state.proyectos.find((pr) => pr.id === id);
      if (proyectoExistente) {
        proyectoExistente.nombre = nombre;
        proyectoExistente.estado = estado;
      }
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(obtenerProyectos.pending, (state) => {
        state.cargando = true; // Activa el estado de carga
        state.error = null; // Limpia errores previos
      })

      .addCase(obtenerProyectos.fulfilled, (state, action) => {
        state.cargando = false;
        state.proyectos = action.payload; // Se guardan los proyectos del Backend
      })

      .addCase(obtenerProyectos.rejected, (state, action) => {
        state.cargando = false;
        state.error = "Hubo un error al traer los proyectos";
      });
  },
});

export const { agregarProyecto, eliminarProyecto, actualizarProyecto } =
  projectSlice.actions;
export default projectSlice.reducer;
