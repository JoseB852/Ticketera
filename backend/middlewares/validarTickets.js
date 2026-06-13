const validarTickets = (req, res, next) => {
    const { title, description, status, priority, type, assignedTo } = req.body;

    if (!title || !description || !status || !priority || !type || !assignedTo) {
        return res.status(400).json({
            error: "Todos los campos son obligatorios"
        });
    }

    next();
};

const validarUpdateTickets = (req, res, next) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            error: "No hay datos para actualizar"
        });
    }

    next();
};

module.exports = {
    validarTickets,
    validarUpdateTickets
};