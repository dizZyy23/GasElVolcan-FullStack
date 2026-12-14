import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

function FormularioContacto() {
    
    const manejarEnvio = (e) => {
        e.preventDefault();
        alert("¡Mensaje enviado con éxito!");
    };

    return (
        <div className="mx-auto text-start mt-4" style={{ maxWidth: '600px' }}>
            <Form onSubmit={manejarEnvio}>
                
                <Form.Group className="mb-3" controlId="formNombre">
                    <Form.Label className="fw-bold">Nombre:</Form.Label>
                    <Form.Control type="text" placeholder="Ingrese su nombre" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formCorreo">
                    <Form.Label className="fw-bold">Correo:</Form.Label>
                    <Form.Control type="email" placeholder="Ingrese su correo" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formMensaje">
                    <Form.Label className="fw-bold">Mensaje:</Form.Label>
                    <Form.Control as="textarea" rows={4} placeholder="Escriba el mensaje" />
                </Form.Group>

                <div className="text-center mt-4">
                    <Button variant='warning' type='submit' className="px-5 fw-bold">
                        Enviar Mensaje
                    </Button>
                </div>
            </Form>
        </div>
    );
}

export default FormularioContacto;