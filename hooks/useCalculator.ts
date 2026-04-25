import { useEffect, useRef, useState } from "react";

/**
 * Enumeración para los operadores aritméticos soportados.
 */

enum Operator {
  add = "+",
  subtract = "-",
  multiply = "*",
  divide = "÷",
}

export const useCalculator = () => {
  // formula: Representa la expresión completa que se muestra al usuario (ej: "10 + 5").
  const [formula, setFormula] = useState("0");
  // number: El número que el usuario está escribiendo actualmente.
  const [number, setNumber] = useState("0");
  // prevNumber: El resultado parcial o el número previo antes de una operación.
  const [prevNumber, setPrevNumber] = useState("0");

  // --- Refs ---
  // useRef se usa para mantener la última operación seleccionada sin disparar re-renders innecesarios
  // cuando el usuario simplemente presiona un operador.
  const lastOperation = useRef<Operator | undefined>(undefined);

  /**
   * Efecto que sincroniza la 'formula' visual cada vez que el 'number' cambia.
   * Si hay una operación en curso, concatena el número actual a la fórmula.
   */
  useEffect(() => {
    console.log("number", number, "lastOperation", lastOperation.current);
    if (lastOperation.current) {
      const firstFormulaPart = formula.split(" ")[0];
      setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
    } else {
      setFormula(number);
    }
  }, [number]);

  /**
   * Efecto que calcula el sub-resultado automático cada vez que la formula cambia.
   * Esto permite mostrar una previsualización del resultado mientras el usuario escribe.
   */
  useEffect(() => {
    const subResult = calculateSubResult();
    setPrevNumber(`${subResult}`);
  }, [formula]);

  const calculateResult = () => {
    const result = calculateSubResult();
    setFormula(`${result}`);

    lastOperation.current = undefined;
    setPrevNumber("0");
    setNumber(`${result}`);
  };

  const setLastNumber = () => {
    calculateResult();

    if (number.endsWith(".")) {
      setPrevNumber(number.slice(0, -1));
    } else {
      setPrevNumber(number);
    }

    setNumber("0");
  };

  const buildNumber = (text: string) => {
    console.log(
      "number",
      number,
      "text",
      text,
      "lastOperation",
      lastOperation.current,
    );

    // Verificar si ya existe el punto decimal para no duplicarlo
    if (number.includes(".") && text === ".") return;

    // Manejo de ceros iniciales
    if (number.startsWith("0") || number.startsWith("-0")) {
      // Permitir el punto decimal después de un cero
      if (text === ".") {
        return setNumber(number + text);
      }

      // Permitir ceros después de un punto decimal
      if (text === "0" && number.includes(".")) {
        return setNumber(number + text);
      }

      // Reemplazar el cero inicial si se escribe un número distinto de cero
      if (text !== "0" && !number.includes(".")) {
        return setNumber(text);
      }

      // No permitir múltiples ceros iniciales sin punto decimal
      if (text === "0" && !number.includes(".")) {
        return;
      }

      console.log(
        "Inicia con 0: number",
        number,
        "text",
        text,
        "lastOperation",
        lastOperation.current,
      );
      return setNumber(number + text);
    }

    console.log(
      "No inicia con 0: number",
      number,
      "text",
      text,
      "lastOperation",
      lastOperation.current,
    );
    setNumber(number + text);
  };

  // Handlers para cada operación básica
  const divideOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.divide;
  };

  const multiplyOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.multiply;
  };

  const subtractOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.subtract;
  };

  const addOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.add;
  };

  /**
   * Realiza el cálculo basado en el contenido actual de la 'formula'.
   * @returns El resultado numérico de la operación.
   */

  const deleteLast = () => {
    let currentSign = "";
    let temporalNumber = number;

    console.log("number", number, "lastOperation", lastOperation.current);
    // Si el número es negativo, se guarda el signo y se elimina el número negativo
    if (number.includes("-")) {
      currentSign = "-";
      // Se elimina el signo negativo
      temporalNumber = number.substring(1);
      console.log("temporalNumber", temporalNumber);
    }

    // Si el número tiene más de un dígito, se elimina el último dígito
    if (temporalNumber.length > 1) {
      return setNumber(currentSign + temporalNumber.slice(0, -1));
    }

    setNumber("0");
  };

  const toggleNegative = () => {
    if (number.includes("-")) {
      setNumber(number.replace("-", ""));
    } else {
      setNumber("-" + number);
    }
  };

  const clean = () => {
    setNumber("0");
    setPrevNumber("0");
    setFormula("0");
    lastOperation.current = undefined;
  };

  const calculateSubResult = () => {
    const [num1, operation, num2] = formula.split(" ");

    const v1 = Number(num1);
    const v2 = Number(num2); // Será NaN si aún no se ingresa el segundo número

    if (isNaN(v2)) return v1;

    switch (operation) {
      case Operator.add:
        return v1 + v2;

      case Operator.subtract:
        return v1 - v2;

      case Operator.multiply:
        return v1 * v2;

      case Operator.divide:
        return v1 / v2;

      default:
        throw new Error(`Operation not supported: ${operation}`);
    }
  };
  return {
    // Props (Estado expuesto)
    formula,
    number,
    prevNumber,

    // Methods (Acciones expuestas)
    buildNumber,
    clean,
    toggleNegative,
    deleteLast,

    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateResult,
  };
};
