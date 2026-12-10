import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Plus,
  Minus,
  Send,
  Check,
  MessageSquare,
  Stethoscope,
  Dumbbell,
  Cake,
  Bot,
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { AGENCY_INFO, buildWhatsAppHref, navigateTo } from '../data/fullAgencyData';

function DemoTopStrip({ title, subtitle }: { title: string; subtitle: string }) {
  const { language } = useAgency();
  return (
    <div className="bg-neutral-900 dark:bg-[#141418] text-white border-b border-neutral-800">
      <div className="multicolor-bar h-1 w-full" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-cyan-400">{subtitle}</p>
          <h1 className="font-display text-xl sm:text-2xl font-bold">{title}</h1>
        </div>
        <button
          type="button"
          onClick={() => navigateTo({ page: 'gallery' })}
          className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 border border-white/15 rounded-control btn-3d cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{language === 'hi' ? 'गैलरी व डेमो पर वापस जाएं' : 'Back to Gallery & Demos'}</span>
        </button>
      </div>
    </div>
  );
}

// 1. DEVIDASS CONFECTIONERY & BAKERS (#/bakery)
export function BakeryPortal() {
  const { language } = useAgency();
  const [cat, setCat] = useState<'all' | 'cakes' | 'snacks' | 'bakery' | 'party'>('all');
  const [cart, setCart] = useState<Record<number, number>>({ 1: 1, 7: 1 });
  const [custName, setCustName] = useState('');
  const [custAddr, setCustAddr] = useState('');

  const items = [
    { id: 1, category: 'cakes', price: 540, name: language === 'hi' ? 'बेल्जियन चॉकलेट ट्रफल केक (500g)' : 'Belgian Chocolate Truffle Cake (500g)' },
    { id: 2, category: 'cakes', price: 420, name: language === 'hi' ? 'ताज़ा पाइनएप्पल क्रीम केक (500g)' : 'Fresh Pineapple Cream Cake (500g)' },
    { id: 3, category: 'cakes', price: 590, name: language === 'hi' ? 'रेड वेलवेट चीज़ क्रीम केक (500g)' : 'Red Velvet Cream Cheese Cake (500g)' },
    { id: 4, category: 'cakes', price: 480, name: language === 'hi' ? 'बटरस्कॉच क्रंच एगलेस केक (500g)' : 'Butterscotch Crunch Eggless Cake (500g)' },
    { id: 5, category: 'snacks', price: 140, name: language === 'hi' ? 'पनीर टिक्का ग्रिल्ड सैंडविच' : 'Paneer Tikka Grilled Sandwich' },
    { id: 6, category: 'snacks', price: 120, name: language === 'hi' ? 'वेज चीज़ बर्गर + फ्राइज़' : 'Veg Cheese Burger + Fries' },
    { id: 7, category: 'snacks', price: 110, name: language === 'hi' ? 'ताज़ा स्टीम्ड वेज मोमोज़ (8 पीस)' : 'Steamed Veg Momos (8 pcs)' },
    { id: 8, category: 'bakery', price: 160, name: language === 'hi' ? 'गार्लिक ब्रेड लोफ व चीज़ डिप' : 'Garlic Herb Loaf & Cheese Dip' },
    { id: 9, category: 'bakery', price: 190, name: language === 'hi' ? 'चॉकलेट ब्राउनी व वॉलनट फज बॉक्स' : 'Chocolate Walnut Brownie Box' },
    { id: 10, category: 'party', price: 890, name: language === 'hi' ? 'जन्मदिन केक + बुके कॉम्बो' : 'Birthday Cake + Flower Bouquet Combo' },
    { id: 11, category: 'party', price: 750, name: language === 'hi' ? 'प्रीमियम ड्राई फ्रूट गिफ्ट हैम्पर' : 'Premium Dry Fruit Gift Hamper' },
  ];

  const filtered = cat === 'all' ? items : items.filter((i) => i.category === cat);

  const changeQty = (id: number, d: number) => {
    setCart((prev) => {
      const next = (prev[id] || 0) + d;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const summary = Object.entries(cart).reduce(
    (acc, [idStr, qty]) => {
      const found = items.find((i) => i.id === Number(idStr));
      if (found && qty > 0) {
        acc.lines.push({ found, qty });
        acc.total += found.price * qty;
      }
      return acc;
    },
    { lines: [] as { found: (typeof items)[0]; qty: number }[], total: 0 }
  );

  const waOrderText = `*Devidass Confectionery & Bakers*\nPatel Nagar, Kashipur\n👤 ${custName.trim() || (language === 'hi' ? 'ग्राहक' : 'Customer')}\n📍 ${custAddr.trim() || (language === 'hi' ? 'स्टोर पिकअप' : 'Store Pickup')}\n\n${
    summary.lines.length
      ? summary.lines.map((l, idx) => `${idx + 1}. ${l.found.name} × ${l.qty} = ₹${l.found.price * l.qty}`).join('\n')
      : language === 'hi'
        ? 'नमस्ते, कृपया ताज़ा एगलेस केक उपलब्धता बताएं।'
        : 'Hello, please share today’s fresh eggless cake options.'
  }\n\n💰 Total: ₹${summary.total}`;

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0A0A0A]">
      <DemoTopStrip
        title="Devidass Confectionery & Bakers · Patel Nagar, Kashipur"
        subtitle={language === 'hi' ? 'लाइव SaaS डेमो · WhatsApp स्टोरफ्रंट और ऑर्डर कार्ट' : 'Live SaaS Demo · WhatsApp Storefront & Cart'}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold flex items-center gap-2">
              <Cake className="w-5 h-5 text-amber-500" />
              <span>{language === 'hi' ? 'ताज़ा एगलेस मेन्यू' : 'Fresh Eggless Menu'}</span>
            </h2>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 max-w-full">
              {(
                [
                  { id: 'all', label: language === 'hi' ? 'सभी' : 'All', activeCls: 'bg-cyan-600 text-white' },
                  { id: 'cakes', label: language === 'hi' ? 'केक' : 'Cakes', activeCls: 'bg-rose-600 text-white' },
                  { id: 'snacks', label: language === 'hi' ? 'स्नैक्स' : 'Snacks', activeCls: 'bg-amber-600 text-white' },
                  { id: 'bakery', label: language === 'hi' ? 'बेकरी' : 'Bakery', activeCls: 'bg-emerald-600 text-white' },
                  { id: 'party', label: language === 'hi' ? 'पार्टी कॉम्बो' : 'Combos', activeCls: 'bg-violet-600 text-white' },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCat(c.id)}
                  className={`min-h-[40px] px-3.5 py-1.5 text-xs font-semibold rounded-control border btn-3d shrink-0 cursor-pointer ${
                    cat === c.id
                      ? `${c.activeCls} border-transparent`
                      : 'bg-white dark:bg-[#161616] border-neutral-200 dark:border-[#333333]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-neutral-200 dark:divide-[#262626] border border-neutral-200 dark:border-[#333333] border-t-4 border-t-amber-500 rounded-card bg-white dark:bg-[#161616] overflow-hidden card-3d">
            {filtered.map((item, idx) => {
              const priceColors = [
                'text-amber-600 dark:text-amber-400',
                'text-emerald-600 dark:text-emerald-400',
                'text-cyan-600 dark:text-cyan-400',
                'text-rose-600 dark:text-rose-400',
              ][idx % 4];
              return (
                <div key={item.id} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-sm">{item.name}</p>
                    <p className={`font-mono tabular-nums text-xs font-bold mt-0.5 ${priceColors}`}>
                      ₹{item.price}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => changeQty(item.id, -1)}
                      aria-label="Decrease quantity"
                      className="w-11 h-11 inline-flex items-center justify-center rounded-control border border-neutral-200 dark:border-[#333333] bg-neutral-50 dark:bg-[#0A0A0A] btn-3d cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-7 text-center font-mono tabular-nums text-sm font-bold">
                      {cart[item.id] || 0}
                    </span>
                    <button
                      type="button"
                      onClick={() => changeQty(item.id, 1)}
                      aria-label="Increase quantity"
                      className="w-11 h-11 inline-flex items-center justify-center rounded-control bg-emerald-600 hover:bg-emerald-700 text-white btn-3d cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card overflow-hidden sticky top-20 card-3d">
            <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
            <div className="p-6 space-y-4">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-lg font-bold">
                  {language === 'hi' ? 'WhatsApp ऑर्डर कार्ट' : 'WhatsApp Order Cart'}
                </h3>
                <span className="font-mono tabular-nums text-2xl font-bold multicolor-text">
                  ₹{summary.total}
                </span>
              </div>

              <div className="space-y-3">
                <input
                  type="text"
                  value={custName}
                  onChange={(e) => setCustName(e.target.value)}
                  placeholder={language === 'hi' ? 'आपका नाम' : 'Customer Name'}
                  className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-cyan-500 rounded-control outline-hidden"
                />
                <input
                  type="text"
                  value={custAddr}
                  onChange={(e) => setCustAddr(e.target.value)}
                  placeholder={language === 'hi' ? 'पता या पिकअप समय' : 'Delivery address or pickup time'}
                  className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-amber-500 rounded-control outline-hidden"
                />
              </div>

              <pre className="p-3 rounded-control bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#262626] text-xs font-mono whitespace-pre-wrap leading-relaxed">
                {waOrderText}
              </pre>

              <a
                href={buildWhatsAppHref(waOrderText, '919917619695')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold rounded-control multicolor-btn"
              >
                <span>{language === 'hi' ? 'Devidass Bakers को WhatsApp ऑर्डर भेजें' : 'Send Order to Devidass Bakers'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. SHIVAY CLINIC AI (#/medical)
export function MedicalPortal() {
  const { language } = useAgency();
  const [tab, setTab] = useState<'book' | 'bot' | 'staff'>('book');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [doctorId, setDoctorId] = useState('dr-sharma');
  const [slot, setSlot] = useState('11:00 AM');
  const [bookedMsg, setBookedMsg] = useState<string | null>(null);

  const [appointments, setAppointments] = useState([
    { id: 'OPD-201', patient: 'राजीव शर्मा / Rajeev Sharma', doctor: 'Dr. R. K. Sharma', time: '10:30 AM', status: 'Confirmed' },
    { id: 'OPD-202', patient: 'मीनाक्षी जोशी / Meenakshi Joshi', doctor: 'Dr. Ananya Rawat', time: '11:45 AM', status: 'Pending' },
    { id: 'OPD-203', patient: 'सुरेश बिष्ट / Suresh Bisht', doctor: 'Dr. Vikram Pant', time: '04:15 PM', status: 'Pending' },
  ]);

  const doctors = [
    { id: 'dr-sharma', initials: 'RS', name: 'Dr. R. K. Sharma', dept: language === 'hi' ? 'डेंटल एवं इम्प्लांट विशेषज्ञ' : 'Dental & Implant Specialist', timing: '10:00 AM – 2:00 PM' },
    { id: 'dr-rawat', initials: 'AR', name: 'Dr. Ananya Rawat', dept: language === 'hi' ? 'जनरल फिजिशियन' : 'General Physician', timing: '11:00 AM – 5:00 PM' },
    { id: 'dr-pant', initials: 'VP', name: 'Dr. Vikram Pant', dept: language === 'hi' ? 'हड्डी रोग व फिजियोथेरेपी' : 'Orthopedic & Rehab', timing: '04:00 PM – 8:00 PM' },
  ];

  const [botInput, setBotInput] = useState('');
  const [botMessages, setBotMessages] = useState<{ id: string; sender: 'bot' | 'user'; text: string }[]>([
    {
      id: 'm1',
      sender: 'bot',
      text:
        language === 'hi'
          ? 'नमस्ते! Shivay Clinic AI रिसेप्शनिस्ट में स्वागत है। आप डॉक्टर टाइमिंग, OPD फीस या अपॉइंटमेंट पूछ सकते हैं।'
          : 'Hello! Welcome to Shivay Clinic AI Receptionist. Ask about doctor timings, OPD fee, or appointment booking.',
    },
  ]);

  const handleBook = (e: FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || patientPhone.replace(/\D/g, '').length < 10) return;
    const doc = doctors.find((d) => d.id === doctorId) || doctors[0];
    setAppointments((prev) => [
      { id: `OPD-${204 + prev.length}`, patient: patientName.trim(), doctor: doc.name, time: slot, status: 'Pending' },
      ...prev,
    ]);
    setBookedMsg(
      language === 'hi'
        ? `${doc.name} के साथ ${slot} का अनुरोध स्टाफ डैशबोर्ड में जोड़ दिया गया है।`
        : `Appointment request with ${doc.name} at ${slot} added to staff queue.`
    );
    setPatientName('');
    setPatientPhone('');
  };

  const handleBotSend = (e: FormEvent) => {
    e.preventDefault();
    if (!botInput.trim()) return;
    const q = botInput.toLowerCase();
    const reply =
      q.includes('fee') || q.includes('फीस')
        ? language === 'hi'
          ? 'सामान्य OPD परामर्श शुल्क ₹300 है। सुबह 10 से शाम 8 बजे तक क्लीनिक खुला रहता है।'
          : 'Standard OPD consultation is ₹300. Clinic hours are 10:00 AM to 8:00 PM.'
        : language === 'hi'
          ? 'डॉ. आर. के. शर्मा (10–2 बजे) और डॉ. अनन्या रावत (11–5 बजे) आज उपलब्ध हैं। "बुक अपॉइंटमेंट" टैब से स्लॉट चुनें।'
          : 'Dr. R. K. Sharma (10 AM–2 PM) and Dr. Ananya Rawat (11 AM–5 PM) are available today. Use the Book Slot tab to reserve.';
    setBotMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: botInput.trim() },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: reply },
    ]);
    setBotInput('');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0A0A0A]">
      <DemoTopStrip
        title="Shivay Clinic AI · Bilingual Healthcare & Appointment SaaS"
        subtitle={language === 'hi' ? 'लाइव SaaS पोर्टल · डॉक्टर अपॉइंटमेंट व AI रिसेप्शनिस्ट' : 'Live SaaS Portal · Patient Booking & AI Receptionist'}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {(
            [
              { id: 'book', label: language === 'hi' ? '1. अपॉइंटमेंट बुक करें' : '1. Book Appointment', activeCls: 'bg-cyan-600 text-white' },
              { id: 'bot', label: language === 'hi' ? '2. 24/7 AI रिसेप्शनिस्ट' : '2. 24/7 AI Receptionist', activeCls: 'bg-violet-600 text-white' },
              { id: 'staff', label: language === 'hi' ? '3. स्टाफ अप्रूवल डैशबोर्ड' : '3. Staff Approval Dashboard', activeCls: 'bg-emerald-600 text-white' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-control border btn-3d shrink-0 cursor-pointer ${
                tab === t.id
                  ? `${t.activeCls} border-transparent`
                  : 'bg-white dark:bg-[#161616] border-neutral-200 dark:border-[#333333]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'book' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 grid grid-cols-1 gap-4">
              {doctors.map((d, idx) => {
                const avatarTheme = [
                  'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-t-cyan-500',
                  'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-t-emerald-500',
                  'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-t-amber-500',
                ][idx % 3];
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDoctorId(d.id)}
                    className={`w-full text-left p-5 rounded-card border border-t-2 cursor-pointer flex items-center gap-4 bg-white dark:bg-[#161616] card-3d ${
                      doctorId === d.id
                        ? 'border-cyan-500 ring-2 ring-cyan-500/30'
                        : `border-neutral-200 dark:border-[#333333] ${avatarTheme.split(' ').pop()}`
                    }`}
                  >
                    <div className={`w-14 h-14 rounded-full font-display font-bold text-lg flex items-center justify-center shrink-0 ${avatarTheme}`}>
                      {d.initials}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg">{d.name}</h3>
                      <p className="text-sm text-neutral-600 dark:text-[#B8B8B8]">{d.dept}</p>
                      <p className="font-mono text-xs text-cyan-600 dark:text-cyan-400 font-semibold mt-1">{d.timing}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <form
              onSubmit={handleBook}
              className="lg:col-span-6 bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card overflow-hidden card-3d"
            >
              <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
              <div className="p-6 space-y-4">
                <h3 className="font-display text-xl font-bold flex items-center gap-2">
                  <Stethoscope className="w-5 h-5 text-cyan-500" />
                  <span>{language === 'hi' ? 'रोगी स्लॉट अनुरोध' : 'Patient Slot Request'}</span>
                </h3>
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder={language === 'hi' ? 'मरीज़ का नाम *' : 'Patient Full Name *'}
                  required
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-cyan-500 rounded-control outline-hidden"
                />
                <input
                  type="tel"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder={language === 'hi' ? '10-अंकीय मोबाइल नंबर *' : '10-Digit Mobile Number *'}
                  required
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm font-mono bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-emerald-500 rounded-control outline-hidden"
                />
                <select
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-amber-500 rounded-control outline-hidden"
                >
                  <option>10:30 AM</option>
                  <option>11:00 AM</option>
                  <option>04:30 PM</option>
                  <option>06:00 PM</option>
                </select>
                {bookedMsg && <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{bookedMsg}</p>}
                <button
                  type="submit"
                  className="w-full min-h-[48px] py-3 px-4 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
                >
                  {language === 'hi' ? 'अपॉइंटमेंट अनुरोध भेजें' : 'Request Appointment Slot'}
                </button>
              </div>
            </form>
          </div>
        )}

        {tab === 'bot' && (
          <div className="bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-4 border-t-violet-500 rounded-card p-6 max-w-2xl space-y-4 card-3d">
            <div className="h-64 overflow-y-auto space-y-3 pr-2">
              {botMessages.map((m) => (
                <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[82%] px-4 py-2.5 rounded-card text-sm ${
                      m.sender === 'user'
                        ? 'bg-violet-600 text-white'
                        : 'bg-neutral-100 dark:bg-[#222226]'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleBotSend} className="flex gap-2 pt-2 border-t border-neutral-200 dark:border-[#2E2E2E]">
              <input
                type="text"
                value={botInput}
                onChange={(e) => setBotInput(e.target.value)}
                placeholder={language === 'hi' ? 'फीस या डॉक्टर समय पूछें...' : 'Ask about OPD fee or doctor timings...'}
                className="flex-1 min-h-[44px] px-3.5 py-2 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-violet-500 rounded-control outline-hidden"
              />
              <button type="submit" aria-label="Send message" className="min-h-[44px] min-w-[48px] px-4 py-2 rounded-control multicolor-btn inline-flex items-center justify-center cursor-pointer">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {tab === 'staff' && (
          <div className="bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-4 border-t-emerald-500 rounded-card p-6 overflow-x-auto card-3d">
            <table className="w-full text-left text-sm border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-[#2E2E2E] text-xs text-neutral-500">
                  <th className="py-3 px-3">ID</th>
                  <th className="py-3 px-3">{language === 'hi' ? 'मरीज़' : 'Patient'}</th>
                  <th className="py-3 px-3">{language === 'hi' ? 'डॉक्टर' : 'Doctor'}</th>
                  <th className="py-3 px-3">{language === 'hi' ? 'समय' : 'Time'}</th>
                  <th className="py-3 px-3">{language === 'hi' ? 'स्थिति' : 'Status'}</th>
                  <th className="py-3 px-3 text-right">{language === 'hi' ? 'कार्रवाई' : 'Action'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-[#2E2E2E]">
                {appointments.map((a) => (
                  <tr key={a.id}>
                    <td className="py-3 px-3 font-mono text-xs text-cyan-600 dark:text-cyan-400 font-semibold">{a.id}</td>
                    <td className="py-3 px-3 font-semibold">{a.patient}</td>
                    <td className="py-3 px-3">{a.doctor}</td>
                    <td className="py-3 px-3 font-mono text-xs">{a.time}</td>
                    <td className="py-3 px-3 text-xs font-semibold">
                      <span className={a.status === 'Confirmed' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
                        {a.status === 'Confirmed'
                          ? language === 'hi'
                            ? 'कन्फर्म'
                            : 'Confirmed'
                          : language === 'hi'
                            ? 'लंबित'
                            : 'Pending'}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          setAppointments((prev) =>
                            prev.map((row) =>
                              row.id === a.id
                                ? { ...row, status: row.status === 'Confirmed' ? 'Pending' : 'Confirmed' }
                                : row
                            )
                          )
                        }
                        className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-control btn-3d cursor-pointer ${
                          a.status === 'Confirmed'
                            ? 'border border-amber-500/40 text-amber-700 dark:text-amber-300'
                            : 'bg-emerald-600 text-white'
                        }`}
                      >
                        {a.status === 'Confirmed'
                          ? language === 'hi'
                            ? 'पेंडिंग करें'
                            : 'Mark Pending'
                          : language === 'hi'
                            ? 'कन्फर्म करें'
                            : 'Confirm Slot'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// 3. SHIVAY GYM AI (#/gym)
export function GymPortal() {
  const { language } = useAgency();
  const [tab, setTab] = useState<'member' | 'admin'>('member');
  const [members, setMembers] = useState([
    { id: 'GYM-01', name: 'रोहित रावत / Rohit Rawat', phone: '+91 98XXX XX410', plan: '3 Months Strength', expiry: '15 Dec 2026', status: 'Expiring Soon' },
    { id: 'GYM-02', name: 'कविता बिष्ट / Kavita Bisht', phone: '+91 97XXX XX218', phoneRaw: '919259638078', plan: 'Annual Transformation', expiry: '22 Feb 2027', status: 'Active' },
    { id: 'GYM-03', name: 'अमित जोशी / Amit Joshi', phone: '+91 94XXX XX771', plan: 'Monthly Cardio', expiry: '10 Dec 2026', status: 'Expiring Soon' },
  ]);

  const [newName, setNewName] = useState('');
  const [newGoal, setNewGoal] = useState(language === 'hi' ? 'फैट लॉस व फिटनेस' : 'Fat Loss & Conditioning');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setMembers((prev) => [
      {
        id: `GYM-0${prev.length + 1}`,
        name: newName.trim(),
        phone: '+91 98XXX XX999',
        plan: newGoal,
        expiry: '15 Jan 2027',
        status: 'Active',
      },
      ...prev,
    ]);
    setNewName('');
    setJoined(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0A0A0A]">
      <DemoTopStrip
        title="Shivay Fitness Club · Kashipur Gym AI & Renewal SaaS"
        subtitle={language === 'hi' ? 'लाइव SaaS पोर्टल · डिजिटल एडमिशन व WhatsApp रिन्यूअल' : 'Live SaaS Portal · Digital Admissions & WhatsApp Renewals'}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setTab('member')}
            className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-control border btn-3d shrink-0 cursor-pointer ${
              tab === 'member'
                ? 'bg-amber-600 text-white border-transparent'
                : 'bg-white dark:bg-[#161616] border-neutral-200 dark:border-[#333333]'
            }`}
          >
            {language === 'hi' ? 'नया एडमिशन और प्लान्स' : 'New Admission & Plans'}
          </button>
          <button
            type="button"
            onClick={() => setTab('admin')}
            className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-control border btn-3d shrink-0 cursor-pointer ${
              tab === 'admin'
                ? 'bg-emerald-600 text-white border-transparent'
                : 'bg-white dark:bg-[#161616] border-neutral-200 dark:border-[#333333]'
            }`}
          >
            {language === 'hi' ? 'ओनर रेवेन्यू और रिन्यूअल डैशबोर्ड' : 'Owner Revenue & Renewal Dashboard'}
          </button>
        </div>

        {tab === 'member' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { name: language === 'hi' ? 'मासिक' : 'Monthly', price: '₹1,200', top: 'border-t-cyan-500', icon: 'text-cyan-500', txt: 'text-cyan-600 dark:text-cyan-400' },
                { name: language === 'hi' ? 'तिमाही' : 'Quarterly', price: '₹3,200', top: 'border-t-amber-500', icon: 'text-amber-500', txt: 'text-amber-600 dark:text-amber-400' },
                { name: language === 'hi' ? 'वार्षिक' : 'Annual', price: '₹9,999', top: 'border-t-emerald-500', icon: 'text-emerald-500', txt: 'text-emerald-600 dark:text-emerald-400' },
              ].map((p) => (
                <div key={p.name} className={`bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-4 ${p.top} rounded-card p-5 space-y-2 card-3d`}>
                  <Dumbbell className={`w-5 h-5 ${p.icon}`} />
                  <p className="font-display font-bold">{p.name}</p>
                  <p className={`font-mono tabular-nums text-2xl font-bold ${p.txt}`}>{p.price}</p>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleJoin}
              className="lg:col-span-6 bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card overflow-hidden card-3d"
            >
              <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
              <div className="p-6 space-y-4">
                <h3 className="font-display text-xl font-bold">
                  {language === 'hi' ? 'ऑनलाइन जिम एडमिशन फॉर्म' : 'Digital Gym Admission Form'}
                </h3>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder={language === 'hi' ? 'सदस्य का पूरा नाम *' : 'Member Full Name *'}
                  required
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-amber-500 rounded-control outline-hidden"
                />
                <select
                  value={newGoal}
                  onChange={(e) => setNewGoal(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-emerald-500 rounded-control outline-hidden"
                >
                  <option>{language === 'hi' ? 'फैट लॉस व फिटनेस' : 'Fat Loss & Conditioning'}</option>
                  <option>{language === 'hi' ? 'मसल गेन व स्ट्रेंथ' : 'Muscle Gain & Strength'}</option>
                  <option>{language === 'hi' ? 'पर्सनल ट्रेनिंग' : 'Personal Training'}</option>
                </select>
                {joined && (
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {language === 'hi' ? 'सदस्य डैशबोर्ड में जोड़ दिया गया है!' : 'Member added to the live Owner Dashboard!'}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full min-h-[48px] py-3 px-4 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
                >
                  {language === 'hi' ? 'एडमिशन सबमिट करें' : 'Submit Admission'}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-2 border-t-cyan-500 rounded-card p-5 card-3d">
                <p className="text-xs text-neutral-500">{language === 'hi' ? 'सक्रिय सदस्य' : 'Active Members'}</p>
                <p className="font-mono tabular-nums text-3xl font-bold text-cyan-600 dark:text-cyan-400 mt-1">142</p>
              </div>
              <div className="bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-2 border-t-amber-500 rounded-card p-5 card-3d">
                <p className="text-xs text-neutral-500">{language === 'hi' ? 'जल्द समाप्त होने वाले' : 'Expiring Soon'}</p>
                <p className="font-mono tabular-nums text-3xl font-bold text-amber-500 mt-1">
                  {members.filter((m) => m.status === 'Expiring Soon').length}
                </p>
              </div>
              <div className="bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-2 border-t-emerald-500 rounded-card p-5 card-3d">
                <p className="text-xs text-neutral-500">{language === 'hi' ? 'मासिक अनुमानित आय' : 'Monthly Revenue'}</p>
                <p className="font-mono tabular-nums text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">₹2.14L</p>
              </div>
              <div className="bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-2 border-t-violet-500 rounded-card p-5 card-3d">
                <p className="text-xs text-neutral-500">{language === 'hi' ? 'AI बॉट पूछताछ' : 'AI Bot Queries'}</p>
                <p className="font-mono tabular-nums text-3xl font-bold text-violet-600 dark:text-violet-400 mt-1">489</p>
              </div>
            </div>

            <div className="bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-4 border-t-emerald-500 rounded-card p-6 overflow-x-auto card-3d">
              <table className="w-full text-left text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-[#2E2E2E] text-xs text-neutral-500">
                    <th className="py-3 px-3">{language === 'hi' ? 'सदस्य का नाम' : 'Member Name'}</th>
                    <th className="py-3 px-3">{language === 'hi' ? 'फ़ोन' : 'Mobile'}</th>
                    <th className="py-3 px-3">{language === 'hi' ? 'प्लान' : 'Plan'}</th>
                    <th className="py-3 px-3">{language === 'hi' ? 'समाप्ति तिथि' : 'Expiry Date'}</th>
                    <th className="py-3 px-3">{language === 'hi' ? 'स्थिति' : 'Status'}</th>
                    <th className="py-3 px-3 text-right">{language === 'hi' ? 'WhatsApp रिमाइंडर' : 'WhatsApp Reminder'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-[#2E2E2E]">
                  {members.map((m) => (
                    <tr key={m.id}>
                      <td className="py-3 px-3 font-semibold">{m.name}</td>
                      <td className="py-3 px-3 font-mono text-xs">{m.phone}</td>
                      <td className="py-3 px-3">{m.plan}</td>
                      <td className="py-3 px-3 font-mono text-xs">{m.expiry}</td>
                      <td className="py-3 px-3 text-xs font-semibold">
                        <span className={m.status === 'Active' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
                          {m.status === 'Active'
                            ? language === 'hi'
                              ? 'सक्रिय'
                              : 'Active'
                            : language === 'hi'
                              ? 'जल्द समाप्त'
                              : 'Expiring Soon'}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <a
                          href={buildWhatsAppHref(
                            language === 'hi'
                              ? `नमस्ते ${m.name}! Shivay Fitness Club में आपका ${m.plan} प्लान ${m.expiry} को समाप्त हो रहा है। कृपया रिन्यू करें।`
                              : `Namaste ${m.name}! Your ${m.plan} at Shivay Fitness Club expires on ${m.expiry}. Renew today!`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[38px] inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-control btn-3d"
                        >
                          <span>{language === 'hi' ? 'रिमाइंडर भेजें' : 'Send Reminder'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 4. FLOATING WIDGET DEMO (#/widget-demo)
export function WidgetDemoPortal() {
  const { language } = useAgency();
  const [open, setOpen] = useState(true);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ id: string; sender: 'ai' | 'user'; text: string }[]>([
    {
      id: 'w1',
      sender: 'ai',
      text:
        language === 'hi'
          ? 'नमस्ते! मैं Shivay 1-Line AI चैट विजेट हूँ। मुझसे वेबसाइट कीमत, रील्स पैकेज या Google Maps के बारे में पूछें।'
          : 'Hi! I am the Shivay 1-Line AI Chat Widget. Ask me about website pricing, Reels packages, or Google Maps SEO.',
    },
  ]);

  const sendMsg = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const text = input.trim();
    const reply =
      text.toLowerCase().includes('price') || text.includes('कीमत')
        ? language === 'hi'
          ? 'हमारे सर्विस पैकेज ₹450 से शुरू होकर ₹4,500 (पूर्ण वेबसाइट + AI सूट) तक उपलब्ध हैं।'
          : 'Service packages start at ₹450 and go up to ₹4,500 INR for the complete Web + AI Suite.'
        : language === 'hi'
          ? `धन्यवाद! "${text}" पर सहायता के लिए अनुज विश्नोई (+91 92596 38078) आज उपलब्ध हैं।`
          : `Thanks! Anuj Vishnoi (+91 92596 38078) is available today to assist with "${text}".`;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text },
      { id: `a-${Date.now() + 1}`, sender: 'ai', text: reply },
    ]);
    setInput('');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0A0A0A]">
      <DemoTopStrip
        title="Shivay Floating AI Chat Widget · Live Embed Sandbox"
        subtitle={language === 'hi' ? '1-लाइन स्क्रिप्ट द्वारा किसी भी वेबसाइट पर जुड़ने वाला AI विजेट' : '1-Line Embed Bilingual AI Widget Demo'}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-display text-2xl font-bold multicolor-text inline-block">
            {language === 'hi' ? 'सैंपल बिज़नेस वेबसाइट प्रीव्यू' : 'Sample Client Website Preview'}
          </h2>
          <p className="text-sm text-neutral-600 dark:text-[#B8B8B8] leading-relaxed">
            {language === 'hi'
              ? 'यह दिखाता है कि आपके बिज़नेस की वेबसाइट पर दाईं तरफ नीचे Shivay AI चैट विजेट कैसे काम करता है।'
              : 'This live sandbox demonstrates how our bilingual AI assistant sits cleanly on your business website and captures leads 24/7.'}
          </p>
          <pre className="p-4 rounded-card bg-neutral-900 text-emerald-400 text-xs font-mono overflow-x-auto border border-neutral-800 card-3d">
            {`<script src="https://shivayagency.com/widget.js"\n  data-bot-id="shivay-kashipur-live"\n  data-lang="hi-en" async></script>`}
          </pre>
          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-control multicolor-btn cursor-pointer"
          >
            <Bot className="w-4 h-4" />
            <span>{open ? (language === 'hi' ? 'विजेट छुपाएं' : 'Minimize Widget') : (language === 'hi' ? 'विजेट खोलें' : 'Open Chat Widget')}</span>
          </button>
        </div>

        <div className="lg:col-span-6">
          {open && (
            <div className="bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] rounded-card overflow-hidden shadow-xl max-w-md ml-auto card-3d">
              <div className="multicolor-bar h-1 w-full" aria-hidden="true" />
              <div className="bg-neutral-900 dark:bg-[#1C1C22] text-white px-5 py-4 flex items-center justify-between">
                <div>
                  <p className="font-display font-bold text-sm">Shivay AI Assistant</p>
                  <p className="text-xs text-cyan-400 font-mono">{AGENCY_INFO.phone}</p>
                </div>
                <MessageSquare className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="h-64 overflow-y-auto p-4 space-y-3">
                {messages.map((m) => (
                  <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[82%] px-3.5 py-2 rounded-control text-sm ${
                        m.sender === 'user'
                          ? 'bg-cyan-600 text-white'
                          : 'bg-neutral-100 dark:bg-[#222226]'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>
              <form onSubmit={sendMsg} className="p-3 border-t border-neutral-200 dark:border-[#2E2E2E] flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={language === 'hi' ? 'सवाल लिखें...' : 'Type a question...'}
                  className="flex-1 min-h-[44px] px-3 py-2 text-base sm:text-sm bg-neutral-50 dark:bg-[#0A0A0A] border border-neutral-200 dark:border-[#333333] focus:border-cyan-500 rounded-control outline-hidden"
                />
                <button type="submit" aria-label="Send chat message" className="min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-control multicolor-btn inline-flex items-center justify-center cursor-pointer">
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 5. BAKEFLOW SAAS (#/bakeflow)
export function BakeFlowPortal() {
  const { language } = useAgency();
  const [stock, setStock] = useState([
    { id: 1, name: 'Belgian Truffle Cake (500g)', price: 540, inStock: true },
    { id: 2, name: 'Fresh Pineapple Cake (500g)', price: 420, inStock: true },
    { id: 3, name: 'Red Velvet Cream Cake (1kg)', price: 1100, inStock: false },
  ]);
  const [orders, setOrders] = useState([
    { id: 'BF-101', customer: 'अभिषेक अग्रवाल', item: 'Belgian Truffle Cake', total: 540, status: 'Ready' },
    { id: 'BF-102', customer: 'नेहा शर्मा', item: 'Fresh Pineapple Cake', total: 420, status: 'Baking' },
  ]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0A0A0A]">
      <DemoTopStrip
        title="BakeFlow SaaS · Counter Orders, Stock Toggles & WhatsApp Billing"
        subtitle={language === 'hi' ? 'बेकरी काउंटर और स्टॉक प्रबंधन SaaS मॉडल (₹799/माह)' : 'Bakery Counter & Stock Management SaaS Model (₹799/mo)'}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-4 border-t-emerald-500 rounded-card p-6 space-y-4 card-3d">
          <h2 className="font-display text-lg font-bold text-emerald-600 dark:text-emerald-400">
            {language === 'hi' ? 'मेन्यू स्टॉक टॉगल' : 'Live Menu Stock Toggles'}
          </h2>
          <div className="divide-y divide-neutral-200 dark:divide-[#262626]">
            {stock.map((s) => (
              <div key={s.id} className="py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">{s.name}</p>
                  <p className="font-mono text-xs text-amber-600 dark:text-amber-400 font-semibold">₹{s.price}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setStock((prev) => prev.map((i) => (i.id === s.id ? { ...i, inStock: !i.inStock } : i)))
                  }
                  className={`min-h-[40px] px-3.5 py-1.5 text-xs font-semibold rounded-control btn-3d shrink-0 cursor-pointer ${
                    s.inStock
                      ? 'bg-emerald-600 text-white'
                      : 'bg-rose-600/15 text-rose-700 dark:text-rose-300 border border-rose-500/30'
                  }`}
                >
                  {s.inStock ? (language === 'hi' ? 'उपलब्ध' : 'In Stock') : language === 'hi' ? 'समाप्त' : 'Sold Out'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white dark:bg-[#161616] border border-neutral-200 dark:border-[#333333] border-t-4 border-t-amber-500 rounded-card p-6 space-y-4 card-3d">
          <h2 className="font-display text-lg font-bold text-amber-600 dark:text-amber-400">
            {language === 'hi' ? 'लाइव काउंटर केक ऑर्डर' : 'Live Counter Cake Orders'}
          </h2>
          <div className="divide-y divide-neutral-200 dark:divide-[#262626]">
            {orders.map((o) => (
              <div key={o.id} className="py-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold">
                    #{o.id} · {o.customer}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {o.item} · <span className="font-mono font-semibold text-cyan-600 dark:text-cyan-400">₹{o.total}</span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setOrders((prev) =>
                        prev.map((row) =>
                          row.id === o.id ? { ...row, status: row.status === 'Ready' ? 'Baking' : 'Ready' } : row
                        )
                      )
                    }
                    className={`min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-control btn-3d cursor-pointer inline-flex items-center gap-1 ${
                      o.status === 'Ready'
                        ? 'bg-emerald-600 text-white'
                        : 'border border-amber-500/50 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{o.status}</span>
                  </button>
                  <a
                    href={buildWhatsAppHref(
                      `BakeFlow Order #${o.id}: ${o.customer}, your ${o.item} (₹${o.total}) is ${o.status}!`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] inline-flex items-center px-3.5 py-1.5 text-xs font-semibold rounded-control multicolor-btn"
                  >
                    WhatsApp Bill
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
