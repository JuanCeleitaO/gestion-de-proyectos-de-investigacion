import { Card, Button, Select } from 'antd'; // Agregamos Select
import { useDispatch } from 'react-redux';
import { actualizarProyecto } from '../store/projectSlice';

function ProjectCard({ id, nombre, estado, onEliminar }) {
    const dispatch = useDispatch();

    // Nuestro arreglo de opciones
    const opcionesEstado = [
        { value: "En proceso", label: "En proceso ⏳" },
        { value: "Finalizado", label: "Finalizado ✅" },
        { value: "Pausado", label: "Pausado ⏸️" }
    ];

    // Esta función se ejecutará cuando el usuario elija otra opción en el Select
    const manejarCambioEstado = (nuevoEstado) => {
        dispatch(actualizarProyecto({ id, estado: nuevoEstado, nombre: nombre })); //revisar la importacia de nombre y la id
    };

    return (
        <Card title={nombre}>
            {/* Reemplazamos la etiqueta <p> por el Select */}
            <Select
                value={estado} // Muestra el estado actual del proyecto
                options={opcionesEstado}
                onChange={manejarCambioEstado} // Escucha el cambio
                style={{ width: '100%', marginBottom: '15px' }}
            />

            <Button type="primary" danger onClick={() => onEliminar(id)}>
                Eliminar
            </Button>
        </Card>
    );
}

export default ProjectCard;