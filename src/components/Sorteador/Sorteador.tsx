import { useState } from "react";
import Inputs from "./Inputs";
import Botoes from "./Botoes";
import Resultado from "./Resultado";
import Options from "./Options";

const Sorteador = () => {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [quantidade, setQuantidade] = useState(1);
  const [numerosSorteados, setNumerosSorteados] = useState<number[] | string>([]);
  const [primeiroSorteio, setPrimeiroSorteio] = useState(true);
  const [ordenado, setOrdenado] = useState(false);

  const sortear = () => {
    if (quantidade <= 0) {
      setNumerosSorteados("A quantidade de números a sortear deve ser maior do que zero.");
      return;
    } else if (min > max) {
      setNumerosSorteados("O número mínimo não pode ser maior do que o número máximo.");
      return;
    } else if (quantidade > (max - min + 1)) {
      setNumerosSorteados("A quantidade de números a sortear é maior do que o intervalo disponível.");
      return;
    }
    const arrayTemp: number[] = [];

    for (let i = 0; i < quantidade; i++) {
      let sorteio;
      
      do {
      sorteio = Math.floor(Math.random() * (max - min + 1)) + min;  
      } while (arrayTemp.includes(sorteio))
      arrayTemp.push(sorteio);
    }

    setNumerosSorteados(ordenado ? arrayTemp.sort((a, b) => a - b) : arrayTemp);
    setPrimeiroSorteio(false);
};

const resetar = () => {
  setNumerosSorteados([]);
  setPrimeiroSorteio(true);
  setMin(1);
  setMax(100);
  setQuantidade(1);
}

  return (
  <div className="w-full max-w-2xl mx-auto">
    <div className="bg-white rounded-2xl shadow-sm p-8 space-y-6 border border-gray-100">
      <h1 className="text-4xl font-light text-[#59247c] mb-8">Sorteador de Números</h1>
      <Inputs
        min={min}
        max={max}
        quantidade={quantidade}
        setMin={setMin}
        setMax={setMax}
        setQuantidade={setQuantidade}
      />
      <Resultado numerosSorteados={numerosSorteados} />
      <Botoes onSortear={sortear} onReset={resetar} primeiroSorteio={primeiroSorteio} />
      <Options isOrdenado={ordenado} setOrdenado={setOrdenado} />
    </div>
  </div>
);
};

export default Sorteador;
