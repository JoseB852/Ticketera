
const db = require("../config/db")


const getTickets = async (req, res, next) => {
    try {
        const [rows] = await db.query("SELECT * FROM tickets ")
        
        res.json({
            success : true,
            data : rows
        })

    } catch (error) {
        next(error)
    }
}

const addTickets = async (req, res, next) => {
    try {

        const {title, description, status, priority, type, assignedTo} = req.body
        const query = "INSERT INTO tickets (title, description, status, priority, type, assignedTo)  VALUES( ?,?,?,?,?,? )"
        const [result] = await db.query(query, [title, description, status, priority, type, assignedTo ])

        res.json({
            success : true,
            data : {
                id : result.insertId,
                title,
                description,
                status,
                priority,
                type,
                assignedTo,
               
            }
        })
        
    } catch (error) {
        next(error)
    }
}

const updateTickets = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        if (isNaN(id)) {
            return res.status(400).json({
                error: "ID invalido"
            });
        }

        const fields = [];
        const values = [];

        if (req.body.title !== undefined) {
            fields.push("title = ?");
            values.push(req.body.title);
        }

        if (req.body.description !== undefined) {
            fields.push("description = ?");
            values.push(req.body.description);
        }

        if (req.body.status !== undefined) {
            fields.push("status = ?");
            values.push(req.body.status);
        }

        if (req.body.priority !== undefined) {
            fields.push("priority = ?");
            values.push(req.body.priority);
        }

        if (req.body.type !== undefined) {
            fields.push("type = ?");
            values.push(req.body.type);
        }

        if (req.body.assignedTo !== undefined) {
            fields.push("assignedTo = ?");
            values.push(req.body.assignedTo);
        }

        if (fields.length === 0) {
            return res.status(400).json({
                error: "No hay datos para actualizar"
            });
        }

        const query = `UPDATE tickets SET ${fields.join(", ")} WHERE id = ?`;
        values.push(id);

        const [result] = await db.query(query, values);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: "Ticket no encontrado"
            });
        }

        res.json({
            success: true,
            message: "Ticket actualizado correctamente"
        });

    } catch (error) {
        console.error(error);
        next(error);
    }
};

const deleteTickets = async (req, res, next) => {
    try {
        const id = Number(req.params.id)
        if(isNaN(id)){
            return res.status(400).json({
                error : "ID invalido"
            })
        }

        const query = "DELETE FROM tickets WHERE id  = ?"
        const[result] = await db.query(query, [id])

        if(result.affectedRows ===0){
            return res.status(404).json({
                error : "Ticket no encontrado"
            })
           
        }
        res.json({
            success : true,
            message : "Ticket eliminado correctamente"
        })
    } catch (error) {
        next(error)
    }
    
}

module.exports = {
    getTickets,
    addTickets,
    updateTickets,
    deleteTickets
}
