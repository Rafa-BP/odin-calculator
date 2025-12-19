const inputView = document.getElementById("input-view");

let operator = "";
let valueA = ""; 
let valueB = "";
let debounce = 1;

function operate(a, b, expression) {
    a = parseFloat(a);
    b = parseFloat(b);
    switch (expression) {
        case "+":
            return (a + b).toFixed(2);
        case "-":
            return (a - b).toFixed(2);
        case "x":
            return (a * b).toFixed(2);
        case "÷":
            if (valueB != 0) {
                return (a / b).toFixed(2);
            } else {
                return "";
            };
        };
    debounce = 1;
    return 0; // Default value
};

document.addEventListener("click", e => {
    if (e.target.id === "clear") {
        operator = "";
        valueA = "";
        valueB = "";
        debounce = 1;
    };

    if (e.target.id === "math-button") {
        (operator == 0) 
        ? valueA += e.target.innerText 
        : valueB += e.target.innerText;
    };

    if (e.target.id === "expression") {
        if (operator == 0) {
            operator = e.target.innerText;
        } else if (valueB != 0) {
            valueA = operate(valueA, valueB, operator);
            operator = e.target.innerText;
            valueB = "";
        } else {
            operator = e.target.innerText;
        };
        debounce = 1
    };

    if (e.target.id === "equals") {
        if (valueA && valueB) {
            valueA = operate(valueA, valueB, operator);
            operator = "";
            valueB = "";
        };
    };

    if (e.target.id === "dot" && debounce == 1) {
        if (operator == 0 && valueA != 0) {
            valueA += ".";
            debounce = 0;
        } else if (valueB != 0) {
            valueB += ".";
            debounce = 0;
        };
    };

    inputView.value = (valueB == 0) ? `${valueA}` : `${valueB}`;
});