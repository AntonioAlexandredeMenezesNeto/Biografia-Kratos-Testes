import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 10 }, // Sobe para 10 usuários simultâneos
    { duration: '20s', target: 20 }, // Mantém 20 usuários simultâneos
    { duration: '10s', target: 0 },  // Finaliza gradualmente
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% das requisições abaixo de 500ms
    http_req_failed: ['rate<0.01'],   // Menos de 1% de falhas
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://127.0.0.1:5500';

export default function () {
  const res = http.get(`${BASE_URL}/index.html`);

  check(res, {
    'Status 200 OK': (r) => r.status === 200,
    'Página contém título Kratos': (r) => r.body.includes('O fantasma de esparta'),
    'Tempo de resposta < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1);
}