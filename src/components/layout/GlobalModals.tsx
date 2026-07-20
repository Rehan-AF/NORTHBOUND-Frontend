'use client';

import React from 'react';
import BookingModal from '../BookingModal';
import TourDetailModal from '../TourDetailModal';
import FavoritesDrawer from './FavoritesDrawer';
import { useBooking } from '../providers/BookingProvider';
import { useLanguage } from '../providers/LanguageProvider';
import { TOURS_DATA } from '@/data/toursData';

export default function GlobalModals() {
  const {
    bookingModalOpen,
    closeBookingModal,
    selectedBookingTourId,
    selectedBookingTourTitle,
    registerBooking,
    selectedTour,
    closeTourDetail,
    openBookingModal
  } = useBooking();

  const { language } = useLanguage();

  return (
    <>
      <FavoritesDrawer />

      <TourDetailModal
        tour={selectedTour}
        onClose={closeTourDetail}
        onBook={(tourId, tourTitle) => {
          closeTourDetail();
          openBookingModal(tourId, tourTitle);
        }}
        language={language}
      />

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={closeBookingModal}
        tourId={selectedBookingTourId}
        tourTitle={selectedBookingTourTitle}
        tours={TOURS_DATA}
        onSubmitBooking={registerBooking}
        language={language}
      />
    </>
  );
}
