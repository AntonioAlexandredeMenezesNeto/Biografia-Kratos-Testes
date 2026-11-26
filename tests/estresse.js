import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 25 },
    { duration: '15s', target: 60 },
    { duration: '15s', target: 100 }, // Pico de estresse (100 VUs)
    { duration: '10s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'], // Tolera até 5% de erro sob estresse extremo
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://127.0.0.1:5500';

export default function () {
  const responses = http.batch([
    ['GET', `${BASE_URL}/index.html`],
    ['GET', `${BASE_URL}/style.css`],
    ['GET', `${BASE_URL}/script.js`],
    ['GET', `${BASE_URL}/GOWRG_Logo_Transparent.png`],
  ]);

  check(responses[0], {
    'HTML respondeu 200 sob estresse': (r) => r.status === 200,
  });

  check(responses[1], {
    'CSS respondeu 200 sob estresse': (r) => r.status === 200,
  });

  check(responses[2], {
    'JS respondeu 200 sob estresse': (r) => r.status === 200,
  });

  sleep(0.5);
}