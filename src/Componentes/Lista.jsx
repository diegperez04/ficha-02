function Lista() {
  const Series = [
    "Stranger Things",
    "Deredevil",
    "From",
    "Black Mirror",
    "Dark",
  ];
  return (
    <div className="bg-dark text-center tamaño mx-auto">
      <h1 className="fs-5 text-white mt-2 pt-4">Lista de Series:</h1>
      <ul>
        {Series.map((Serie, index) => (
          <li className="text-white" key={index}>
            {Serie}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Lista;
