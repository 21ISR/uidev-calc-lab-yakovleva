const buttons = document.querySelectorAll('.button');

let currentExpression = '';

function handleButton(button) {
    const value = button.target.textContent;

    if (value === '=') {
        console.log("кнопка равно нажата")
    } else if (value === 'AC') {
        console.log("кнопка очистки нажата")
    } else if (value === '%') {
        console.log("кнопка процента нажата")
    } else {
      // Добавляем значение к текущему выражению
      // Изменение HTML элемента на экране на текущее значение
    }
    
}

buttons.forEach(button => {
    button.addEventListener('click', handleButton);
});