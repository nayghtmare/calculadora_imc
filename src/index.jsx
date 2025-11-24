import { useState, useMemo } from "react";
import "./style.css";

const BMI_LEVELS = [
  { max: 18.5, label: "Abaixo do peso", cssClass: "magreza" },
  { max: 25,   label: "Peso adequado", cssClass: "normal" },
  { max: 30,   label: "Sobrepeso",     cssClass: "sobrepeso" },
  { max: 40,   label: "Obesidade",     cssClass: "obesidade" },
  { max: Infinity, label: "Obesidade severa", cssClass: "obesidade-grave" },
];

function calcularIMC(peso, altura) {
  const w = Number(peso);
  const h = Number(altura);

  if (!w || !h || h <= 0) return null;
  return w / (h * h);
}

function classificarIMC(imc) {
  if (imc == null) return null;
  const faixa = BMI_LEVELS.find((nivel) => imc < nivel.max);
  return faixa || null;
}

const Calculadora = () => {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [foiCalculado, setFoiCalculado] = useState(false);

  const imc = useMemo(() => calcularIMC(peso, altura), [peso, altura]);
  const classificacao = useMemo(() => classificarIMC(imc), [imc]);

  const podeCalcular = Boolean(peso && altura);
  const mostrarResultado = foiCalculado && imc !== null;

  const handleSubmit = (evento) => {
    evento.preventDefault();
    setFoiCalculado(true);
  };

  const handlePesoChange = (evento) => {
    setPeso(evento.target.value);
    setFoiCalculado(false);
  };

  const handleAlturaChange = (evento) => {
    setAltura(evento.target.value);
    setFoiCalculado(false);
  };

  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>
      <h3>Avalie o seu índice de massa corporal</h3>

      <form className="calculadora" onSubmit={handleSubmit}>
        <div className="input-box">
          <label htmlFor="peso">Peso (kg)</label>
          <div className="input-field">
            <input
              id="peso"
              type="number"
              min="0"
              step="0.1"
              className="campo"
              value={peso}
              onChange={handlePesoChange}
              placeholder="Ex: 70.5"
              required
            />
          </div>
        </div>

        <div className="input-box">
          <label htmlFor="altura">Altura (m)</label>
          <div className="input-field">
            <input
              id="altura"
              type="number"
              min="0"
              step="0.01"
              className="campo"
              value={altura}
              onChange={handleAlturaChange}
              placeholder="Ex: 1.72"
              required
            />
          </div>
        </div>

        <button
          className="botao"
          type="submit"
          disabled={!podeCalcular}
        >
          Calcular IMC
        </button>
      </form>

      {foiCalculado && imc === null && (
        <p className="mensagem-erro">
          Verifique os valores informados para peso e altura.
        </p>
      )}

      {mostrarResultado && (
        <>
          <h2>Resultado</h2>
          <div className="resultado">
            <p className="imc">IMC: {imc.toFixed(2)}</p>
            {classificacao && (
              <p className={`resultado-texto ${classificacao.cssClass}`}>
                {classificacao.label}
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Calculadora;
