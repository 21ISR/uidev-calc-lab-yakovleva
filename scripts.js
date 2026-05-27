const buttons = document.querySelectorAll('.button');
const dis = document.querySelector('.display');

let currentExpression = '';

function handleButton(button) {
    const value = button.target.textContent;

    if (value === '=') {
        if (dis.innerHTML.includes('%')) {
            const proc = dis.innerHTML.split('%')
            currentExpression = eval(proc[0] * proc[1] / 100)
            dis.innerHTML = currentExpression
        } else if (currentExpression === '0÷0') {
            currentExpression = ''
            dis.innerHTML = 'Нельзя'
        } else {
            let result = eval(dis.innerHTML.replaceAll("×", "*").replaceAll("÷", "/").replaceAll("−", "-"))
            console.log(result)
            dis.innerHTML = result
            currentExpression = result
        }
    } else if (value === '%') {
        currentExpression = eval(dis.innerHTML) + "%"
        dis.innerHTML = currentExpression
    } else if (value === 'AC') {
        console.log("кнопка очистки нажата")
        currentExpression = ''
        dis.innerHTML = "0"
    } else if (value === "." && dis.innerHTML.at(-1) === ".") {
        return
    } else {
        currentExpression += value
        console.log(currentExpression);
        dis.innerHTML = currentExpression
    }

}

buttons.forEach(button => {
    button.addEventListener('click', handleButton);
});