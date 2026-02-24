import { useState } from "react";
import "./App.css";

function App() {
  const [currentPin, setCurrentPin] = useState("1234567890");
  const [input, setInput] = useState("");
  const [display, setDisplay] = useState("INPUT CODE");
  const [mode, setMode] = useState("normal"); 
  // normal | verify | newPin

  const handleNumberClick = (num) => {
    setInput((prev) => prev + num);
  };

  const handleEnter = () => {
    if (mode === "normal") {
      if (input === currentPin) {
        setDisplay("OPEN");
      } else {
        setDisplay("LOCKED");
      }
      setInput("");
    }

    else if (mode === "verify") {
      if (input === currentPin) {
        setDisplay("ENTER NEW CODE");
        setMode("newPin");
      } else {
        setDisplay("INVALID CODE");
      }
      setInput("");
    }

    else if (mode === "newPin") {
      if (input.length >= 8) {
        setCurrentPin(input);
        setDisplay("CHANGE CODE SUCCESSFUL");
        setMode("normal");
      } else {
        setDisplay("CODE SHOULD BE 8 DIGITS");
      }
      setInput("");
    }
  };

  const handleReset = () => {
    setInput("");
    setDisplay("INPUT CODE");
    setMode("normal");
  };

  const handlePin = () => {
    setInput("");
    setDisplay("ENTER CURRENT CODE");
    setMode("verify");
  };

  const handleName = () => {
    setDisplay("CARL ANTON DAVID");
  };

  const handleSubj = () => {
    setDisplay("C-PEITEL3");
  };

  const buttons = [
    "7","8","9",
    "4","5","6",
    "1","2","3",
    "RESET","0","ENTER",
    "NAME","SUBJ","PIN"
  ];

  return (
    <div className="container">
      <div className="display">
        {input || display}
      </div>

      <div className="keypad">
        {buttons.map((btn, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isNaN(btn)) handleNumberClick(btn);
              else if (btn === "ENTER") handleEnter();
              else if (btn === "RESET") handleReset();
              else if (btn === "PIN") handlePin();
              else if (btn === "NAME") handleName();
              else if (btn === "SUBJ") handleSubj();
            }}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
