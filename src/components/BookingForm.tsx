import { FormEvent, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, MessageCircle } from 'lucide-react';
import { VET_SERVICES } from '../data/products';
import {
  buildGroomingBookingMessage,
  buildVetBookingMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

interface BookingFormProps {
  initialTab?: 'grooming' | 'vet';
  selectedVetService?: string;
}

const GROOMING_SERVICES = [
  'Full Bath & Brush-Out',
  'Puppy First Grooming',
  'Botanical Coat Trim & Styling',
  'Nail Buff & Paw Balm Treatment',
  'De-Shedding & Conditioning Spa',
];

const TIME_SLOTS = [
  '9:30 AM',
  '10:30 AM',
  '11:30 AM',
  '1:00 PM',
  '2:30 PM',
  '4:00 PM',
  '5:00 PM',
];

export function BookingForm({
  initialTab = 'grooming',
  selectedVetService,
}: BookingFormProps) {
  const [activeTab, setActiveTab] = useState<'grooming' | 'vet'>(initialTab);

  // Grooming fields
  const [gCustomerName, setGCustomerName] = useState('');
  const [gPetName, setGPetName] = useState('');
  const [gPetType, setGPetType] = useState('Dog');
  const [gBreed, setGBreed] = useState('');
  const [gService, setGService] = useState(GROOMING_SERVICES[0]);
  const [gDate, setGDate] = useState('');
  const [gTime, setGTime] = useState(TIME_SLOTS[1]);
  const [gNotes, setGNotes] = useState('');
  const [gError, setGError] = useState('');
  const [gPrepared, setGPrepared] = useState(false);

  // Vet fields
  const [vCustomerName, setVCustomerName] = useState('');
  const [vPetName, setVPetName] = useState('');
  const [vPetType, setVPetType] = useState('Dog');
  const [vBreed, setVBreed] = useState('');
  const [vAge, setVAge] = useState('');
  const [vService, setVService] = useState(
    selectedVetService || VET_SERVICES[0].title,
  );
  const [vDate, setVDate] = useState('');
  const [vTime, setVTime] = useState(TIME_SLOTS[1]);
  const [vNotes, setVNotes] = useState('');
  const [vError, setVError] = useState('');
  const [vPrepared, setVPrepared] = useState(false);

  const todayIso = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, []);

  const groomingMessage = useMemo(
    () =>
      buildGroomingBookingMessage({
        customerName: gCustomerName,
        petName: gPetName,
        petType: gPetType,
        breed: gBreed,
        service: gService,
        date: gDate,
        time: gTime,
        notes: gNotes,
      }),
    [gCustomerName, gPetName, gPetType, gBreed, gService, gDate, gTime, gNotes],
  );

  const vetMessage = useMemo(
    () =>
      buildVetBookingMessage({
        customerName: vCustomerName,
        petName: vPetName,
        petType: vPetType,
        breed: vBreed,
        age: vAge,
        service: vService,
        date: vDate,
        time: vTime,
        notes: vNotes,
      }),
    [vCustomerName, vPetName, vPetType, vBreed, vAge, vService, vDate, vTime, vNotes],
  );

  const handleGroomingSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!gCustomerName.trim() || !gPetName.trim() || !gBreed.trim() || !gDate) {
      setGError('Please fill in your name, pet name, breed, and preferred date.');
      setGPrepared(false);
      return;
    }
    if (gDate < todayIso) {
      setGError('Please choose today or an upcoming date for grooming.');
      setGPrepared(false);
      return;
    }
    setGError('');
    setGPrepared(true);
  };

  const handleVetSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!vCustomerName.trim() || !vPetName.trim() || !vBreed.trim() || !vDate) {
      setVError('Please fill in your name, pet name, breed, and preferred date.');
      setVPrepared(false);
      return;
    }
    if (vDate < todayIso) {
      setVError('Please choose today or an upcoming date for the vet visit.');
      setVPrepared(false);
      return;
    }
    setVError('');
    setVPrepared(true);
  };

  return (
    <div className="bg-surface-card rounded-2xl p-6 md:p-8 border border-outline-subtle shadow-sm flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-subtle pb-5">
        <div className="flex flex-col gap-1">
          <span className="font-label text-xs font-semibold text-primary uppercase tracking-wider">
            Book via WhatsApp
          </span>
          <h2 className="font-headline text-2xl md:text-3xl font-semibold text-on-surface-card">
            {activeTab === 'grooming'
              ? 'Grooming Appointment'
              : 'Veterinary Appointment'}
          </h2>
        </div>

        <div className="inline-flex items-center p-1 rounded-full bg-surface-container self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('grooming')}
            className={`px-4 py-2 rounded-full font-label text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'grooming'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-container hover:text-primary'
            }`}
          >
            Grooming Studio
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('vet')}
            className={`px-4 py-2 rounded-full font-label text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'vet'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-container hover:text-primary'
            }`}
          >
            Vet Clinic
          </button>
        </div>
      </div>

      {activeTab === 'grooming' ? (
        <form onSubmit={handleGroomingSubmit} noValidate className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
              Customer Name *
              <input
                type="text"
                required
                maxLength={100}
                value={gCustomerName}
                onChange={(e) => {
                  setGCustomerName(e.target.value);
                  setGPrepared(false);
                }}
                placeholder="Sohini Chatterjee"
                className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
              Pet Name *
              <input
                type="text"
                required
                maxLength={80}
                value={gPetName}
                onChange={(e) => {
                  setGPetName(e.target.value);
                  setGPrepared(false);
                }}
                placeholder="Mishti"
                className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
              Pet Type *
              <select
                value={gPetType}
                onChange={(e) => {
                  setGPetType(e.target.value);
                  setGPrepared(false);
                }}
                className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
              >
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Puppy">Puppy</option>
                <option value="Kitten">Kitten</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
              Breed *
              <input
                type="text"
                required
                maxLength={80}
                value={gBreed}
                onChange={(e) => {
                  setGBreed(e.target.value);
                  setGPrepared(false);
                }}
                placeholder="Golden Retriever"
                className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card sm:col-span-1">
              Grooming Service *
              <select
                value={gService}
                onChange={(e) => {
                  setGService(e.target.value);
                  setGPrepared(false);
                }}
                className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
              >
                {GROOMING_SERVICES.map((svc) => (
                  <option key={svc} value={svc}>
                    {svc}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
              Preferred Date *
              <input
                type="date"
                required
                min={todayIso}
                value={gDate}
                onChange={(e) => {
                  setGDate(e.target.value);
                  setGPrepared(false);
                }}
                className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
              Preferred Time *
              <select
                value={gTime}
                onChange={(e) => {
                  setGTime(e.target.value);
                  setGPrepared(false);
                }}
                className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
            Additional Notes
            <textarea
              rows={3}
              maxLength={300}
              value={gNotes}
              onChange={(e) => {
                setGNotes(e.target.value);
                setGPrepared(false);
              }}
              placeholder="Sensitive skin, favorite treats, anxiety around dryers..."
              className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
            />
          </label>

          {gError && (
            <p role="alert" className="font-body text-sm text-error font-medium">
              {gError}
            </p>
          )}

          <p className="font-body text-xs text-on-surface-muted bg-surface p-3 rounded-xl border border-outline-subtle flex items-start gap-2">
            <Calendar className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Your booking request is confirmed only after the PAW &amp; POSH shop team
              responds on WhatsApp to confirm availability.
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-hover transition-colors"
            >
              Prepare Grooming Booking
            </button>
          </div>

          {gPrepared && (
            <div className="p-4 rounded-xl bg-surface-container border border-primary/30 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-primary font-title text-sm font-semibold">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                WhatsApp Message Ready
              </div>
              <pre className="whitespace-pre-wrap font-body text-xs text-on-surface-card bg-surface-card p-3 rounded-lg border border-outline-subtle">
                {groomingMessage}
              </pre>
              <a
                href={buildWhatsAppUrl(groomingMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-accent-gold text-on-accent-gold font-label text-sm font-semibold hover:bg-primary hover:text-on-primary transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Book on WhatsApp
              </a>
            </div>
          )}
        </form>
      ) : (
        <form onSubmit={handleVetSubmit} noValidate className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
              Customer Name *
              <input
                type="text"
                required
                maxLength={100}
                value={vCustomerName}
                onChange={(e) => {
                  setVCustomerName(e.target.value);
                  setVPrepared(false);
                }}
                placeholder="Arjun Mukherjee"
                className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
              Pet Name *
              <input
                type="text"
                required
                maxLength={80}
                value={vPetName}
                onChange={(e) => {
                  setVPetName(e.target.value);
                  setVPrepared(false);
                }}
                placeholder="Mochi"
                className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
              Pet Type *
              <select
                value={vPetType}
                onChange={(e) => {
                  setVPetType(e.target.value);
                  setVPrepared(false);
                }}
                className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
              >
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Puppy">Puppy</option>
                <option value="Kitten">Kitten</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
              Breed *
              <input
                type="text"
                required
                maxLength={80}
                value={vBreed}
                onChange={(e) => {
                  setVBreed(e.target.value);
                  setVPrepared(false);
                }}
                placeholder="Ragdoll Cat"
                className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
              Pet Age
              <input
                type="text"
                maxLength={40}
                value={vAge}
                onChange={(e) => {
                  setVAge(e.target.value);
                  setVPrepared(false);
                }}
                placeholder="3 years"
                className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
              Vet Service *
              <select
                value={vService}
                onChange={(e) => {
                  setVService(e.target.value);
                  setVPrepared(false);
                }}
                className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
              >
                {VET_SERVICES.map((svc) => (
                  <option key={svc.id} value={svc.title}>
                    {svc.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
              Preferred Date *
              <input
                type="date"
                required
                min={todayIso}
                value={vDate}
                onChange={(e) => {
                  setVDate(e.target.value);
                  setVPrepared(false);
                }}
                className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
              Preferred Time *
              <select
                value={vTime}
                onChange={(e) => {
                  setVTime(e.target.value);
                  setVPrepared(false);
                }}
                className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-on-surface-card">
            Symptoms / Additional Notes
            <textarea
              rows={3}
              maxLength={300}
              value={vNotes}
              onChange={(e) => {
                setVNotes(e.target.value);
                setVPrepared(false);
              }}
              placeholder="Routine annual checkup, vaccination booster, or any symptoms..."
              className="w-full rounded-xl px-4 py-2.5 bg-surface border border-outline text-sm font-normal focus:outline-none focus:ring-2 focus:ring-accent-gold"
            />
          </label>

          {vError && (
            <p role="alert" className="font-body text-sm text-error font-medium">
              {vError}
            </p>
          )}

          <p className="font-body text-xs text-on-surface-muted bg-surface p-3 rounded-xl border border-outline-subtle flex items-start gap-2">
            <Calendar className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Veterinary appointments are confirmed only after our clinic team replies on
              WhatsApp with an available slot. For life-threatening emergencies, visit a
              24-hour emergency animal hospital immediately.
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-sm font-semibold hover:bg-primary-hover transition-colors"
            >
              Prepare Vet Appointment
            </button>
          </div>

          {vPrepared && (
            <div className="p-4 rounded-xl bg-surface-container border border-primary/30 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-primary font-title text-sm font-semibold">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                WhatsApp Message Ready
              </div>
              <pre className="whitespace-pre-wrap font-body text-xs text-on-surface-card bg-surface-card p-3 rounded-lg border border-outline-subtle">
                {vetMessage}
              </pre>
              <a
                href={buildWhatsAppUrl(vetMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-accent-gold text-on-accent-gold font-label text-sm font-semibold hover:bg-primary hover:text-on-primary transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Book Vet on WhatsApp
              </a>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
