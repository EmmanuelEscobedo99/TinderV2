import React from "react";
import { Card, CardBody, Form, FormGroup, Input, Button } from "reactstrap";
import "./../css/CreateAccount.css";

export const CreateAccount = () => {
  return (
    <div className="register-bg d-flex justify-content-center align-items-center">
      <Card className="register-card">
        <CardBody>
          <h2 className="text-center mb-4 title-logo">
            Tinder<span className="text-accent">V2</span>
          </h2>

          <Form>

            <FormGroup>
              <Input type="email" placeholder="Correo electrónico" />
            </FormGroup>

            <FormGroup>
              <Input type="password" placeholder="Contraseña" />
            </FormGroup>

            <FormGroup className="mb-4">
              <Input type="password" placeholder="Confirmar contraseña" />
            </FormGroup>

            <Button color="light" className="w-100 text-danger fw-bold mb-3">
              Crear Cuenta
            </Button>

            <div className="divider"></div>

            <Button
              color="light"
              className="w-100 fw-bold mb-3 mt-4 d-flex align-items-center justify-content-center gap-2"
            >
              <img
                src="https://developers.google.com/identity/images/g-logo.png"
                alt="Google"
                width="20"
                height="20"
              />
              Registrarse con Google
            </Button>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
};
