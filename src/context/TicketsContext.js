import React, { createContext, useState, useEffect } from "react";

// Crear el Context
export const TicketsContext = createContext();

// Provider
export const TicketsProvider = ({ children }) => {

  const [tickets, setTickets] = useState([]);

  const getTickets = () =>{
    fetch("http://localhost:3000/tickets", {
        method : "GET"
    })
    .then((response)=>{
        console.log(response)
        return response.json()
    })
    .then((data)=>{
        console.log(data)
        setTickets(data.data)
    })
  }

  const addTickets = (tickets) =>{
    fetch("http://localhost:3000/tickets",{
      method : 'POST',
      body : JSON.stringify(tickets),
      headers : {
        'Content-Type' : 'application/json'
      }
    })
    .then((response)=>{
      console.log(response)
      return response.json()
    })
    .then((data)=>{
      console.log(data)
      setTickets((prev) => [...prev, data.data]);
    })
  }

  const updateTickets = (id, newStatus) =>{
    fetch(`http://localhost:3000/tickets/${id}`, {
      method : 'PUT',
      body : JSON.stringify({status : newStatus}),
      headers : {
        'Content-Type' : 'application/json'
      }
    })

    .then((response)=>{
      console.log(response)
      return response.json()
    })
    .then((data)=>{
      console.log(data)
    })
  }

  useEffect(()=>{
    getTickets();
  }, [])

  return (
    <TicketsContext.Provider value={{ getTickets, tickets, setTickets, addTickets, updateTickets}}>
      {children}
    </TicketsContext.Provider>
  );
};