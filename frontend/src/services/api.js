import axios from 'axios';

const clienteHttp = axios.create({ baseURL: '/api/v1', timeout: 12000 });

export function getToken() { return sessionStorage.getItem('gaselvolcan_token'); }

clienteHttp.interceptors.request.use(config => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export async function api(path, options = {}) {
  try {
    const res = await clienteHttp.request({
      url: path,
      method: options.method || 'GET',
      data: options.body,
      headers: options.headers,
    });
    return res.data ?? null;
  } catch (err) {
    if (!err.response) throw new Error('No se pudo conectar con Spring Boot. Comprueba el puerto 8080.');
    const status = err.response.status;
    const data = err.response.data;
    if (status === 401) throw new Error('La sesión no es válida o ha expirado (401). Inicia sesión de nuevo.');
    if (status === 403) throw new Error('Tu cuenta no tiene permiso para esta acción (403).');
    const detail = typeof data === 'object' && data ? (data.error || data.message || data.detail) : null;
    throw new Error(detail || `No se pudo completar la operación (${status}).`);
  }
}

// Spring HATEOAS devuelve colecciones dentro de _embedded, no un arreglo directo.
export function itemsDeRespuesta(data) {
  if (Array.isArray(data)) return data;
  if (data?._embedded) {
    const valor = Object.values(data._embedded).find(Array.isArray);
    return valor || [];
  }
  if (Array.isArray(data?.content)) return data.content;
  return [];
}

export const productosApi = {
  listar: async () => itemsDeRespuesta(await api('/productos')),
  obtener: (id) => api(`/productos/${id}`),
  crear: (datos) => api('/productos', { method: 'POST', body: datos }),
  actualizar: (id, datos) => api(`/productos/${id}`, { method: 'PUT', body: datos }),
  eliminar: (id) => api(`/productos/${id}`, { method: 'DELETE' }),
};
export const clientesApi = {
  listar: async () => itemsDeRespuesta(await api('/clientes')),
  obtener: (id) => api(`/clientes/${id}`),
  crear: (datos) => api('/clientes', { method: 'POST', body: datos }),
  actualizar: (id, datos) => api(`/clientes/${id}`, { method: 'PUT', body: datos }),
  eliminar: (id) => api(`/clientes/${id}`, { method: 'DELETE' }),
};
export const ventasApi = {
  listar: async () => itemsDeRespuesta(await api('/ventas')),
  obtener: (id) => api(`/ventas/${id}`),
  crear: (datos) => api('/ventas', { method: 'POST', body: datos }),
  actualizar: (id, datos) => api(`/ventas/${id}`, { method: 'PUT', body: datos }),
  eliminar: (id) => api(`/ventas/${id}`, { method: 'DELETE' }),
};
export const authApi = {
  login: (email, password) => api('/auth/login', { method: 'POST', body: { email, password } }),
  registro: (nombre, email, password) => api('/auth/registro', { method: 'POST', body: { nombre, email, password } }),
};

// El servidor calcula el precio desde MySQL; el navegador solo envía ID y cantidad.
export const comprasApi = {
  confirmar: (items, direccion, telefono) => api('/compras', { method: 'POST', body: { items, direccion, telefono } }),
};

export const pedidosApi = {
 mis: () => api('/pedidos/mis'),
 operacion: () => api('/pedidos/operacion'),
 asignar: (id,repartidorEmail) => api(`/pedidos/${id}/asignar`,{method:'PUT',body:{repartidorEmail}}),
 actualizarEstado: (id,estado) => api(`/pedidos/${id}/estado`,{method:'PUT',body:{estado}}),
};
