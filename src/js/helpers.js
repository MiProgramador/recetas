// helpers.js
import { TIMEOUT_SEC } from './config.js';

const timeout = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(() => {
      reject(new Error(`La solicitud tardó más de ${s} segundos`));
    }, s * 1000);
  });
};

export const getJSON = async function (url) {
  try {
    const fetchPro = fetch(url);
    const res = await Promise.race([fetchPro, timeout(TIMEOUT_SEC)]);

    if (!res.ok) throw new Error(`Error al obtener datos: ${res.status}`);
    const data = await res.json();
    return data;
  } catch (err) {
    throw err;
  }
};

