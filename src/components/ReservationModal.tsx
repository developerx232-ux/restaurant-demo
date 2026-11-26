import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#181818] border border-white/15 w-full max-w-md p-8 relative text-[#f5f2eb]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute top-5 right-5 text-[#a09c94] hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="font-script text-3xl text-[#c8a97e] block mb-1">Reservation</span>
        <h3 className="font-serif-display text-2xl mb-6">Book Your Table</h3>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <p className="text-sm text-[#d4cfc4]">
              Thank you. Your table request has been received and our maître d’ will confirm
              shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 border border-white/40 text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-[#141414] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.15em] text-[#a09c94] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Johnathan Mercer"
                className="w-full bg-[#141414] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#c8a97e]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.15em] text-[#a09c94] mb-1.5">
                  Date
                </label>
                <input
                  type="date"
                  required
                  className="w-full bg-[#141414] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#c8a97e]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.15em] text-[#a09c94] mb-1.5">
                  Guests
                </label>
                <select
                  defaultValue="2"
                  className="w-full bg-[#141414] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#c8a97e]"
                >
                  <option value="2">2 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="6">6 Guests</option>
                  <option value="8">8+ Private</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="w-full mt-2 py-3 border border-white/45 text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-[#141414] transition-colors cursor-pointer"
            >
              Confirm Reservation
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
