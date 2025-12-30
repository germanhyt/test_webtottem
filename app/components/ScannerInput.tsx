"use client";

import { useState, useRef, useEffect } from "react";

interface ScannerInputProps {
  onCodeScanned?: (code: string) => void;
}

export default function ScannerInput({ onCodeScanned }: ScannerInputProps) {
  const [scannedCode, setScannedCode] = useState<string>("");
  const [showMessage, setShowMessage] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Maneja la captura de códigos del scanner
  useEffect(() => {
    const handleInput = (e: Event) => {
      const target = e.target as HTMLInputElement;
      if (target.value && onCodeScanned) {
        onCodeScanned(target.value);
      }
    };

    const input = inputRef.current;
    if (input) {
      input.addEventListener("input", handleInput);
      return () => {
        input.removeEventListener("input", handleInput);
      };
    }
  }, [onCodeScanned]);

  // Los scanners normalmente envían un Enter al final
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && scannedCode.trim()) {
      // El scanner normalmente captura el código completo
      handleButtonClick();
    }
  };

  const handleButtonClick = () => {
    if (scannedCode.trim()) {
      setShowMessage(true);
      // Ocultar el mensaje después de 3 segundos
      setTimeout(() => {
        setShowMessage(false);
      }, 3000);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setScannedCode(e.target.value);
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-md">
      <div className="w-full">
        <label
          htmlFor="scanner-input"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Escanear Código:
        </label>
        <input
          ref={inputRef}
          id="scanner-input"
          type="text"
          value={scannedCode}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          placeholder="Coloca el código aquí o escanea..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
          autoFocus
        />
      </div>

      <button
        onClick={handleButtonClick}
        disabled={!scannedCode.trim()}
        className="w-full px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-md hover:shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        Mostrar Mensaje
      </button>

      {showMessage && (
        <div className="mt-4 p-4 bg-blue-100 border border-blue-400 text-blue-800 rounded-lg text-center font-semibold text-lg animate-fade-in">
          Hola Mundo
        </div>
      )}

      {scannedCode && (
        <div className="mt-2 text-sm text-gray-600">
          Código escaneado: <span className="font-mono font-semibold">{scannedCode}</span>
        </div>
      )}
    </div>
  );
}

