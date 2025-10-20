document.addEventListener("DOMContentLoaded", function () {
    const display = document.querySelector("#display");
    const buttons = document.querySelectorAll("button");
    let currentInput = "";

    buttons.forEach(button => {
        button.addEventListener("click", function () {
            const value = this.textContent;

            if (value === "C") {

                currentInput = "";
                display.value = "";
            }
            else if (value === "=") {

                const result = eval(currentInput);
                display.value = result;
                currentInput = result.toString();
            }
            else {
                currentInput += value;
                display.value = currentInput;
            }
        });
    });
});