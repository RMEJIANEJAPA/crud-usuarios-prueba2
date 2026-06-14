function errorHandler(err, req, res, _next) {
  console.error(err);

  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ success: false, message: 'El email ya está registrado' });
  }

  const status  = err.status  || 500;
  const message = err.message || 'Error interno del servidor';
  res.status(status).json({ success: false, message });
}

function notFound(req, res) {
  res.status(404).json({ success: false, message: `Ruta ${req.method} ${req.originalUrl} no encontrada` });
}

module.exports = { errorHandler, notFound };
