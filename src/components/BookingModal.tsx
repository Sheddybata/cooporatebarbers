import React, { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Calendar, MapPin } from 'lucide-react';
import { openWhatsApp } from '@/lib/whatsapp';
import { toast } from '@/components/ui/use-toast';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceType: 'store' | 'home' | null;
  selectedService?: {
    name?: string;
    price?: number;
    duration?: string;
  } | null;
}

const emptyForm = {
  name: '',
  phone: '',
  email: '',
  date: '',
  time: '',
  address: '',
  notes: '',
};

function formatBookingDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-NG', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function buildWhatsAppBookingMessage(
  serviceType: 'store' | 'home' | null,
  formData: typeof emptyForm,
  selectedService: BookingModalProps['selectedService'],
): string {
  const isHome = serviceType === 'home';
  const bookingKind = isHome ? 'home service' : 'in-store appointment';

  const lines: string[] = [
    'Hello Cooperate Barbers,',
    '',
    `I would like to book a *${bookingKind}*.`,
    '',
    `*Full name:* ${formData.name}`,
    `*Phone:* ${formData.phone}`,
    `*Email:* ${formData.email}`,
    `*Preferred date:* ${formatBookingDate(formData.date)}`,
    `*Preferred time:* ${formData.time}`,
  ];

  if (selectedService?.name) {
    const price =
      selectedService.price != null
        ? `₦${Number(selectedService.price).toLocaleString('en-NG')}`
        : '';
    const dur = selectedService.duration ? `, ${selectedService.duration}` : '';
    lines.push(`*Service:* ${selectedService.name}${price ? ` (${price}${dur})` : dur ? ` (${selectedService.duration})` : ''}`);
  } else {
    lines.push('*Service:* (not specified — please advise)');
  }

  if (isHome && formData.address.trim()) {
    lines.push(`*Address:* ${formData.address.trim()}`);
  }

  if (formData.notes.trim()) {
    lines.push(`*Notes:* ${formData.notes.trim()}`);
  }

  lines.push('', 'Thank you!');
  return lines.join('\n');
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, serviceType, selectedService }) => {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (!isOpen) {
      setFormData(emptyForm);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.time) {
      toast({
        title: 'Select a time',
        description: 'Please choose your preferred time before continuing.',
        variant: 'destructive',
      });
      return;
    }
    const message = buildWhatsAppBookingMessage(serviceType, formData, selectedService);
    openWhatsApp(message);
    onClose();
  };

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
  ];

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {serviceType === 'home' ? <MapPin className="h-5 w-5" /> : <Calendar className="h-5 w-5" />}
            Book {serviceType === 'home' ? 'Home' : 'In-Store'} Service
          </DialogTitle>
        </DialogHeader>

        {selectedService?.name ? (
          <div className="rounded-lg border border-brand-accent/40 bg-brand-accent/15 px-3 py-2 text-sm text-gray-900">
            <p className="font-medium text-brand-primary">Service you chose</p>
            <p className="mt-0.5">
              {selectedService.name}
              {selectedService.price != null && (
                <span className="text-gray-700">
                  {' '}
                  — ₦{Number(selectedService.price).toLocaleString('en-NG')}
                  {selectedService.duration ? ` • ${selectedService.duration}` : ''}
                </span>
              )}
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Add your details below. This will open WhatsApp with everything filled in for Cooperate Barbers.
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
          
          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
            />
          </div>
          
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                required
              />
            </div>
            <div>
              <Label htmlFor="time">Time</Label>
              <Select
                value={formData.time || undefined}
                onValueChange={(value) => setFormData({ ...formData, time: value })}
              >
                <SelectTrigger id="time">
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map(time => (
                    <SelectItem key={time} value={time}>{time}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {serviceType === 'home' && (
            <div>
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                placeholder="Enter your full address"
                required
              />
            </div>
          )}
          
          <div>
            <Label htmlFor="notes">Special Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
              placeholder="Any special requests or notes"
            />
          </div>
          
          <Button
            type="submit"
            className="w-full bg-brand-accent font-semibold text-white hover:bg-brand-accent-hover hover:text-white [&_svg]:text-white"
          >
            Send booking on WhatsApp
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;