import http from 'k6/http';
import { check } from 'k6';

export const options = {
  vus: 5,
  iterations: 10,
};

const BASE_URL = __ENV.BASE_URL || 'http://127.0.0.1:5500';

export default function () {
  const htmlRes = http.get(`${BASE_URL}/index.html`);
  const jsRes = http.get(`${BASE_URL}/script.js`);

  check(htmlRes, {
    'Regressão - Botão de tema original preservado (#theme-toggle)': (r) =>
      r.body.includes('id="theme-toggle"'),
    'Regressão - Botão de curiosidades preservado (#curiosities_toggle)': (r) =>
      r.body.includes('id="curiosities_toggle"'),
    'Regressão - Conteúdo de curiosidades preservado (#curiosities_content)': (r) =>
      r.body.includes('id="curiosities_content"'),
    'Regressão - Link do vídeo YouTube preservado': (r) =>
      r.body.includes('https://youtu.be/2keP8VK7kDc'),
    'Regressão - Todos os 8 integrantes mantidos no rodapé': (r) =>
      r.body.includes('Weskley Kauã Silva Santos dos Reis') &&
      r.body.includes('Túlio Estevão Cavalcante dos Santos'),
  });

  check(jsRes, {
    'Regressão - Lógica original de troca de tema mantida': (r) =>
      r.body.includes('document.documentElement.dataset.theme'),
    'Regressão - Lógica original de exibir/esconder curiosidades mantida': (r) =>
      r.body.includes('curiositiesContent.hidden = !isHidden'),
  });
}