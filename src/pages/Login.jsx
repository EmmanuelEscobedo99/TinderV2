import React from 'react'
import { Card, CardBody, Form, FormGroup, Input, Button } from "reactstrap";
import "./../css/Login.css";
import { useNavigate } from 'react-router-dom';

export const Login = () => {

  const navigate = useNavigate();

  const createAccount = () => {
    navigate('/createAccount');
  }

  return (
    <div className="login-bg d-flex justify-content-center align-items-center">
      <Card className="login-card">
        <CardBody>
          <h2 className="text-center mb-4">
            <img
              src="/public/logo-Tinder.png"   
              alt="Tinder V2"
              className="login-logo"
            />
            v2
          </h2>

          {/*<h2 className="text-center mb-4 title-logo">
            Tinder<span className="text-accent">V2</span>
          </h2>*/}

          <Form>
            <FormGroup>
              <Input type="email" placeholder="Correo" />
            </FormGroup>

            <FormGroup className="mb-4">
              <Input type="password" placeholder="Contraseña" />
            </FormGroup>

            <Button color="light" className="w-100 text-danger fw-bold mb-3">
              Iniciar Sesión
            </Button>

            <div className="divider"></div>

            <Button onClick={createAccount} outline color="dark" className="w-100 fw-bold">
              Crear Cuenta
            </Button>
            <Button
              color="light"
              className="w-100 fw-bold mb-3 mt-5 d-flex align-items-center justify-content-center gap-2"
              onClick={''}
            >
              <img
                src="https://developers.google.com/identity/images/g-logo.png"
                alt="Google"
                width="20"
                height="20"
              />
              Continuar con Google
            </Button>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
}
