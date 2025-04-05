document.addEventListener('DOMContentLoaded', () => {
  const matrixA = document.getElementById('matrixA');
  const matrixB = document.getElementById('matrixB');
  const resultMatrix = document.getElementById('resultMatrix');
  const operationSelect = document.getElementById('operation');
  const sizeAMInput = document.getElementById('sizeAM');
  const sizeANInput = document.getElementById('sizeAN');
  const sizeBNInput = document.getElementById('sizeBN');
  const sizeBPInput = document.getElementById('sizeBP');
  const generateButton = document.getElementById('generateButton');
  const clearButton = document.getElementById('clearButton');
  const calculateButton = document.getElementById('calculateButton');
  const errorMessage = document.getElementById('errorMessage');

  const createMatrix = (tbody, rows, cols, initialValue = 0) => {
    tbody.innerHTML = '';
    for (let i = 0; i < rows; i++) {
      const row = document.createElement('tr');
      for (let j = 0; j < cols; j++) {
        const cell = document.createElement('td');
        const input = document.createElement('input');
        input.type = 'number';
        input.value = initialValue;
        cell.appendChild(input);
        row.appendChild(cell);
      }
      tbody.appendChild(row);
    }
  };

  const getMatrixValues = (tbody) => {
    const matrix = [];
    const rows = tbody.querySelectorAll('tr');
    for (let i = 0; i < rows.length; i++) {
      const cells = rows[i].querySelectorAll('td');
      const rowValues = [];
      for (let j = 0; j < cells.length; j++) {
        const input = cells[j].querySelector('input');
        rowValues.push(parseFloat(input.value) || 0);
      }
      matrix.push(rowValues);
    }
    return matrix;
  };

  const setMatrixValues = (tbody, matrix) => {
    const rows = tbody.querySelectorAll('tr');
    for (let i = 0; i < rows.length; i++) {
      const cells = rows[i].querySelectorAll('td');
      for (let j = 0; j < cells.length; j++) {
        const input = cells[j].querySelector('input');
        input.value = matrix[i][j];
      }
    }
  };

  const addMatrices = (matrixA, matrixB) => {
    const result = [];
    for (let i = 0; i < matrixA.length; i++) {
      const row = [];
      for (let j = 0; j < matrixA[i].length; j++) {
        row.push(matrixA[i][j] + matrixB[i][j]);
      }
      result.push(row);
    }
    return result;
  };

  const subtractMatrices = (matrixA, matrixB) => {
    const result = [];
    for (let i = 0; i < matrixA.length; i++) {
      const row = [];
      for (let j = 0; j < matrixA[i].length; j++) {
        row.push(matrixA[i][j] - matrixB[i][j]);
      }
      result.push(row);
    }
    return result;
  };

  const multiplyMatrices = (matrixA, matrixB) => {
    const result = [];
    for (let i = 0; i < matrixA.length; i++) {
      const row = [];
      for (let j = 0; j < matrixB[0].length; j++) {
        let sum = 0;
        for (let k = 0; k < matrixA[i].length; k++) {
          sum += matrixA[i][k] * matrixB[k][j];
        }
        row.push(sum);
      }
      result.push(row);
    }
    return result;
  };

  const updateMatrixColors = (operation) => {
    const matrixAContainer = document.getElementById('matrixAContainer');
    const matrixBContainer = document.getElementById('matrixBContainer');
    const resultMatrixContainer = document.getElementById('resultMatrixContainer');

    matrixAContainer.classList.remove('suma', 'resta', 'multiplicacion');
    matrixBContainer.classList.remove('suma', 'resta', 'multiplicacion');
    resultMatrixContainer.classList.remove('suma', 'resta', 'multiplicacion');

    matrixAContainer.classList.add(operation);
    matrixBContainer.classList.add(operation);
    resultMatrixContainer.classList.add(operation);
  };

  const generateRandomValue = () => {
    return Math.floor(Math.random() * (10 - (-10) + 1)) + (-10); // Valores aleatorios entre -10 y 10
  };

  const generateMatrices = () => {
    const sizeAM = parseInt(sizeAMInput.value, 10);
    const sizeAN = parseInt(sizeANInput.value, 10);
    const sizeBN = parseInt(sizeBNInput.value, 10);
    const sizeBP = parseInt(sizeBPInput.value, 10);

    if (sizeAN !== sizeBN) {
      errorMessage.textContent = 'El número de columnas de A debe ser igual al número de filas de B para la multiplicación.';
      return;
    }

    errorMessage.textContent = '';
    createMatrix(matrixA, sizeAM, sizeAN);
    createMatrix(matrixB, sizeBN, sizeBP);
    createMatrix(resultMatrix, sizeAM, sizeBP, 0); // Inicializar con 0 solo la matriz de resultado

    // Generar valores aleatorios para matriz A
    for (let i = 0; i < sizeAM; i++) {
      for (let j = 0; j < sizeAN; j++) {
        const cell = matrixA.rows[i].cells[j].querySelector('input');
        cell.value = generateRandomValue();
      }
    }

    // Generar valores aleatorios para matriz B
    for (let i = 0; i < sizeBN; i++) {
      for (let j = 0; j < sizeBP; j++) {
        const cell = matrixB.rows[i].cells[j].querySelector('input');
        cell.value = generateRandomValue();
      }
    }
  };

  const calculate = () => {
    const operation = operationSelect.value;
    const matrixAValues = getMatrixValues(matrixA);
    const matrixBValues = getMatrixValues(matrixB);
    let result;

    switch (operation) {
      case 'suma':
        if (matrixAValues.length !== matrixBValues.length || matrixAValues[0].length !== matrixBValues[0].length) {
          errorMessage.textContent = 'Las matrices deben tener el mismo tamaño para la suma.';
          return;
        }
        result = addMatrices(matrixAValues, matrixBValues);
        break;
      case 'resta':
        if (matrixAValues.length !== matrixBValues.length || matrixAValues[0].length !== matrixBValues[0].length) {
          errorMessage.textContent = 'Las matrices deben tener el mismo tamaño para la resta.';
          return;
        }
        result = subtractMatrices(matrixAValues, matrixBValues);
        break;
      case 'multiplicacion':
        if (matrixAValues[0].length !== matrixBValues.length) {
          errorMessage.textContent = 'El número de columnas de A debe ser igual al número de filas de B para la multiplicación.';
          return;
        }
        result = multiplyMatrices(matrixAValues, matrixBValues);
        break;
      default:
        result = [];
    }

    errorMessage.textContent = '';
    setMatrixValues(resultMatrix, result);
    updateMatrixColors(operation);
  };

  const clearMatrices = () => {
    matrixA.innerHTML = '';
    matrixB.innerHTML = '';
    resultMatrix.innerHTML = '';
    sizeAMInput.value = '3';
    sizeANInput.value = '3';
    sizeBNInput.value = '3';
    sizeBPInput.value = '3';
    errorMessage.textContent = '';
  };

  // Generar matrices iniciales de 3x3
  generateMatrices();

  generateButton.addEventListener('click', generateMatrices);
  clearButton.addEventListener('click', clearMatrices);
  calculateButton.addEventListener('click', calculate);
});