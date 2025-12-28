import React, { createContext, useContext, useReducer } from "react";

import type { Ticket as ApiTicket } from "../models/Ticket";

export type Ticket = ApiTicket;

type TicketState = {
  tickets: Ticket[];
};

type TicketAction =
  | { type: "SET_TICKETS"; payload: Ticket[] }
  | { type: "ADD_TICKET"; payload: Ticket }
  | { type: "UPDATE_TICKET"; payload: Ticket };

const initialState: TicketState = { tickets: [] };

function ticketReducer(state: TicketState, action: TicketAction): TicketState {
  switch (action.type) {
    case "SET_TICKETS":
      return { ...state, tickets: action.payload };
    case "ADD_TICKET":
      return { ...state, tickets: [action.payload, ...state.tickets] };
    case "UPDATE_TICKET":
      return {
        ...state,
        tickets: state.tickets.map((t) =>
          t.id === action.payload.id ? action.payload : t,
        ),
      };
    default:
      return state;
  }
}

const TicketContext = createContext<{
  state: TicketState;
  dispatch: React.Dispatch<TicketAction>;
} | null>(null);

export function TicketProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(ticketReducer, initialState);

  return (
    <TicketContext.Provider value={{ state, dispatch }}>
      {children}
    </TicketContext.Provider>
  );
}

export function useTickets() {
  const ctx = useContext(TicketContext);
  if (!ctx) {
    throw new Error("useTickets must be used within a TicketProvider");
  }
  return ctx;
}
