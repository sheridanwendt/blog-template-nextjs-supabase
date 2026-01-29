import React from "react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./ui/dialog";

const BookingModal = () => {
  return (
    <Dialog>
      <DialogTrigger className="px-8 py-4 bg-linear-to-r from-brand-primary to-brand-secondary text-black rounded-lg font-bold text-lg hover:shadow-lg hover:shadow-brand-primary/50 transition-all duration-300 hover:scale-105">
        Book Your AI Visibility Review
      </DialogTrigger>
      <DialogContent className="!p-0 !gap-0 !w-[95vw] md:!w-[80vw] !max-w-none sm:!max-w-none !h-[90vh] rounded-2xl !bg-black !border-[#00AAff] !border-2 shadow-[0_0_30px_rgba(0,170,255,0.5)] overflow-hidden">
        <DialogTitle className="sr-only">Book Your AI Visibility Review</DialogTitle>
        <iframe
          src="https://api.advantagelabs.ai/widget/booking/NYttIX0PpmaM9n67MeI2"
          className="w-full h-full border-none"
          title="Book Your AI Visibility Review"
        />
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
