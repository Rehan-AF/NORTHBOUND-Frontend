'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Tour } from '@/types';

interface BookingContextType {
  bookingModalOpen: boolean;
  selectedBookingTourId: string | null;
  selectedBookingTourTitle: string | null;
  openBookingModal: (tourId?: string | null, tourTitle?: string | null) => void;
  closeBookingModal: () => void;
  allBookings: any[];
  registerBooking: (newBooking: any) => void;
  cancelBooking: (ref: string) => void;
  
  // Tour detail modal state
  selectedTour: Tour | null;
  openTourDetail: (tour: Tour) => void;
  closeTourDetail: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedBookingTourId, setSelectedBookingTourId] = useState<string | null>(null);
  const [selectedBookingTourTitle, setSelectedBookingTourTitle] = useState<string | null>(null);
  const [allBookings, setAllBookings] = useState<any[]>([]);
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedBookings = localStorage.getItem('northbound_bookings');
      if (savedBookings) {
        try {
          setAllBookings(JSON.parse(savedBookings));
        } catch (err) {
          console.error('Failed to parse saved bookings:', err);
        }
      }
    }
  }, []);

  const openBookingModal = (tourId?: string | null, tourTitle?: string | null) => {
    setSelectedBookingTourId(tourId || null);
    setSelectedBookingTourTitle(tourTitle || null);
    setBookingModalOpen(true);
  };

  const closeBookingModal = () => {
    setBookingModalOpen(false);
  };

  const registerBooking = (newBooking: any) => {
    const updated = [...allBookings, newBooking];
    setAllBookings(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('northbound_bookings', JSON.stringify(updated));
    }
  };

  const cancelBooking = (bookingRef: string) => {
    const updated = allBookings.filter(b => b.ref !== bookingRef);
    setAllBookings(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('northbound_bookings', JSON.stringify(updated));
    }
  };

  const openTourDetail = (tour: Tour) => {
    setSelectedTour(tour);
  };

  const closeTourDetail = () => {
    setSelectedTour(null);
  };

  return (
    <BookingContext.Provider
      value={{
        bookingModalOpen,
        selectedBookingTourId,
        selectedBookingTourTitle,
        openBookingModal,
        closeBookingModal,
        allBookings,
        registerBooking,
        cancelBooking,
        selectedTour,
        openTourDetail,
        closeTourDetail,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}
