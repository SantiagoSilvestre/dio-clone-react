import { useState, useMemo } from "react";

const Teste = () => {
  const [age, setAge] = useState(28);

  const handleChangeName = () => {
    setAge(prev => (prev === 28 ? 18 : 28));
  };

  const calculo = useMemo(() => {
    console.log("Calculando...", age);
    return 11 * age;
  }, [age] ); 

  return (
    <div>
      <p>{age}</p>
      <button onClick={handleChangeName}>Mudar</button>
    </div>
  );
};

export default Teste;
