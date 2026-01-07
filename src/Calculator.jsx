import React, { useState } from "react";
import "./Calculator.css";

function Calculator() {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [result, setResult] = useState("");

    function calculate(op) {
        const a = Number(num1);
        const b = Number(num2);

        if (op === "+") setResult(a + b);
        if (op === "-") setResult(a - b);
        if (op === "*") setResult(a * b);
        if (op === "/") setResult(b !== 0 ? a / b : "Error");
    }
    function clearAll() {
        setNum1("");
        setNum2("");
        setResult("");
    }

    return (
        <div className="calculator-container">
            <h2> Calculator</h2>
            <table className="calculator-table" border="1">
                <tbody>
                    <tr>
                        <td>Enter number 1</td>
                        <td>
                            <input
                                type="text"
                                value={num1}
                                onChange={(e) => setNum1(e.target.value)}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td>entre number 2</td>
                        <td>
                            <input
                                type="text"
                                value={num2}
                                onChange={(e) => setNum2(e.target.value)}
                            />
                        </td>
                    </tr>


                    <tr>
                        <td>output</td>
                        <td>
                            <input type="text" value={result} readOnly />
                        </td>
                    </tr>
                    
                    <tr>
                        
                        <td colSpan="2">
                            <button onClick={() => calculate("*")}>*</button>
                            <button onClick={() => calculate("+")}>+</button>
                            <button onClick={() => calculate("-")}>-</button>
                            <button onClick={() => calculate("/")}>/</button>
                            <button onClick={clearAll}>c</button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export default Calculator;
