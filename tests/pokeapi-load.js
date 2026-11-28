import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '15s', target: 5 },   // Rampa inicial a 5 usuarios virtuales
    { duration: '30s', target: 15 },  // Carga sostenida de 15 usuarios virtuales
    { duration: '15s', target: 0 },   // Descenso ordenado a 0 usuarios
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],     // Menos del 1% de errores HTTP
    http_req_duration: ['p(95)<1500'],  // El 95% de las respuestas bajo 1500 ms
  },
};

export default function () {
  const resSingle = http.get('https://pokeapi.co/api/v2/pokemon/ditto');
  check(resSingle, {
    'GET /pokemon/ditto estado 200': (r) => r.status === 200,
    'GET /pokemon/ditto tiene nombre': (r) => r.body && r.body.includes('ditto'),
  });

  const resList = http.get('https://pokeapi.co/api/v2/pokemon?limit=20&offset=0');
  check(resList, {
    'GET /pokemon lista estado 200': (r) => r.status === 200,
  });

  sleep(1);
}