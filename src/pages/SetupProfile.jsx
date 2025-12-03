import React, { useState } from 'react'
import { Card, CardBody, FormGroup, Input, Button } from 'reactstrap'
import "./../css/SetupProfile.css";

export const SetupProfile = () => {
  const [step, setStep] = useState(1); // Paso actual
  const [preview, setPreview] = useState(null);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="register-bg d-flex justify-content-center align-items-center">
      <Card className="register-card">
        <CardBody>

          <h2 className="text-center mb-4 title-logo">
            Configura tu perfil
          </h2>

          <p className="text-center mb-4">
            Paso {step} de 2
          </p>

          {/* Foto redonda solo en el paso 1 */}
          {step === 1 && (
            <div className="profile-pic-container mx-auto mb-4">
              <label htmlFor="profilePic" className="profile-pic-label">
                <img
                  src={preview || "https://cdn-icons-png.flaticon.com/512/847/847969.png"}
                  alt="preview"
                  className="profile-pic"
                />
              </label>

              <Input
                id="profilePic"
                type="file"
                accept="image/*"
                onChange={handleImage}
                style={{ display: "none" }}
              />
            </div>
          )}

          {/* FORMULARIO */}
          <form>

            {/* === PASO 1 === */}
            {step === 1 && (
              <>
                <FormGroup>
                  <Input type="text" placeholder="Nombre (s)" />
                </FormGroup>

                <FormGroup>
                  <Input type="text" placeholder="Apellidos" />
                </FormGroup>

                <FormGroup>
                  <Input type="number" placeholder="Edad" />
                </FormGroup>

                <FormGroup>
                  <Input type="select">
                    <option value="">Selecciona tu sexo</option>
                    <option value="masculino">Masculino</option>
                    <option value="femenino">Femenino</option>
                    <option value="indiferente">Indiferente</option>
                  </Input>
                </FormGroup>

                <Button
                  color="danger"
                  className="w-100 fw-bold mt-3"
                  onClick={() => setStep(2)}
                >
                  Siguiente
                </Button>
              </>
            )}

            {/* === PASO 2 === */}
            {step === 2 && (
              <>
                <FormGroup>
                  <Input type="text" placeholder="Aficiones (ej: música, gym, viajar)" />
                </FormGroup>

                <FormGroup>
                  <Input type="text" placeholder="Intereses (hombres, mujeres, ambos)" />
                </FormGroup>

                <FormGroup>
                  <Input
                    type="textarea"
                    placeholder="Describe un poco sobre ti..."
                    rows="4"
                  />
                </FormGroup>

                <div className="d-flex gap-2 mt-3">
                  <Button
                    outline
                    color="secondary"
                    className="w-50 fw-bold"
                    onClick={() => setStep(1)}
                  >
                    Volver
                  </Button>

                  <Button
                    color="light"
                    className="w-50 text-danger fw-bold"
                  >
                    Guardar Perfil
                  </Button>
                </div>
              </>
            )}

          </form>

        </CardBody>
      </Card>
    </div>
  );
};
