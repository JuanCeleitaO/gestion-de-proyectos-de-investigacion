import { Row, Col } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProjectCard from '../components/ProjectCard';
import CreateProjectModal from '../components/CreateProjectModal';

import { agregarProyecto, eliminarProyecto, obtenerProyectos } from '../store/projectSlice';

const Dashboard = () => {
    const dispatch = useDispatch();
    const { proyectos, cargando, error } = useSelector(state => state.proyectos);
    useEffect(() => {
        dispatch(obtenerProyectos());

    }, [dispatch]);
    if (cargando) {
        return <h2>Cargando proyectos... ⏳</h2>;
    }
    // 2. Función intermedia para CREAR
    const manejarAgregar = (valores) => {
        const nuevoProyecto = {
            id: Date.now(),
            nombre: valores.nombre,
            estado: valores.estado
        };

        dispatch(agregarProyecto(nuevoProyecto));
    };

    const manejarEliminar = (id) => {

        dispatch(eliminarProyecto(id));
    };

    return (
        <>
            <CreateProjectModal onCrear={manejarAgregar} />

            <Row gutter={16} style={{ marginTop: '20px' }}>
                {proyectos.map(pr => (
                    <Col key={pr.id} span={8}>
                        <ProjectCard
                            id={pr.id}
                            nombre={pr.nombre}
                            estado={pr.estado}
                            onEliminar={manejarEliminar}
                        />
                    </Col>
                ))}
            </Row>
        </>
    );
};

export default Dashboard;