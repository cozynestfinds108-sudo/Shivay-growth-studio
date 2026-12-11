import { useEffect, useState, type FormEvent } from 'react';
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
  Search,
  CalendarClock,
  HeartPulse,
  ShieldAlert,
  Activity,
  ShoppingBag,
  Star,
  Truck,
  MapPin,
  Clock,
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { AGENCY_INFO, buildWhatsAppHref, navigateTo } from '../data/fullAgencyData';
import { ClinicSaasPortal } from './ClinicSaasPortal';

function DemoTopStrip({ title, subtitle }: { title: string; subtitle: string }) {
  const { language, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';
  return (
    <div className={`band-3d-gradient text-white border-b ${isSaffron ? 'border-orange-400/35' : 'border-violet-500/30'}`}>
      <div className="multicolor-bar h-1 w-full" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className={`text-xs font-semibold ${isSaffron ? 'text-orange-200' : 'text-cyan-300'}`}>{subtitle}</p>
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
type BakeryOrderRecord = {
  id: string;
  customer: string;
  phone: string;
  address: string;
  date: string;
  payment: string;
  total: number;
  itemsSummary: string;
  status: 'Pending' | 'Preparing' | 'Out for Delivery';
};

export function BakeryPortal() {
  const { language } = useAgency();
  const isHi = language === 'hi';
  const [subPage, setSubPage] = useState<'home' | 'shop' | 'cakes' | 'gallery' | 'contact' | 'cart' | 'orders'>('home');
  const [cat, setCat] = useState<'All' | 'Cakes' | 'Pastries' | 'Cookies' | 'Snacks'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<Record<number, number>>({ 1: 1, 7: 1 });

  // Checkout state
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [buyerAddress, setBuyerAddress] = useState('');
  const [buyerDate, setBuyerDate] = useState('2026-12-12');
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery (COD)' | 'Pay at Shop'>('Cash on Delivery (COD)');
  const [buyerNote, setBuyerNote] = useState('');
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [placedOrder, setPlacedOrder] = useState<BakeryOrderRecord | null>(null);

  // Custom Cake request state
  const [cakeName, setCakeName] = useState('');
  const [cakePhone, setCakePhone] = useState('');
  const [cakeType, setCakeType] = useState('Birthday Cake');
  const [cakeWeight, setCakeWeight] = useState('1 kg');
  const [cakeDate, setCakeDate] = useState('2026-12-13');
  const [cakeDetails, setCakeDetails] = useState('');

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMsg, setContactMsg] = useState('');

  const [orders, setOrders] = useState<BakeryOrderRecord[]>([
    {
      id: 'DCB-401',
      customer: 'Riya Chauhan',
      phone: '9812345110',
      address: 'Patel Nagar, Kashipur',
      date: '2026-12-11',
      payment: 'Cash on Delivery (COD)',
      total: 650,
      itemsSummary: 'Belgian Chocolate Truffle Cake (500g) × 1, Steamed Veg Momos × 1',
      status: 'Out for Delivery',
    },
    {
      id: 'DCB-402',
      customer: 'Saurabh Tiwari',
      phone: '9712345221',
      address: 'Awas Vikas, Kashipur',
      date: '2026-12-12',
      payment: 'Pay at Shop',
      total: 590,
      itemsSummary: 'Red Velvet Cream Cheese Cake (500g) × 1',
      status: 'Preparing',
    },
  ]);

  const items = [
    {
      id: 1,
      category: 'Cakes' as const,
      price: 540,
      rating: '4.9',
      img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
      name: isHi ? 'बेल्जियन चॉकलेट ट्रफल केक (500g)' : 'Belgian Chocolate Truffle Cake (500g)',
      desc: isHi ? 'रिच डार्क चॉकलेट गनाश, 100% एगलेस' : 'Rich dark chocolate ganache, 100% eggless',
    },
    {
      id: 2,
      category: 'Cakes' as const,
      price: 420,
      rating: '4.8',
      img: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=600',
      name: isHi ? 'ताज़ा पाइनएप्पल क्रीम केक (500g)' : 'Fresh Pineapple Cream Cake (500g)',
      desc: isHi ? 'हल्का वनीला स्पंज और ताज़ा पाइनएप्पल' : 'Light vanilla sponge layered with pineapple compote',
    },
    {
      id: 3,
      category: 'Cakes' as const,
      price: 590,
      rating: '5.0',
      img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600',
      name: isHi ? 'रेड वेलवेट चीज़ क्रीम केक (500g)' : 'Red Velvet Cream Cheese Cake (500g)',
      desc: isHi ? 'एनिवर्सरी व बर्थडे स्पेशल सिग्नेचर केक' : 'Anniversary & birthday signature velvet cake',
    },
    {
      id: 4,
      category: 'Cakes' as const,
      price: 480,
      rating: '4.9',
      img: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600',
      name: isHi ? 'बटरस्कॉच क्रंच एगलेस केक (500g)' : 'Butterscotch Crunch Eggless Cake (500g)',
      desc: isHi ? 'कैरामेल प्रालाइन क्रंच व व्हिप्ड क्रीम' : 'Caramel praline crunch topped whipped sponge',
    },
    {
      id: 5,
      category: 'Snacks' as const,
      price: 140,
      rating: '4.8',
      img: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=600',
      name: isHi ? 'पनीर टिक्का ग्रिल्ड सैंडविच' : 'Paneer Tikka Grilled Sandwich',
      desc: isHi ? 'मसाला पनीर स्टफिंग व मिंट मेयो' : 'Chargrilled paneer cubes with mint dressing',
    },
    {
      id: 6,
      category: 'Snacks' as const,
      price: 120,
      rating: '4.7',
      img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600',
      name: isHi ? 'वेज चीज़ बर्गर + फ्राइज़' : 'Veg Cheese Burger + Fries',
      desc: isHi ? 'क्रिस्पी पैटी, चीज़ स्लाइस व गोल्डन फ्राइज़' : 'Crispy vegetable patty with melted cheese & fries',
    },
    {
      id: 7,
      category: 'Snacks' as const,
      price: 110,
      rating: '4.9',
      img: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600',
      name: isHi ? 'ताज़ा स्टीम्ड वेज मोमोज़ (8 पीस)' : 'Fresh Steamed Veg Momos (8 pcs)',
      desc: isHi ? 'स्पेशल लाल चिली चटनी के साथ' : 'Served hot with house spicy red chilli dip',
    },
    {
      id: 8,
      category: 'Pastries' as const,
      price: 95,
      rating: '4.9',
      img: 'https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=600',
      name: isHi ? 'चॉकलेट ट्रफल व ब्लैक फॉरेस्ट पेस्ट्री' : 'Chocolate Truffle Pastry (Set of 2)',
      desc: isHi ? 'ताज़ा बेक की हुई सॉफ्ट लेयर्ड पेस्ट्री' : 'Freshly baked soft cocoa sponge slices',
    },
    {
      id: 9,
      category: 'Cookies' as const,
      price: 190,
      rating: '4.8',
      img: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=600',
      name: isHi ? 'चॉकलेट वॉलनट ब्राउनी व कुकी बॉक्स' : 'Chocolate Walnut Brownie & Cookie Box',
      desc: isHi ? 'रोस्टेड अखरोट व देसी बटर कुकीज़' : 'Roasted walnut fudge brownies & crisp cookies',
    },
  ];

  const galleryPhotos = [
    { src: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600', alt: 'Chocolate Truffle Cake' },
    { src: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600', alt: 'Red Velvet Dessert' },
    { src: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600', alt: 'Glazed Bakery Donuts' },
    { src: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=600', alt: 'Fresh Bakery Loaves' },
    { src: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=600', alt: 'Birthday Designer Cake' },
    { src: 'https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=600', alt: 'Artisan Cupcakes' },
    { src: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600', alt: 'Fresh Pastries' },
    { src: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=600', alt: 'Homemade Cookies' },
  ];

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
        acc.count += qty;
      }
      return acc;
    },
    { lines: [] as { found: (typeof items)[0]; qty: number }[], total: 0, count: 0 }
  );

  const filteredShop = items.filter((item) => {
    const matchCat = cat === 'All' || item.category === cat;
    const matchSearch =
      !searchQuery.trim() ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    setCheckoutError(null);
    const digits = buyerPhone.replace(/\D/g, '');
    if (!buyerName.trim() || digits.length !== 10 || !buyerAddress.trim()) {
      setCheckoutError(
        isHi
          ? 'कृपया नाम, 10-अंकीय मोबाइल नंबर और काशीपुर डिलीवरी पता दर्ज करें।'
          : 'Please enter your name, 10-digit mobile number, and Kashipur delivery address.'
      );
      return;
    }
    if (summary.lines.length === 0) {
      setCheckoutError(isHi ? 'आपका कार्ट खाली है।' : 'Your cart is empty.');
      return;
    }

    const itemsSummary = summary.lines.map((l) => `${l.found.name} × ${l.qty}`).join(', ');
    const record: BakeryOrderRecord = {
      id: `DCB-${Math.floor(410 + Math.random() * 580)}`,
      customer: buyerName.trim(),
      phone: digits,
      address: buyerAddress.trim(),
      date: buyerDate,
      payment: paymentMethod,
      total: summary.total,
      itemsSummary,
      status: 'Pending',
    };
    setOrders((prev) => [record, ...prev]);
    setPlacedOrder(record);
    setBuyerName('');
    setBuyerPhone('');
    setBuyerAddress('');
    setBuyerNote('');
  };

  const customCakeText = `*Custom Cake Request - Devidass Bakers*\nName: ${cakeName || 'Customer'}\nPhone: ${cakePhone || 'N/A'}\nType: ${cakeType}\nWeight: ${cakeWeight}\nDate: ${cakeDate}\nDesign Notes: ${cakeDetails || 'Please suggest best custom design'}`;

  const contactWaText = `*Message for Devidass Confectionery & Bakers*\nName: ${contactName || 'Visitor'}\nPhone: ${contactPhone || 'N/A'}\nMessage: ${contactMsg || 'Need bakery catalog details'}`;

  return (
    <div className="min-h-screen hero-3d-mesh pb-24 md:pb-8">
      <div className="bg-gradient-to-r from-rose-500 via-amber-500 to-violet-600 text-white text-center py-2 px-4 text-xs font-semibold">
        {isHi
          ? '🎂 ताज़ा केक व बेकरी उत्पाद | काशीपुर में 5 KM के भीतर फ्री डिलीवरी'
          : '🎂 Fresh Cakes & Bakery Treats | Free Delivery within 5 KM in Kashipur'}
      </div>
      <DemoTopStrip
        title="Devidass Confectionery & Bakers · Kashipur"
        subtitle={
          isHi
            ? '3D लाइव बेकरी SaaS डेमो · ऑनलाइन केक स्टोर, कार्ट व WhatsApp चेकआउट'
            : '3D Live Bakery Storefront · Designer Cakes, Cart & Kashipur WhatsApp Checkout'
        }
      />

      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full">
            {(
              [
                { id: 'home', label: isHi ? 'होम' : 'Home' },
                { id: 'shop', label: isHi ? 'शॉप व मेन्यू' : 'Shop Menu' },
                { id: 'cakes', label: isHi ? 'डिज़ाइनर केक' : 'Designer Cakes' },
                { id: 'gallery', label: isHi ? 'गैलरी व स्टोरी' : 'Gallery & Story' },
                { id: 'contact', label: isHi ? 'काशीपुर संपर्क' : 'Contact & Map' },
                { id: 'orders', label: isHi ? 'एडमिन ऑर्डर्स' : `Orders (${orders.length})` },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubPage(t.id)}
                className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-control border btn-3d shrink-0 cursor-pointer ${
                  subPage === t.id
                    ? 'multicolor-btn border-transparent'
                    : 'surface-3d-gradient border-violet-300/60 dark:border-[#243B6B]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSubPage('cart')}
            className="min-h-[42px] px-4 py-2 rounded-control bg-gradient-to-r from-rose-500 to-amber-500 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 btn-3d cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>
              {isHi ? 'कार्ट' : 'Cart'} ({summary.count}) · ₹{summary.total}
            </span>
          </button>
        </div>

        {/* HOME */}
        {subPage === 'home' && (
          <div className="space-y-10">
            <div className="rounded-card overflow-hidden bg-gradient-to-br from-rose-500 via-amber-500 to-violet-600 text-white p-5 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center card-3d">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/20 border border-white/40 text-xs font-bold">
                  ❤️ Made with Love & Freshness · Kashipur
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
                  {isHi ? 'हर जश्न के लिए ताज़ा व स्वादिष्ट केक!' : 'Every Celebration Deserves a Sweet Cake!'}
                </h2>
                <p className="text-sm sm:text-base text-white/90 max-w-xl leading-relaxed">
                  {isHi
                    ? 'ताज़ा एगलेस केक, पेस्ट्री, कुकीज़ और स्नैक्स। Devidass Confectionery & Bakers के साथ अपने खास पलों को बनाएं और भी मीठा।'
                    : 'Fresh eggless cakes, delicious pastries, brownies, and savory snacks crafted daily for your special Kashipur celebrations.'}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSubPage('shop')}
                    className="min-h-[44px] px-5 py-2.5 rounded-control bg-white text-rose-600 font-bold text-sm btn-3d cursor-pointer"
                  >
                    {isHi ? 'पूरा मेन्यू देखें →' : 'Explore Our Menu →'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubPage('cakes')}
                    className="min-h-[44px] px-5 py-2.5 rounded-control bg-white/15 border border-white/50 text-white font-bold text-sm btn-3d cursor-pointer"
                  >
                    {isHi ? 'कस्टम केक ऑर्डर करें' : 'Order Custom Cake'}
                  </button>
                </div>
              </div>
              <div className="lg:col-span-5">
                <img
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900"
                  alt="Devidass Signature Chocolate Cake"
                  className="w-full h-64 sm:h-80 object-cover rounded-3xl border-4 border-white/40 shadow-2xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: '🎂', title: isHi ? 'ताज़ा केक' : 'Fresh Eggless Cakes', sub: 'Made fresh daily' },
                { icon: '🚚', title: isHi ? 'फ्री डिलीवरी' : 'Free Delivery', sub: 'Within 5 KM Kashipur' },
                { icon: '✨', title: isHi ? 'कस्टम डिज़ाइन' : 'Custom Photo Cakes', sub: 'Starting ₹550/kg' },
                { icon: '💝', title: isHi ? 'हर अवसर के लिए' : 'Party Combos', sub: 'Birthdays & Events' },
              ].map((feat) => (
                <div key={feat.title} className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-5 text-center space-y-1 card-3d">
                  <span className="text-3xl">{feat.icon}</span>
                  <p className="font-display font-bold text-sm">{feat.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{feat.sub}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-2xl font-bold">{isHi ? 'बेस्ट सेलर्स ⭐' : 'Our Best Sellers ⭐'}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {items.slice(0, 4).map((item) => (
                  <div key={item.id} className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card overflow-hidden flex flex-col card-3d">
                    <img src={item.img} alt={item.name} className="w-full h-44 object-cover" />
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-between text-xs text-amber-500 font-bold mb-1">
                          <span className="inline-flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-amber-400" /> {item.rating}
                          </span>
                          <span className="text-cyan-600 dark:text-cyan-400">{item.category}</span>
                        </div>
                        <h4 className="font-display font-bold text-sm">{item.name}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.desc}</p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-[#243B6B]">
                        <span className="font-mono font-bold text-lg text-rose-600 dark:text-rose-400">₹{item.price}</span>
                        <button
                          type="button"
                          onClick={() => changeQty(item.id, 1)}
                          className="min-h-[36px] px-3 py-1.5 rounded-control multicolor-btn text-xs font-semibold cursor-pointer"
                        >
                          {cart[item.id] ? `In Cart (${cart[item.id]}) +` : 'Add +'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SHOP MENU */}
        {subPage === 'shop' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative w-full sm:flex-1 sm:min-w-[240px] max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isHi ? 'केक, पेस्ट्री, कुकीज़ खोजें…' : 'Search cakes, pastries, snacks…'}
                  className="w-full min-h-[44px] pl-10 pr-4 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Cakes', 'Pastries', 'Cookies', 'Snacks'] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCat(c)}
                    className={`min-h-[40px] px-3.5 py-1.5 text-xs font-semibold rounded-control border btn-3d cursor-pointer ${
                      cat === c
                        ? 'multicolor-btn border-transparent'
                        : 'surface-3d-gradient border-violet-300/60 dark:border-[#243B6B]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredShop.map((item) => (
                <div key={item.id} className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card overflow-hidden flex flex-col card-3d">
                  <img src={item.img} alt={item.name} className="w-full h-44 object-cover" />
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-amber-500">
                        <span>★ {item.rating}</span>
                        <span className="text-violet-600 dark:text-violet-400">{item.category}</span>
                      </div>
                      <h4 className="font-display font-bold text-base mt-1">{item.name}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{item.desc}</p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-[#243B6B]">
                      <span className="font-mono font-bold text-lg text-rose-600 dark:text-rose-400">₹{item.price}</span>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <button
                          type="button"
                          onClick={() => changeQty(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-11 h-11 sm:w-9 sm:h-9 rounded-control border border-slate-200 dark:border-[#243B6B] inline-flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono font-bold text-sm w-6 text-center">{cart[item.id] || 0}</span>
                        <button
                          type="button"
                          onClick={() => changeQty(item.id, 1)}
                          aria-label="Increase quantity"
                          className="w-11 h-11 sm:w-9 sm:h-9 rounded-control bg-emerald-600 text-white inline-flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DESIGNER CAKES & CUSTOM CAKE REQUEST */}
        {subPage === 'cakes' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-5">
              <div className="rounded-card bg-gradient-to-r from-rose-500 via-amber-500 to-violet-600 text-white p-6 space-y-2 card-3d">
                <h3 className="font-display text-2xl font-bold">Make Your Own Dream Cake! 🎂</h3>
                <p className="text-sm text-white/90">Birthday • Anniversary • Wedding • Photo Cake</p>
                <p className="text-xs font-mono font-bold bg-white/20 inline-block px-3 py-1 rounded-full">
                  Regular from ₹350/kg · Photo Cakes from ₹550/kg
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {items.filter((i) => i.category === 'Cakes').map((c) => (
                  <div key={c.id} className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card overflow-hidden card-3d">
                    <img src={c.img} alt={c.name} className="w-full h-36 object-cover" />
                    <div className="p-3.5 space-y-2">
                      <h4 className="font-display font-bold text-sm">{c.name}</h4>
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-rose-600 dark:text-rose-400">₹{c.price}</span>
                        <button
                          type="button"
                          onClick={() => changeQty(c.id, 1)}
                          className="px-3 py-1.5 rounded-control multicolor-btn text-xs font-semibold cursor-pointer"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-4 sm:p-6 space-y-4 card-3d">
              <h3 className="font-display text-xl font-bold flex items-center gap-2">
                <Cake className="w-5 h-5 text-rose-500" />
                <span>{isHi ? 'कस्टम केक अनुरोध भेजें' : 'Request a Custom Cake'}</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={cakeName}
                  onChange={(e) => setCakeName(e.target.value)}
                  placeholder="Your Name *"
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
                <input
                  type="tel"
                  value={cakePhone}
                  onChange={(e) => setCakePhone(e.target.value)}
                  placeholder="10-Digit Mobile *"
                  className="w-full min-h-[42px] px-3 py-2 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select
                  value={cakeType}
                  onChange={(e) => setCakeType(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                >
                  <option>Birthday Cake</option>
                  <option>Photo Cake</option>
                  <option>Anniversary Cake</option>
                  <option>Wedding Cake</option>
                  <option>Other Custom Cake</option>
                </select>
                <input
                  type="text"
                  value={cakeWeight}
                  onChange={(e) => setCakeWeight(e.target.value)}
                  placeholder="Weight (e.g. 1 kg)"
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
                <input
                  type="date"
                  value={cakeDate}
                  onChange={(e) => setCakeDate(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
              </div>
              <textarea
                rows={3}
                value={cakeDetails}
                onChange={(e) => setCakeDetails(e.target.value)}
                placeholder={isHi ? 'केक डिज़ाइन, फ्लेवर व केक पर नाम लिखें…' : 'Describe cake flavour, theme, and message on cake…'}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
              />
              <a
                href={buildWhatsAppHref(customCakeText, '919917619695')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-control multicolor-btn text-sm font-semibold"
              >
                <span>{isHi ? 'WhatsApp पर कस्टम केक अनुरोध भेजें' : 'Send Custom Cake Request on WhatsApp'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {/* GALLERY & STORY */}
        {subPage === 'gallery' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-4 sm:p-6 card-3d">
              <img
                src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900"
                alt="Fresh bakery counter"
                className="lg:col-span-5 w-full h-64 object-cover rounded-card"
              />
              <div className="lg:col-span-7 space-y-3">
                <h3 className="font-display text-2xl font-bold">Made Fresh, Served with Love ❤️</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  At Devidass Confectionery & Bakers, every celebration deserves freshly baked happiness. From custom birthday photo cakes to warm snacks and cookies, we deliver fresh sweetness across Kashipur.
                </p>
                <button
                  type="button"
                  onClick={() => setSubPage('shop')}
                  className="min-h-[42px] px-5 py-2 rounded-control multicolor-btn text-sm font-semibold cursor-pointer"
                >
                  Explore Full Menu →
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {galleryPhotos.map((p) => (
                <img
                  key={p.alt}
                  src={p.src}
                  alt={p.alt}
                  className="w-full h-44 object-cover rounded-card border border-slate-200 dark:border-[#243B6B] card-3d"
                />
              ))}
            </div>
          </div>
        )}

        {/* CONTACT & MAP */}
        {subPage === 'contact' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            <div className="lg:col-span-5 surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-4 sm:p-6 space-y-4 card-3d">
              <h3 className="font-display text-xl font-bold">🏪 Devidass Confectionery & Bakers</h3>
              <div className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-rose-500" /> Patel Nagar, Kashipur, Uttarakhand</p>
                <p className="flex items-center gap-2"><Clock className="w-4 h-4 text-cyan-500" /> 8:00 AM – 9:00 PM (Open on Sunday)</p>
                <p className="flex items-center gap-2"><Truck className="w-4 h-4 text-emerald-500" /> Free Delivery within 5 KM</p>
                <p className="flex items-center gap-2"><Cake className="w-4 h-4 text-amber-500" /> Order designer cakes 1 day in advance</p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Devidass+Confectionery+Kashipur"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-control multicolor-btn text-xs font-semibold"
              >
                <span>Open Google Maps</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
            <div className="lg:col-span-7 surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-4 sm:p-6 space-y-3 card-3d">
              <h3 className="font-display text-xl font-bold">Send Us a WhatsApp Message</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="Mobile Number"
                  className="w-full min-h-[42px] px-3 py-2 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
              </div>
              <textarea
                rows={3}
                value={contactMsg}
                onChange={(e) => setContactMsg(e.target.value)}
                placeholder="Your Message / Bulk Party Inquiry"
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
              />
              <a
                href={buildWhatsAppHref(contactWaText, '919917619695')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] py-2.5 px-4 rounded-control multicolor-btn text-sm font-semibold"
              >
                <span>Send via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {/* CART & KASHIPUR CHECKOUT */}
        {subPage === 'cart' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            <div className="lg:col-span-6 surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-4 sm:p-6 space-y-4 card-3d">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold">Shopping Cart ({summary.count})</h3>
                <span className="font-mono text-xl font-bold multicolor-text">Total: ₹{summary.total}</span>
              </div>
              {summary.lines.length === 0 ? (
                <p className="text-sm text-slate-500">Your cart is empty. Pick items from Shop Menu.</p>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-[#243B6B]">
                  {summary.lines.map((l) => (
                    <div key={l.found.id} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img src={l.found.img} alt={l.found.name} className="w-14 h-14 object-cover rounded-control" />
                        <div>
                          <p className="text-sm font-semibold">{l.found.name}</p>
                          <p className="font-mono text-xs text-rose-600 dark:text-rose-400">₹{l.found.price} × {l.qty}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        <button type="button" onClick={() => changeQty(l.found.id, -1)} aria-label="Decrease quantity" className="w-11 h-11 sm:w-9 sm:h-9 rounded-control border border-slate-200 dark:border-[#243B6B] inline-flex items-center justify-center cursor-pointer"><Minus className="w-3.5 h-3.5" /></button>
                        <span className="font-mono font-bold text-sm w-6 text-center">{l.qty}</span>
                        <button type="button" onClick={() => changeQty(l.found.id, 1)} aria-label="Increase quantity" className="w-11 h-11 sm:w-9 sm:h-9 rounded-control bg-emerald-600 text-white inline-flex items-center justify-center cursor-pointer"><Plus className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                Delivery within 5 KM in Kashipur: FREE
              </div>
            </div>

            <form
              onSubmit={handlePlaceOrder}
              className="lg:col-span-6 surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-4 sm:p-6 space-y-3 card-3d"
            >
              <h3 className="font-display text-xl font-bold">Checkout & Kashipur Delivery 🎁</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="Full Name *"
                  required
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
                <input
                  type="tel"
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  placeholder="10-Digit Mobile *"
                  required
                  className="w-full min-h-[42px] px-3 py-2 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
              </div>
              <input
                type="text"
                value={buyerAddress}
                onChange={(e) => setBuyerAddress(e.target.value)}
                placeholder="House number, area, Kashipur *"
                required
                className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="date"
                  value={buyerDate}
                  onChange={(e) => setBuyerDate(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as 'Cash on Delivery (COD)' | 'Pay at Shop')}
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                >
                  <option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>
                  <option value="Pay at Shop">Pay at Shop</option>
                </select>
              </div>
              <textarea
                rows={2}
                value={buyerNote}
                onChange={(e) => setBuyerNote(e.target.value)}
                placeholder="Cake message or delivery instructions..."
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
              />
              {checkoutError && <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">{checkoutError}</p>}
              {placedOrder && (
                <div className="p-3.5 rounded-control bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-500/40 space-y-2">
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Order Recorded! ID: {placedOrder.id} · Total: ₹{placedOrder.total} ({placedOrder.payment})
                  </p>
                  <a
                    href={buildWhatsAppHref(
                      `*Devidass Confectionery & Bakers Order*\nOrder ID: ${placedOrder.id}\nName: ${placedOrder.customer} (${placedOrder.phone})\nAddress: ${placedOrder.address}\nDelivery Date: ${placedOrder.date}\nPayment: ${placedOrder.payment}\nItems: ${placedOrder.itemsSummary}\nTotal: ₹${placedOrder.total}`,
                      '919917619695'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 underline"
                  >
                    <span>Confirm Order on WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
              <button
                type="submit"
                className="w-full min-h-[46px] py-2.5 px-4 rounded-control multicolor-btn text-sm font-semibold cursor-pointer"
              >
                Place Order & Generate WhatsApp Slip
              </button>
            </form>
          </div>
        )}

        {/* BAKERY ADMIN ORDERS */}
        {subPage === 'orders' && (
          <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-4 sm:p-6 overflow-x-auto card-3d">
            <h3 className="font-display text-xl font-bold mb-4">Bakery Orders Queue (Demo Manager)</h3>
            <table className="w-full text-left text-sm border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#243B6B] text-xs text-slate-500">
                  <th className="py-2.5 px-3">Order ID</th>
                  <th className="py-2.5 px-3">Customer</th>
                  <th className="py-2.5 px-3">Items</th>
                  <th className="py-2.5 px-3">Total</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-[#243B6B]">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="py-3 px-3 font-mono text-xs font-bold text-rose-600 dark:text-rose-400">{o.id}</td>
                    <td className="py-3 px-3">
                      <p className="font-semibold">{o.customer}</p>
                      <p className="text-xs text-slate-500">{o.phone} · {o.address}</p>
                    </td>
                    <td className="py-3 px-3 text-xs">{o.itemsSummary}</td>
                    <td className="py-3 px-3 font-mono font-bold">₹{o.total}</td>
                    <td className="py-3 px-3">
                      <button
                        type="button"
                        onClick={() =>
                          setOrders((prev) =>
                            prev.map((row) =>
                              row.id === o.id
                                ? {
                                    ...row,
                                    status:
                                      row.status === 'Pending'
                                        ? 'Preparing'
                                        : row.status === 'Preparing'
                                          ? 'Out for Delivery'
                                          : 'Pending',
                                  }
                                : row
                            )
                          )
                        }
                        className="px-3 py-1 text-xs font-semibold rounded-control bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 cursor-pointer"
                      >
                        {o.status}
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

// 2. SHIVAY CARE CLINIC (#/medical) — FULL FIREBASE SAAS PORTAL
export function MedicalPortal() {
  const { language } = useAgency();
  const isHi = language === 'hi';

  return (
    <div className="min-h-screen hero-3d-mesh pb-24 md:pb-8">
      <DemoTopStrip
        title="Shivay Care Clinic · Full Clinic SaaS & Patient Portal"
        subtitle={
          isHi
            ? 'लाइव डेटाबेस · Admin/Doctor लॉगिन, WhatsApp रिमाइंडर, प्रिस्क्रिप्शन व AI रिसेप्शनिस्ट'
            : 'Persistent Cloud Database · Secure Role Login, WhatsApp Reminders, Signed Prescriptions & Clinic AI'
        }
      />
      <ClinicSaasPortal />
    </div>
  );
}

// 3. HERCULIS GYM & SHIVAY FITNESS AI (#/gym)
type GymMemberRecord = {
  id: string;
  name: string;
  phone: string;
  plan: string;
  program: string;
  expiry: string;
  status: 'Active' | 'Expiring Soon';
};

const GYM_STORAGE_KEY = 'herculisGymDemoMembers_v1';

export function GymPortal() {
  const { language } = useAgency();
  const isHi = language === 'hi';
  const [tab, setTab] = useState<'member' | 'lookup' | 'bmi' | 'timetable' | 'bot' | 'admin'>('member');

  const defaultMembers: GymMemberRecord[] = [
    { id: 'HG-201', name: 'रोहित रावत / Rohit Rawat', phone: '9812345410', plan: 'Pro (₹2,499/3mo)', program: 'Strength Training', expiry: '15 Dec 2026', status: 'Expiring Soon' },
    { id: 'HG-202', name: 'कविता बिष्ट / Kavita Bisht', phone: '9712345218', plan: 'Elite (₹7,999/yr)', program: 'Weight Management', expiry: '22 Feb 2027', status: 'Active' },
    { id: 'HG-203', name: 'अमित जोशी / Amit Joshi', phone: '9412345771', plan: 'Starter (₹999/mo)', program: 'Cardio Conditioning', expiry: '10 Dec 2026', status: 'Expiring Soon' },
  ];

  const [members, setMembers] = useState<GymMemberRecord[]>(() => {
    try {
      const saved = localStorage.getItem(GYM_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return defaultMembers;
  });

  useEffect(() => {
    try {
      localStorage.setItem(GYM_STORAGE_KEY, JSON.stringify(members));
    } catch {
      // ignore storage errors
    }
  }, [members]);

  const trainingPrograms = [
    { name: 'Muscle Gain', detail: isHi ? 'प्रोग्रेसिव ओवरलोड और हाइपरट्रॉफी रूटीन' : 'Progressive overload & hypertrophy split' },
    { name: 'Weight Management', detail: isHi ? 'फैट बर्निंग सर्किट और कैलोरी बैलेंस' : 'Sustainable fat-loss circuit & conditioning' },
    { name: 'Cardio Conditioning', detail: isHi ? 'स्टैमिना, HIIT और हार्ट-हेल्थ ट्रेनिंग' : 'Stamina, HIIT intervals & endurance pacing' },
    { name: 'Strength Training', detail: isHi ? 'कंपाउंड लिफ्ट्स, स्क्वाट व डेडलिफ्ट गाइडेंस' : 'Barbell compounds, posture & core stability' },
    { name: 'Flexibility & Mobility', detail: isHi ? 'जॉइंट मोबिलिटी और रिकवरी स्ट्रेचिंग' : 'Joint mobility, posture & recovery work' },
    { name: 'Personal Training', detail: isHi ? '1-ऑन-1 कोच, फॉर्म चेक व लक्ष्य ट्रैकिंग' : '1-on-1 coach, custom form checks & accountability' },
  ];

  const gymPlans = [
    { id: 'Starter (₹999/mo)', name: 'Starter', price: '₹999', period: '/month', top: 'border-t-cyan-500', txt: 'text-cyan-600 dark:text-cyan-400' },
    { id: 'Pro (₹2,499/3mo)', name: 'Pro (Popular)', price: '₹2,499', period: '/3 months', top: 'border-t-violet-500', txt: 'text-violet-600 dark:text-violet-400' },
    { id: 'Elite (₹7,999/yr)', name: 'Elite Annual', price: '₹7,999', period: '/year', top: 'border-t-amber-500', txt: 'text-amber-600 dark:text-amber-400' },
  ];

  const weeklyTimetable = [
    { day: 'Mon / Wed / Fri', morning: '05:30 AM – 10:00 AM · Strength & HIIT', evening: '04:30 PM – 09:30 PM · Upper/Lower Split' },
    { day: 'Tue / Thu / Sat', morning: '05:30 AM – 10:00 AM · Cardio & Core', evening: '04:30 PM – 09:30 PM · Muscle Gain & Mobility' },
    { day: 'Sunday', morning: '07:00 AM – 10:30 AM · Open Gym & Stretching', evening: isHi ? 'साप्ताहिक रिकवरी' : 'Recovery Rest Evening' },
  ];

  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('Pro (₹2,499/3mo)');
  const [selectedProgram, setSelectedProgram] = useState('Muscle Gain');
  const [joinError, setJoinError] = useState<string | null>(null);
  const [joinedRef, setJoinedRef] = useState<GymMemberRecord | null>(null);

  const [lookupMobile, setLookupMobile] = useState('');
  const [lookupTriggered, setLookupTriggered] = useState(false);

  const [weightKg, setWeightKg] = useState('70');
  const [heightCm, setHeightCm] = useState('172');

  const [gymBotInput, setGymBotInput] = useState('');
  const [gymBotMsgs, setGymBotMsgs] = useState<{ id: string; sender: 'bot' | 'user'; text: string }[]>([
    {
      id: 'gb1',
      sender: 'bot',
      text: isHi
        ? 'नमस्ते! Herculis Gym AI सहायक में स्वागत है। प्लान फीस, ट्रेनिंग समय या ट्रायल सेशन के बारे में पूछें।'
        : 'Welcome to Herculis Gym & Shivay Fitness AI! Ask about Starter/Pro/Elite plans, workout timings, or free trial sessions.',
    },
  ]);

  const handleJoin = (e: FormEvent) => {
    e.preventDefault();
    setJoinError(null);
    const digits = newPhone.replace(/\D/g, '');
    if (!newName.trim() || digits.length !== 10) {
      setJoinError(
        isHi
          ? 'कृपया सदस्य का पूरा नाम और 10-अंकीय मोबाइल नंबर दर्ज करें।'
          : 'Please enter member full name and a valid 10-digit mobile number.'
      );
      return;
    }
    const created: GymMemberRecord = {
      id: `HG-${Math.floor(1000 + Math.random() * 8999)}`,
      name: newName.trim(),
      phone: digits,
      plan: selectedPlan,
      program: selectedProgram,
      expiry: '15 Mar 2027',
      status: 'Active',
    };
    setMembers((prev) => [created, ...prev]);
    setJoinedRef(created);
    setNewName('');
    setNewPhone('');
  };

  const w = parseFloat(weightKg);
  const hM = parseFloat(heightCm) / 100;
  const bmiVal = w > 0 && hM > 0 ? w / (hM * hM) : 0;
  const bmiBand =
    bmiVal <= 0
      ? '—'
      : bmiVal < 18.5
        ? isHi ? 'अंडरवेट (Underweight)' : 'Underweight'
        : bmiVal < 25
          ? isHi ? 'सामान्य (Healthy Range)' : 'Normal / Healthy Range'
          : bmiVal < 30
            ? isHi ? 'ओवरवेट (Overweight)' : 'Overweight'
            : isHi ? 'ओबीस (High BMI)' : 'Obese Range';

  const normalizedMemberSearch = lookupMobile.replace(/\D/g, '');
  const matchedMembers =
    normalizedMemberSearch.length === 10
      ? members.filter((m) => m.phone.replace(/\D/g, '').endsWith(normalizedMemberSearch))
      : [];

  const handleGymBot = (e: FormEvent) => {
    e.preventDefault();
    if (!gymBotInput.trim()) return;
    const q = gymBotInput.toLowerCase();
    const reply =
      q.includes('fee') || q.includes('plan') || q.includes('price') || q.includes('फीस')
        ? isHi
          ? 'Herculis Gym प्लान्स: Starter ₹999/माह, Pro ₹2,499/3 माह, और Elite ₹7,999/वर्ष हैं।'
          : 'Herculis Gym Plans: Starter ₹999/mo, Pro ₹2,499/3 months, and Elite ₹7,999/year.'
        : isHi
          ? 'सुबह 5:30–10:00 बजे और शाम 4:30–9:30 बजे तक कोच उपलब्ध रहते हैं। ऊपर प्रोग्राम चुनकर एडमिशन सबमिट करें!'
          : 'Certified coaches are on the floor 5:30–10:00 AM and 4:30–9:30 PM. Select any program card to pre-fill your admission!';
    setGymBotMsgs((prev) => [
      ...prev,
      { id: `gu-${Date.now()}`, sender: 'user', text: gymBotInput.trim() },
      { id: `gb-${Date.now() + 1}`, sender: 'bot', text: reply },
    ]);
    setGymBotInput('');
  };

  return (
    <div className="min-h-screen hero-3d-mesh pb-24 md:pb-8">
      <DemoTopStrip
        title="Herculis Gym & Shivay Fitness AI · Kashipur Gym SaaS"
        subtitle={
          isHi
            ? '3D लाइव SaaS पोर्टल · प्लान्स, BMI कैलकुलेटर, टाइमटेबल और WhatsApp रिन्यूअल'
            : '3D Live SaaS Portal · Plans, BMI Screening, Timetable & WhatsApp Renewals'
        }
      />

      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {(
            [
              { id: 'member', label: isHi ? '1. प्लान्स व एडमिशन' : '1. Plans & Admission' },
              { id: 'lookup', label: isHi ? '2. मेंबर लुकअप' : '2. Member Lookup' },
              { id: 'bmi', label: isHi ? '3. BMI कैलकुलेटर' : '3. BMI Calculator' },
              { id: 'timetable', label: isHi ? '4. साप्ताहिक टाइमटेबल' : '4. Weekly Timetable' },
              { id: 'bot', label: isHi ? '5. फिटनेस AI असिस्टेंट' : '5. Fitness AI Assistant' },
              { id: 'admin', label: isHi ? '6. ओनर रिन्यूअल डैशबोर्ड' : '6. Owner Renewal Dashboard' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-control border btn-3d shrink-0 cursor-pointer ${
                tab === t.id
                  ? 'multicolor-btn border-transparent'
                  : 'surface-3d-gradient border-violet-300/60 dark:border-[#243B6B]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'member' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {gymPlans.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPlan(p.id)}
                      className={`text-left surface-3d-gradient border border-t-4 ${p.top} rounded-card p-5 space-y-1.5 card-3d cursor-pointer ${
                        selectedPlan === p.id ? 'border-cyan-500 ring-2 ring-cyan-500/35' : 'border-slate-200 dark:border-[#243B6B]'
                      }`}
                    >
                      <Dumbbell className="w-5 h-5 text-cyan-500" />
                      <p className="font-display font-bold text-sm">{p.name}</p>
                      <p className={`font-mono tabular-nums text-2xl font-bold ${p.txt}`}>{p.price}</p>
                      <p className="text-xs text-slate-500">{p.period}</p>
                    </button>
                  ))}
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-300 mb-3">
                    {isHi ? 'ट्रेनिंग प्रोग्राम चुनें (फॉर्म में ऑटो-सेट होगा):' : 'Select Training Program (auto-fills form):'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {trainingPrograms.map((prog) => (
                      <button
                        key={prog.name}
                        type="button"
                        onClick={() => setSelectedProgram(prog.name)}
                        className={`text-left p-3.5 rounded-control border card-3d cursor-pointer ${
                          selectedProgram === prog.name
                            ? 'bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border-cyan-500'
                            : 'surface-3d-gradient border-violet-300/60 dark:border-[#243B6B]'
                        }`}
                      >
                        <p className="font-display font-bold text-sm">{prog.name}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{prog.detail}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleJoin}
                className="lg:col-span-6 surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card overflow-hidden card-3d self-start"
              >
                <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
                <div className="p-4 sm:p-6 space-y-4">
                  <h3 className="font-display text-xl font-bold">
                    {isHi ? 'Herculis Gym — डिजिटल एडमिशन फॉर्म' : 'Digital Gym Admission Form'}
                  </h3>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder={isHi ? 'सदस्य का पूरा नाम *' : 'Member Full Name *'}
                    required
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] focus:border-cyan-500 rounded-control outline-hidden"
                  />
                  <input
                    type="tel"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder={isHi ? '10-अंकीय मोबाइल नंबर *' : '10-Digit Mobile Number *'}
                    required
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] focus:border-violet-500 rounded-control outline-hidden"
                  />
                  <select
                    value={selectedPlan}
                    onChange={(e) => setSelectedPlan(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                  >
                    {gymPlans.map((p) => (
                      <option key={p.id} value={p.id}>{p.id}</option>
                    ))}
                  </select>
                  <select
                    value={selectedProgram}
                    onChange={(e) => setSelectedProgram(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                  >
                    {trainingPrograms.map((prog) => (
                      <option key={prog.name} value={prog.name}>{prog.name}</option>
                    ))}
                  </select>

                  {joinError && <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">{joinError}</p>}

                  {joinedRef && (
                    <div className="p-3.5 rounded-control bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-500/40 space-y-1.5">
                      <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        {isHi
                          ? `एडमिशन सेव हो गया! Ref ID: ${joinedRef.id} (${joinedRef.plan} · ${joinedRef.program})`
                          : `Admission Saved! Ref ID: ${joinedRef.id} (${joinedRef.plan} · ${joinedRef.program})`}
                      </p>
                      <a
                        href={buildWhatsAppHref(
                          `*Herculis Gym Admission*\nRef ID: ${joinedRef.id}\nMember: ${joinedRef.name}\nMobile: ${joinedRef.phone}\nPlan: ${joinedRef.plan}\nProgram: ${joinedRef.program}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 underline"
                      >
                        <span>{isHi ? 'WhatsApp पर भेजें' : 'Send Pass via WhatsApp'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full min-h-[48px] py-3 px-4 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
                  >
                    {isHi ? 'एडमिशन सबमिट करें (HG ID पाएं)' : 'Submit Admission & Generate ID'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {tab === 'lookup' && (
          <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-4 sm:p-8 max-w-2xl space-y-4 card-3d">
            <h3 className="font-display text-xl font-bold flex items-center gap-2">
              <Search className="w-5 h-5 text-cyan-500" />
              <span>{isHi ? 'मेंबर स्टेटस खोजें (10-अंकीय फ़ोन)' : 'Member Enquiry Lookup (10-Digit Mobile)'}</span>
            </h3>
            <div className="flex flex-wrap gap-3">
              <input
                type="tel"
                value={lookupMobile}
                onChange={(e) => {
                  setLookupMobile(e.target.value);
                  setLookupTriggered(false);
                }}
                placeholder="9812345410"
                className="w-full sm:flex-1 sm:min-w-[220px] min-h-[44px] px-3.5 py-2 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
              />
              <button
                type="button"
                onClick={() => setLookupTriggered(true)}
                className="min-h-[44px] px-5 py-2 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
              >
                {isHi ? 'मेंबर खोजें' : 'Lookup Member'}
              </button>
            </div>
            {lookupTriggered && normalizedMemberSearch.length !== 10 && (
              <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                {isHi ? 'कृपया पूरे 10 अंकों का मोबाइल नंबर लिखें।' : 'Please enter a valid 10-digit mobile number.'}
              </p>
            )}
            {lookupTriggered && normalizedMemberSearch.length === 10 && (
              <div className="space-y-3">
                {matchedMembers.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    {isHi ? 'इस नंबर पर कोई सदस्यता नहीं मिली।' : 'No membership record found for this phone number.'}
                  </p>
                ) : (
                  matchedMembers.map((m) => (
                    <div key={m.id} className="p-4 rounded-control bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] flex flex-wrap justify-between items-center gap-3">
                      <div>
                        <p className="font-mono text-xs font-bold text-cyan-600 dark:text-cyan-400">{m.id} · Expiry: {m.expiry}</p>
                        <p className="font-semibold text-sm">{m.name}</p>
                        <p className="text-xs text-slate-500">{m.plan} · {m.program}</p>
                      </div>
                      <span className={`text-xs font-bold ${m.status === 'Active' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                        {m.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}

        {tab === 'bmi' && (
          <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-4 sm:p-8 max-w-xl space-y-5 card-3d">
            <h3 className="font-display text-xl font-bold flex items-center gap-2">
              <Activity className="w-5 h-5 text-pink-500" />
              <span>{isHi ? 'इंटरैक्टिव BMI फिटनेस कैलकुलेटर' : 'Interactive BMI Fitness Screener'}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-1.5">
                  {isHi ? 'वज़न (किलोग्राम / KG)' : 'Weight (KG)'}
                </label>
                <input
                  type="number"
                  min={20}
                  max={250}
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 block mb-1.5">
                  {isHi ? 'ऊंचाई (सेंटीमीटर / CM)' : 'Height (CM)'}
                </label>
                <input
                  type="number"
                  min={100}
                  max={240}
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
              </div>
            </div>
            <div className="p-5 rounded-card bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500">{isHi ? 'अनुमानित BMI स्कोर' : 'Estimated BMI Score'}</p>
                <p className="font-mono tabular-nums text-3xl font-bold multicolor-text">
                  {bmiVal > 0 ? bmiVal.toFixed(1) : '—'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">{isHi ? 'स्क्रीनिंग श्रेणी' : 'Screening Category'}</p>
                <p className="font-display font-bold text-base text-cyan-600 dark:text-cyan-400">{bmiBand}</p>
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {isHi
                ? 'नोट: BMI केवल एक सामान्य फिटनेस स्क्रीनिंग संकेतक है; व्यक्तिगत बॉडी-फैट और डाइट प्लान के लिए ट्रेनर या चिकित्सक से सलाह लें।'
                : 'Note: BMI is a general fitness screening metric only and does not measure muscle mass directly. Consult a coach or physician for personalized planning.'}
            </p>
          </div>
        )}

        {tab === 'timetable' && (
          <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-4 sm:p-6 overflow-x-auto card-3d">
            <h3 className="font-display text-lg font-bold mb-4">{isHi ? 'साप्ताहिक जिम क्लास टाइमटेबल' : 'Weekly Herculis Gym Timetable'}</h3>
            <table className="w-full text-left text-sm border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#243B6B] text-xs text-slate-500">
                  <th className="py-2.5 px-3">{isHi ? 'दिन' : 'Days'}</th>
                  <th className="py-2.5 px-3">{isHi ? 'सुबह का सत्र' : 'Morning Session'}</th>
                  <th className="py-2.5 px-3">{isHi ? 'शाम का सत्र' : 'Evening Session'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-[#243B6B]">
                {weeklyTimetable.map((row) => (
                  <tr key={row.day}>
                    <td className="py-3 px-3 font-semibold">{row.day}</td>
                    <td className="py-3 px-3 font-mono text-xs text-cyan-600 dark:text-cyan-400">{row.morning}</td>
                    <td className="py-3 px-3 font-mono text-xs text-violet-600 dark:text-violet-400">{row.evening}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'bot' && (
          <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] border-t-4 border-t-violet-500 rounded-card p-4 sm:p-6 max-w-2xl space-y-4 card-3d">
            <div className="h-60 overflow-y-auto space-y-3 pr-2">
              {gymBotMsgs.map((m) => (
                <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[82%] px-4 py-2.5 rounded-card text-sm ${
                      m.sender === 'user'
                        ? 'bg-gradient-to-r from-cyan-600 to-violet-600 text-white'
                        : 'bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B]'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleGymBot} className="flex gap-2 pt-2 border-t border-slate-200 dark:border-[#243B6B]">
              <input
                type="text"
                value={gymBotInput}
                onChange={(e) => setGymBotInput(e.target.value)}
                placeholder={isHi ? 'प्लान फीस या समय पूछें...' : 'Ask about plan fees or gym hours...'}
                className="flex-1 min-h-[44px] px-3.5 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
              />
              <button type="submit" aria-label="Send message" className="min-h-[44px] min-w-[48px] px-4 py-2 rounded-control multicolor-btn inline-flex items-center justify-center cursor-pointer">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {tab === 'admin' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] border-t-4 border-t-cyan-500 rounded-card p-5 card-3d">
                <p className="text-xs text-slate-500">{isHi ? 'सक्रिय सदस्य' : 'Active Members'}</p>
                <p className="font-mono tabular-nums text-3xl font-bold text-cyan-600 dark:text-cyan-400 mt-1">{139 + members.length}</p>
              </div>
              <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] border-t-4 border-t-amber-500 rounded-card p-5 card-3d">
                <p className="text-xs text-slate-500">{isHi ? 'जल्द समाप्त होने वाले' : 'Expiring Soon'}</p>
                <p className="font-mono tabular-nums text-3xl font-bold text-amber-500 mt-1">
                  {members.filter((m) => m.status === 'Expiring Soon').length}
                </p>
              </div>
              <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] border-t-4 border-t-emerald-500 rounded-card p-5 card-3d">
                <p className="text-xs text-slate-500">{isHi ? 'मासिक अनुमानित आय' : 'Monthly Revenue'}</p>
                <p className="font-mono tabular-nums text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">₹2.14L</p>
              </div>
              <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] border-t-4 border-t-violet-500 rounded-card p-5 card-3d">
                <p className="text-xs text-slate-500">{isHi ? 'AI बॉट पूछताछ' : 'AI Bot Queries'}</p>
                <p className="font-mono tabular-nums text-3xl font-bold text-violet-600 dark:text-violet-400 mt-1">489</p>
              </div>
            </div>

            <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] border-t-4 border-t-emerald-500 rounded-card p-4 sm:p-6 overflow-x-auto card-3d">
              <table className="w-full text-left text-sm border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-[#243B6B] text-xs text-slate-500">
                    <th className="py-3 px-3">ID</th>
                    <th className="py-3 px-3">{isHi ? 'सदस्य का नाम' : 'Member'}</th>
                    <th className="py-3 px-3">{isHi ? 'प्लान व प्रोग्राम' : 'Plan & Program'}</th>
                    <th className="py-3 px-3">{isHi ? 'समाप्ति तिथि' : 'Expiry'}</th>
                    <th className="py-3 px-3">{isHi ? 'स्थिति' : 'Status'}</th>
                    <th className="py-3 px-3 text-right">{isHi ? 'WhatsApp रिमाइंडर' : 'WhatsApp Reminder'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-[#243B6B]">
                  {members.map((m) => (
                    <tr key={m.id}>
                      <td className="py-3 px-3 font-mono text-xs text-cyan-600 dark:text-cyan-400 font-semibold">{m.id}</td>
                      <td className="py-3 px-3">
                        <p className="font-semibold">{m.name}</p>
                        <p className="font-mono text-xs text-slate-500">{m.phone}</p>
                      </td>
                      <td className="py-3 px-3">
                        <p>{m.plan}</p>
                        <p className="text-xs text-slate-500">{m.program}</p>
                      </td>
                      <td className="py-3 px-3 font-mono text-xs">{m.expiry}</td>
                      <td className="py-3 px-3 text-xs font-semibold">
                        <span className={m.status === 'Active' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
                          {m.status === 'Active'
                            ? isHi ? 'सक्रिय' : 'Active'
                            : isHi ? 'जल्द समाप्त' : 'Expiring Soon'}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <a
                          href={buildWhatsAppHref(
                            isHi
                              ? `नमस्ते ${m.name}! Herculis Gym में आपका ${m.plan} प्लान ${m.expiry} को समाप्त हो रहा है। कृपया रिन्यू करें।`
                              : `Namaste ${m.name}! Your ${m.plan} at Herculis Gym expires on ${m.expiry}. Renew today!`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[38px] inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-control btn-3d"
                        >
                          <span>{isHi ? 'रिमाइंडर भेजें' : 'Send Reminder'}</span>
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
    <div className="min-h-screen hero-3d-mesh pb-24 md:pb-8">
      <DemoTopStrip
        title="Shivay Floating AI Chat Widget · Live Embed Sandbox"
        subtitle={language === 'hi' ? '1-लाइन स्क्रिप्ट द्वारा किसी भी वेबसाइट पर जुड़ने वाला AI विजेट' : '1-Line Embed Bilingual AI Widget Demo'}
      />

      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-display text-2xl font-bold multicolor-text inline-block">
            {language === 'hi' ? 'सैंपल बिज़नेस वेबसाइट प्रीव्यू' : 'Sample Client Website Preview'}
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === 'hi'
              ? 'यह दिखाता है कि आपके बिज़नेस की वेबसाइट पर दाईं तरफ नीचे Shivay AI चैट विजेट कैसे काम करता है।'
              : 'This live sandbox demonstrates how our bilingual AI assistant sits cleanly on your business website and captures leads 24/7.'}
          </p>
          <pre className="p-4 rounded-card band-3d-gradient text-emerald-300 text-xs font-mono overflow-x-auto border border-violet-400/35 card-3d">
            {`<script src="https://shivayagency.com/widget.js"\n  data-bot-id="shivay-kashipur-live"\n  data-lang="hi-en" async></script>`}
          </pre>
          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-control multicolor-btn btn-3d cursor-pointer"
          >
            <Bot className="w-4 h-4" />
            <span>{open ? (language === 'hi' ? 'विजेट छुपाएं' : 'Minimize Widget') : (language === 'hi' ? 'विजेट खोलें' : 'Open Chat Widget')}</span>
          </button>
        </div>

        <div className="lg:col-span-6">
          {open && (
            <div className="surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] rounded-card overflow-hidden shadow-xl max-w-md ml-auto card-3d">
              <div className="multicolor-bar h-1 w-full" aria-hidden="true" />
              <div className="band-3d-gradient text-white px-5 py-4 flex items-center justify-between">
                <div>
                  <p className="font-display font-bold text-sm">Shivay AI Assistant</p>
                  <p className="text-xs text-cyan-300 font-mono">{AGENCY_INFO.phone}</p>
                </div>
                <MessageSquare className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="h-64 overflow-y-auto p-4 space-y-3">
                {messages.map((m) => (
                  <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[82%] px-3.5 py-2 rounded-control text-sm ${
                        m.sender === 'user'
                          ? 'bg-gradient-to-r from-cyan-600 to-violet-600 text-white'
                          : 'surface-3d-gradient border border-violet-200/70 dark:border-[#243B6B]'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>
              <form onSubmit={sendMsg} className="p-3 border-t border-violet-200/60 dark:border-[#243B6B] flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={language === 'hi' ? 'सवाल लिखें...' : 'Type a question...'}
                  className="flex-1 min-h-[44px] px-3 py-2 text-base sm:text-sm bg-white/90 dark:bg-[#071224] border border-violet-200 dark:border-[#243B6B] focus:border-cyan-500 rounded-control outline-hidden"
                />
                <button type="submit" aria-label="Send chat message" className="min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-control multicolor-btn btn-3d inline-flex items-center justify-center cursor-pointer">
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
    <div className="min-h-screen hero-3d-mesh pb-24 md:pb-8">
      <DemoTopStrip
        title="BakeFlow SaaS · Counter Orders, Stock Toggles & WhatsApp Billing"
        subtitle={language === 'hi' ? 'बेकरी काउंटर और स्टॉक प्रबंधन SaaS मॉडल (₹799/माह)' : 'Bakery Counter & Stock Management SaaS Model (₹799/mo)'}
      />

      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        <div className="lg:col-span-5 surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] border-t-4 border-t-emerald-500 rounded-card p-4 sm:p-6 space-y-4 card-3d">
          <h2 className="font-display text-lg font-bold text-emerald-600 dark:text-emerald-400">
            {language === 'hi' ? 'मेन्यू स्टॉक टॉगल' : 'Live Menu Stock Toggles'}
          </h2>
          <div className="divide-y divide-violet-200/60 dark:divide-[#243B6B]">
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

        <div className="lg:col-span-7 surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] border-t-4 border-t-amber-500 rounded-card p-4 sm:p-6 space-y-4 card-3d">
          <h2 className="font-display text-lg font-bold text-amber-600 dark:text-amber-400">
            {language === 'hi' ? 'लाइव काउंटर केक ऑर्डर' : 'Live Counter Cake Orders'}
          </h2>
          <div className="divide-y divide-violet-200/60 dark:divide-[#243B6B]">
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
