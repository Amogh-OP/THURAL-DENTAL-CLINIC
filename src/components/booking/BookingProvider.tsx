"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface BookingContextValue {
  isOpen: boolean;
  selectedTreatment: string;
  openBooking: (treatmentTitle?: string) => void;
  closeBooking: () => void;
  setSelectedTreatment: (treatmentTitle: string) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState("General Consultation");

  const openBooking = useCallback((treatmentTitle?: string) => {
    setSelectedTreatment(treatmentTitle || "General Consultation");
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      selectedTreatment,
      openBooking,
      closeBooking,
      setSelectedTreatment,
    }),
    [isOpen, selectedTreatment, openBooking, closeBooking]
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used inside a BookingProvider");
  }
  return ctx;
}
