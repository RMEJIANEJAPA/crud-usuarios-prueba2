const User = require('../models/userModel');

async function index(req, res, next) {
  try {
    const { page = 1, limit = 10, search = '', sort = 'id', order = 'ASC' } = req.query;
    const { rows, total } = await User.findAll({
      page:   Math.max(1, parseInt(page)),
      limit:  Math.min(100, Math.max(1, parseInt(limit))),
      search: search.trim(),
      sort,
      order,
    });

    res.json({
      success: true,
      data:    rows,
      meta: {
        total,
        page:      parseInt(page),
        limit:     parseInt(limit),
        lastPage:  Math.ceil(total / limit),
      },
    });
  } catch (err) { next(err); }
}

async function show(req, res, next) {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'Usuario no encontrado' });
    res.json({ success: true, data: user });
  } catch (err) { next(err); }
}

async function store(req, res, next) {
  try {
    const duplicate = await User.findByEmail(req.body.email);
    if (duplicate) return res.status(409).json({ success: false, message: 'El email ya está registrado' });

    const user = await User.create(req.body);
    res.status(201).json({ success: true, data: user, message: 'Usuario creado correctamente' });
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const existing = await User.findById(req.params.id);
    if (!existing) return res.status(404).json({ success: false, message: 'Usuario no encontrado' });

    const duplicate = await User.findByEmail(req.body.email, req.params.id);
    if (duplicate) return res.status(409).json({ success: false, message: 'El email ya está en uso por otro usuario' });

    const user = await User.update(req.params.id, req.body);
    res.json({ success: true, data: user, message: 'Usuario actualizado correctamente' });
  } catch (err) { next(err); }
}

async function destroy(req, res, next) {
  try {
    const deleted = await User.remove(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Usuario no encontrado' });
    res.json({ success: true, message: 'Usuario eliminado correctamente' });
  } catch (err) { next(err); }
}

module.exports = { index, show, store, update, destroy };
