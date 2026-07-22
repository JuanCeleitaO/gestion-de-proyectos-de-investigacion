import { useState } from 'react';
import { Modal, Button, Form, Select, Input } from 'antd';

const CreateProjectModal = ({ onCrear }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form] = Form.useForm();
    const opcionesEstado = [
        { value: "En Progreso", label: "En Progreso" },
        { value: "Finalizado", label: "Finalizado" },
        { value: "Pausado", label: "Pausado" },
        { value: "Planteamiento", label: "Planteamiento" }
    ];
    const mostrarModal = () => setIsModalOpen(true);
    const ocultarModal = () => setIsModalOpen(false);
    const handleOk = () => {
        form.validateFields().then(valores => {

            form.resetFields();
            ocultarModal();
            onCrear(valores);
        })

    }

    return (<>
        <Button type="primary" onClick={mostrarModal}>
            Crear Proyecto
        </Button>
        <Modal title="Crear Nuevo Proyecto" open={isModalOpen} onOk={handleOk} onCancel={ocultarModal}>
            <Form form={form} layout="vertical" name='formProyecto'>
                <Form.Item
                    name="nombre"
                    label="Nombre del Proyecto"
                    rules={[{ required: true, message: 'Por favor ingresa el nombre del proyecto' }]}
                >
                    <Input placeholder="Ej: algo sobre Ia" />
                </Form.Item>
                <Form.Item
                    name="estado"
                    label="Estado del proyecto"
                    rules={[{ required: true, message: 'Por favor selecciona el estado del proyecto' }]}
                >
                    <Select placeholder="Selecciona el estado">
                        {opcionesEstado.map(opcion => (
                            <Select.Option key={opcion.value} value={opcion.value}>
                                {opcion.label}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>
            </Form>
        </Modal>
    </>
    )
}
export default CreateProjectModal;