const buttons = document.querySelectorAll('.button');
const dis = document.querySelector('.display');

let currentExpression = '';

function handleButton(button) {
    const value = button.target.textContent;

    if (value === '=') {
        console.log("кнопка равно нажата")
        let result = eval(dis.innerHTML.replaceAll("×", "*").replaceAll("÷", "/").replaceAll("−", "-"))
        dis.innerHTML = result
        currentExpression = result
        console.log (result)
    } else if (value === 'AC') {
        console.log("кнопка очистки нажата")
        currentExpression = ''
        dis.innerHTML = "0"
    } else {
        //F
        currentExpression += value
        console.log(currentExpression);
        dis.innerHTML = currentExpression
    }
    
}

buttons.forEach(button => {
    button.addEventListener('click', handleButton);
});