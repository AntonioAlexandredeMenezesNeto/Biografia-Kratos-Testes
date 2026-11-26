import http from 'k6/http';
import { check } from 'k6';

export const options = {
  vus: 5,
  iterations: 10,
};

const BASE_URL = __ENV.BASE_URL || 'http://127.0.0.1:5500';

export default function () {
  const html = http.get(`${BASE_URL}/index.html`);
  const css = http.get(`${BASE_URL}/style.css`);
  const js = http.get(`${BASE_URL}/script.js`);
  const logo = http.get(`${BASE_URL}/GOWRG_Logo_Transparent.png`);
  const thumb = http.get(`${BASE_URL}/god-of-war.jpg`);

  check(null, {
    'Integração - Todos os recursos retornam HTTP 200': () =>
      html.status === 200 &&
      css.status === 200 &&
      js.status === 200 &&
      logo.status === 200 &&
      thumb.status === 200,

    'Integração HTML <-> JS (Nova Funcionalidade 1 - Citações)': () =>
      html.body.includes('id="new-quote-btn"') &&
      js.body.includes("querySelector('#new-quote-btn')"),

    'Integração HTML <-> JS (Nova Funcionalidade 2 - Arsenal)': () =>
      html.body.includes('data-weapon="leviathan"') &&
      js.body.includes("querySelectorAll('.arsenal_tab')"),

    'Integração HTML <-> JS (Nova Funcionalidade 3 - Filtro Integrantes)': () =>
      html.body.includes('id="search-member"') &&
      js.body.includes("querySelector('#search-member')"),

    'Integração HTML <-> CSS (Estilos das novas seções vinculados)': () =>
      css.body.includes('.quote_box') &&
      css.body.includes('.arsenal_tabs') &&
      css.body.includes('.search_member_input'),
  });
}