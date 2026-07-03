import React, { useState } from 'react';
import { submitInquiry } from '../services/api';
import { 
  MapPin, Phone, Mail, Clock, MessageSquare, PhoneCall, 
  Send, ShieldCheck, Instagram, Facebook, Youtube, Crown 
} from 'lucide-react';

interface ContactViewProps {
  onSuccess: (msg: string) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onSuccess }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    setIsSubmitting(true);
    try {
      await submitInquiry({
        name,
        email,
        phone,
        message,
        type: 'General Inquiry'
      });
      onSuccess(`Thank you, ${name}. Your message has been routed to our Mayfair Flagship Concierge.`);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      console.error('Contact error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-20 px-4 sm:px-6 bg-[#F9F9F9] text-[#111111] min-h-screen">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-[#111111] text-xs font-mono font-bold uppercase shadow-xs">
            <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Founder: Mahipatbhai Nakum • Worldwide Export Desk</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-light text-[#111111] tracking-tight">
            Contact Parth Diamond Export Atelier
          </h1>
          <p className="max-w-xl mx-auto text-gray-500 text-xs sm:text-sm font-light">
            Exporting authentic Indian 22K/24K gold and GIA certified diamond creations directly to private collectors, boutiques, and clients worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Contact Details & Map Column */}
          <div className="space-y-6">
            <div className="p-8 rounded-3xl bg-white border border-gray-200 space-y-6 shadow-xl">
              <h3 className="text-xl font-serif font-medium text-[#111111]">
                India HQ & Worldwide Direct Concierge
              </h3>

              <div className="space-y-4 text-xs font-sans font-light">
                <div className="flex items-start gap-3.5 text-gray-600">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#111111] font-semibold block font-serif">India HQ & Manufacturing:</strong>
                    Parth Diamond Atelier, Gujarat, India (Founder: Mahipatbhai Nakum)
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-gray-600">
                  <Phone className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <div>
                    <strong className="text-[#111111] font-semibold block font-serif">Telephone Concierge:</strong>
                    <a href="tel:+919723042435" className="hover:text-[#D4AF37] transition-colors">+91 9723042435</a> / <a href="tel:+4915567364807" className="hover:text-[#D4AF37] transition-colors">+49 15567 364807</a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-gray-600">
                  <Mail className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#111111] font-semibold block font-serif">Direct Email:</strong>
                    <a href="mailto:parthdiamond201@gmail.com" className="hover:text-[#D4AF37] transition-colors block">parthdiamond201@gmail.com</a>
                    <a href="mailto:parthdiamondatelier@gmail.com" className="hover:text-[#D4AF37] transition-colors block">parthdiamondatelier@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-gray-600">
                  <Clock className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#111111] font-semibold block font-serif">Opening Hours:</strong>
                    Monday – Saturday: 10:00 AM – 7:30 PM <br />
                    Sunday: By Private Viewing Appointment Only
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp Action */}
              <a
                href="https://wa.me/4915567364807?text=Hello%20Parth%20Diamond%20Concierge,%20I%20would%20like%20to%20schedule%20a%20private%20boutique%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-full bg-[#111111] hover:bg-[#D4AF37] text-white font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
              >
                <PhoneCall className="w-4 h-4 text-[#D4AF37]" />
                <span>Instant WhatsApp Concierge (+49 15567 364807)</span>
              </a>
            </div>

            {/* Contact Details Card */}
          </div>

          {/* Contact Form Column */}
          <div className="p-8 sm:p-10 rounded-3xl bg-white border border-gray-200 space-y-6 shadow-xl">
            <h3 className="text-xl font-serif font-medium text-[#111111]">
              Transmit Private Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lady Catherine Howard"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="parthdiamond201@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 9723042435"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                  Private Inquiry / Viewing Preferences
                </label>
                <textarea
                  rows={4}
                  placeholder="Mention preferred dates, piece SKUs, or custom gold requests..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 text-xs text-[#111111] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <p className="flex items-center gap-1.5 text-[10px] text-gray-400 font-light">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                Guaranteed high confidentiality under Parth Diamond Client Privilege policies.
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-full bg-[#111111] hover:bg-[#D4AF37] text-white font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg disabled:opacity-50"
              >
                <Send className="w-4 h-4 text-[#D4AF37]" />
                <span>{isSubmitting ? 'Transmitting...' : 'Send Message To Mayfair Salon'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
