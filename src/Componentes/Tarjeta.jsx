function Tarjeta() {
  const Personas = [
    { nombre: "Marianela", rol: "Diseñadora Gráfica" },
    { nombre: "Bob", rol: "Constructor" },
    { nombre: "Jorge", rol: "Médico" },
    { nombre: "Camila", rol: "Abogada" },
  ];

  return (
    <div className="d-flex">
      {Personas.map((Persona, index) => (
        <div className="card mb-5 bg-warning-subtle m-3" key={index}>
          <h1 className="text-center mt-5 ">{Persona.nombre}</h1>
          <p className="text-center">{Persona.rol}</p>
        </div>
      ))}
    </div>
  );
}

export default Tarjeta;
