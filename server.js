const express = require('express');
const app = express();

const products = [
  { id: 1, name: 'Notebook Pro',    category: 'eletronicos', price: 3500, stock: 10 },
  { id: 2, name: 'Mouse Wireless',  category: 'eletronicos', price: 89,   stock: 50 },
  { id: 3, name: 'Cadeira Gamer',   category: 'moveis',      price: 1200, stock: 5  },
  { id: 4, name: 'Mesa de Escritório', category: 'moveis',   price: 800,  stock: 8  },
  { id: 5, name: 'Teclado Mecânico', category: 'eletronicos', price: 350,  stock: 20 },
  { id: 6, name: 'Monitor 27"',     category: 'eletronicos', price: 1800, stock: 12 },
];

// BUG: retorna todos os produtos sem suporte a filtros
// Implementar filtros via query string:
//   ?category=eletronicos  → filtra por categoria
//   ?minPrice=100          → preço mínimo
//   ?maxPrice=1000         → preço máximo
//   ?sort=price_asc        → ordena por preço crescente
//   ?sort=price_desc       → ordena por preço decrescente
//   ?inStock=true          → apenas com estoque > 0
app.get('/products', (req, res) => {
  res.json(products); // TODO: aplicar filtros
});

app.listen(3000);
