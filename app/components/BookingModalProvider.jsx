"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import BookingModal from "./BookingModal";

const BookingModalContext = createContext(null);

export function useBookingModal() {
  const ctx = useContext(BookingModalContext);
  if (!ctx) {
    throw new Error("useBookingModal must be used inside <BookingModalProvider>");
  }
  return ctx;
}

export default function BookingModalProvider({ children }) {
  const [open, setOpen] = useState(false);

  const openModal = useCallback(() => setOpen(true), []);
  const closeModal = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ open, openModal, closeModal }),
    [open, openModal, closeModal]
  );

  return (
    <BookingModalContext.Provider value={value}>
      {children}
      {open && <BookingModal onClose={closeModal} />}
    </BookingModalContext.Provider>
  );
}
