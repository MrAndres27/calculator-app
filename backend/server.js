const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3800;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API de Calculadora funcionando en puerto 3800' });
});

app.post('/calculate', (req, res) => {
  try {
    const { num1, num2, operation } = req.body;

    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      return res.status(400).json({ error: 'Los valores deben ser números válidos' });
    }

    let result;

    switch (operation) {
      case 'add':
        result = n1 + n2;
        break;
      case 'subtract':
        result = n1 - n2;
        break;
      case 'multiply':
        result = n1 * n2;
        break;
      case 'divide':
        if (n2 === 0) {
          return res.status(400).json({ error: 'No se puede dividir por cero' });
        }
        result = n1 / n2;
        break;
      default:
        return res.status(400).json({ error: 'Operación no válida' });
    }

    res.json({ 
      result,
      operation,
      num1: n1,
      num2: n2
    });

  } catch (error) {
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Servidor backend corriendo en puerto ${PORT}`);
});