// TASK 1


// document.addEventListener("DOMContentLoaded", function() {
//
//     const range = document.querySelector("#myRange");
//
//     const textElement = document.querySelector("#text");
//
//     range.addEventListener("input", function() {
//         const fontSize = range.value + "5px";
//
//         textElement.style.fontSize = fontSize;
//     });
// });





// TASK 2


// document.addEventListener("DOMContentLoaded", function () {
//     const display = document.querySelector("#display");
//     const buttons = document.querySelectorAll("button");
//     let currentInput = "";
//
//     buttons.forEach(button => {
//         button.addEventListener("click", function () {
//             const value = this.textContent;
//
//             if (value === "C") {
//
//                 currentInput = "";
//                 display.value = "";
//             }
//             else if (value === "=") {
//
//                 const result = eval(currentInput);
//                 display.value = result;
//                 currentInput = result.toString();
//             }
//             else {
//                 currentInput += value;
//                 display.value = currentInput;
//             }
//         });
//     });
// });