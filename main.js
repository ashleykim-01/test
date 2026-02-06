const lottoNumbersDiv = document.getElementById('lotto-numbers');
const generateBtn = document.getElementById('generate-btn');

function generateLottoNumbers() {
    const numbers = new Set();
    while (numbers.size < 6) {
        const randomNumber = Math.floor(Math.random() * 45) + 1;
        numbers.add(randomNumber);
    }
    return Array.from(numbers);
}

function displayLottoNumbers() {
    const lottoNumbers = generateLottoNumbers();
    lottoNumbersDiv.innerHTML = '';
    lottoNumbers.forEach(number => {
        const lottoNumberDiv = document.createElement('div');
        lottoNumberDiv.classList.add('lotto-number');
        lottoNumberDiv.textContent = number;
        lottoNumbersDiv.appendChild(lottoNumberDiv);
    });
}

generateBtn.addEventListener('click', displayLottoNumbers);

// Initial generation
displayLottoNumbers();
