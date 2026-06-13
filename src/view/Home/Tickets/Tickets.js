import React, { useContext, useState } from "react";
import "./Tickets.css";
import {
  DndContext,
  closestCenter,
  useDraggable,
  useDroppable
} from "@dnd-kit/core";
import { TicketsContext } from "../../../context/TicketsContext";
import { Modal } from "bootstrap";

export default function Tickets() {
  const { tickets, setTickets, addTickets, updateTickets } =
    useContext(TicketsContext);

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "",
    priority: "",
    type: "",
    assignedTo: ""
  });

  const columns = [
    { key: "todo", title: "To Do" },
    { key: "in-progress", title: "In Progress" },
    { key: "in-review", title: "In Review" },
    { key: "done", title: "Done" }
  ];

  const moveTicket = (id, newStatus) => {
    setTickets(prev =>
      prev.map(t =>
        t.id === id ? { ...t, status: newStatus } : t
      )
    );
  };

  const handleDragEnd = ({ active, over }) => {
    if (!over) return;

    const id = Number(active.id);
    const status = over.id;

    moveTicket(id, status);
    updateTickets(id, status);
  };

  const handleSubmit = e => {
    e.preventDefault();

    addTickets({ ...form, status: "todo" });

    const modalEl = document.getElementById("ticketModal");
    Modal.getInstance(modalEl)?.hide();

    document.body.classList.remove("modal-open");
    document.querySelector(".modal-backdrop")?.remove();

    setForm({
      title: "",
      description: "",
      status: "",
      priority: "",
      type: "",
      assignedTo: ""
    });
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="content-tickets">

      {/* HEADER */}
      <div className="kanban-header">
        <h3>📌 Tickets Board</h3>

        <button
          className="btn-create"
          data-bs-toggle="modal"
          data-bs-target="#ticketModal"
        >
          + Crear Ticket
        </button>
      </div>

      {/* MODAL */}
      <div className="modal fade" id="ticketModal" tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content">

            <form onSubmit={handleSubmit}>
              <div className="modal-header">
                <h5>Nuevo Ticket</h5>
                <button className="btn-close" data-bs-dismiss="modal" />
              </div>

              <div className="modal-body">

                <input
                  name="title"
                  className="form-control mb-2"
                  placeholder="Título"
                  value={form.title}
                  onChange={handleChange}
                />

                <textarea
                  name="description"
                  className="form-control mb-2"
                  placeholder="Descripción"
                  value={form.description}
                  onChange={handleChange}
                />

                <select
                  name="type"
                  className="form-select mb-2"
                  value={form.type}
                  onChange={handleChange}
                >
                  <option value="">Tipo</option>
                  <option>Bug</option>
                  <option>Feature</option>
                  <option>Task</option>
                </select>

                <select
                  name="priority"
                  className="form-select mb-2"
                  value={form.priority}
                  onChange={handleChange}
                >
                  <option value="">Prioridad</option>
                  <option>Alta</option>
                  <option>Media</option>
                  <option>Baja</option>
                </select>

                <input
                  name="assignedTo"
                  className="form-control"
                  placeholder="Asignado a"
                  value={form.assignedTo}
                  onChange={handleChange}
                />

              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Cancelar
                </button>

                <button className="btn btn-success">
                  Crear
                </button>
              </div>
            </form>

          </div>
        </div>
      </div>

      {/* BOARD */}
      <DndContext onDragEnd={handleDragEnd}>
        <div className="kanban-board">

          {columns.map(col => {
            const filtered = tickets.filter(t => t.status === col.key);

            return (
              <Column
                key={col.key}
                col={col}
                tickets={filtered}
              />
            );
          })}

        </div>
      </DndContext>

    </div>
  );
}

/* COLUMN */
function Column({ col, tickets }) {
  const { setNodeRef } = useDroppable({ id: col.key });

  return (
    <div ref={setNodeRef} className={`kanban-column ${col.key}`}>

      <div className="column-header">
        <h5>{col.title}</h5>
        <span className="count">{tickets.length}</span>
      </div>

      {tickets.length === 0 && (
        <div className="empty">Sin tickets</div>
      )}

      {tickets.map(ticket => (
        <DraggableTicket key={ticket.id} ticket={ticket} />
      ))}

    </div>
  );
}

/* TICKET */
function DraggableTicket({ ticket }) {
  const { attributes, listeners, setNodeRef, transform } =
    useDraggable({ id: ticket.id.toString() });

  const style = {
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`ticket ${ticket.status}`}
    >

      <div className="ticket-top">
        <span className={`dot ${ticket.status}`} />
        <span className="type">{ticket.type}</span>
        <span className="priority">{ticket.priority}</span>
      </div>

      <h6>{ticket.title}</h6>
      <p>{ticket.description}</p>

      <small>👤 {ticket.assignedTo}</small>

    </div>
  );
}