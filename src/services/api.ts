const BASE_URL = "https://taller-mecanico7cm1.onrender.com/api"; 

export const apiService = {
  listarClientes: () => fetch(`${BASE_URL}/clientes`).then(res => res.json()),
  crearCliente: (data: any) => fetch(`${BASE_URL}/clientes`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json()),

  listarMecanicos: () => fetch(`${BASE_URL}/mecanicos`).then(res => res.json()),
  crearMecanico: (data: any) => fetch(`${BASE_URL}/mecanicos`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json()),

  listarVehiculos: () => fetch(`${BASE_URL}/vehiculos`).then(res => res.json()),
  crearVehiculo: (data: any) => fetch(`${BASE_URL}/vehiculos`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json()),

  listarOrdenes: () => fetch(`${BASE_URL}/ordenes`).then(res => res.json()),
  crearOrden: (data: any) => fetch(`${BASE_URL}/ordenes`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json()),
  actualizarOrden: (id: number, data: any) => fetch(`${BASE_URL}/ordenes/${id}`, {
    method: 'PUT', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json()),

  enviarEmail: (id: number) => fetch(`${BASE_URL}/reportes/orden/${id}/email`, { method: 'POST' }).then(res => res.text()),
  descargarPdf: (id: number) => window.open(`${BASE_URL}/reportes/orden/${id}/pdf`, '_blank'),
};