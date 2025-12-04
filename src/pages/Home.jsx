import React, { useState } from "react";
import { Card, CardBody, Button } from "reactstrap";
import "./../css/Home.css";
import { FaHeart, FaTimes, FaStar, FaCog } from "react-icons/fa";

export const Home = () => {
  // === USUARIOS DE EJEMPLO ===
  const users = [
    {
      id: 1,
      nombre: "María, 23",
      descripcion: "Amante de los gatos, el café y las buenas pláticas.",
      imagen:
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      nombre: "Daniel, 25",
      descripcion: "Me gusta el gym, viajar y conocer personas nuevas.",
      imagen:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const [index, setIndex] = useState(0);
  const [action, setAction] = useState("");
  const [showConfig, setShowConfig] = useState(false);

  const user = users[index];

  // === CAMBIAR DE PERFIL ===
  const nextUser = () => {
    setIndex((prev) => (prev + 1) % users.length);
    setAction("");
  };

  // === ACCIONES ===
  const handleLike = () => {
    setAction("like");
    setTimeout(() => nextUser(), 500);
  };

  const handleDislike = () => {
    setAction("dislike");
    setTimeout(() => nextUser(), 500);
  };

  const handleSuperLike = () => {
    setAction("superlike");
    setTimeout(() => nextUser(), 500);
  };

  return (
    <div className="home-bg d-flex justify-content-center align-items-center">

      {/* BOTÓN CONFIGURACIÓN */}
      <button className="settings-btn" onClick={() => setShowConfig(true)}>
        <FaCog size={22} />
      </button>

      {/* TARJETA DEL PERFIL */}
      <Card className={`home-card ${action}`}>
        <CardBody className="p-0">
          <img src={user.imagen} alt="perfil" className="home-img" />

          <div className="p-3">
            <h2 className="home-name">{user.nombre}</h2>
            <p className="home-desc">{user.descripcion}</p>
          </div>
        </CardBody>
      </Card>

      {/* BOTONES DE ACCIÓN */}
      <div className="home-actions">
        <button className="action-btn btn-dislike" onClick={handleDislike}>
          <FaTimes size={26} />
        </button>

        <button className="action-btn btn-superlike" onClick={handleSuperLike}>
          <FaStar size={24} />
        </button>

        <button className="action-btn btn-like" onClick={handleLike}>
          <FaHeart size={26} />
        </button>
      </div>

      {/* PANEL DE CONFIGURACIÓN */}
      <div className={`config-panel ${showConfig ? "show" : ""}`}>
        <div className="config-header">
          <h3>Configuración</h3>
          <button className="close-btn" onClick={() => setShowConfig(false)}>
            ✕
          </button>
        </div>

        <div className="config-content">

          <div className="config-item">
            <label>Tipo de perfiles a mostrar:</label>
            <select className="config-select">
              <option value="foto">Solo foto</option>
              <option value="video">Solo video en vivo</option>
              <option value="ambos">Ambos</option>
            </select>
          </div>

          <div className="config-item">
            <label>Modo aleatorio tipo Omegle:</label>
            <input type="checkbox" className="config-toggle" />
          </div>

          <div className="config-item">
            <label>Distancia máxima:</label>
            <input type="range" min="1" max="100" />
          </div>

          <div className="config-item">
            <label>Rango de edad:</label>
            <input type="range" min="18" max="60" />
          </div>

          <div className="config-item">
            <label>Mostrar:</label>
            <select className="config-select">
              <option>Mujeres</option>
              <option>Hombres</option>
              <option>Ambos</option>
            </select>
          </div>

          <Button color="danger" className="mt-3 w-100 fw-bold">
            Guardar y aplicar
          </Button>
        </div>
      </div>

    </div>
  );
};
  