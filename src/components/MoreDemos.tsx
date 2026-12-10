import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  ShoppingCart,
  Search,
  Plus,
  Minus,
  Trash2,
  Download,
  Lock,
  Utensils,
  ShoppingBag,
  Users,
  Shirt,
  Check,
  MapPin,
  X,
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { AGENCY_INFO, buildWhatsAppHref, navigateTo } from '../data/fullAgencyData';

function PortalHeader({
  title,
  subtitle,
  rightAction,
}: {
  title: string;
  subtitle: string;
  rightAction?: React.ReactNode;
}) {
  const { language } = useAgency();
  return (
    <div className="band-3d-gradient text-white border-b border-violet-500/30">
      <div className="multicolor-bar h-1 w-full" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-cyan-300">{subtitle}</p>
          <h1 className="font-display text-xl sm:text-2xl font-bold">{title}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {rightAction}
          <button
            type="button"
            onClick={() => navigateTo({ page: 'gallery' })}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 border border-white/15 rounded-control btn-3d cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>
              {language === 'hi'
                ? 'गैलरी व डेमो पर वापस जाएं'
                : language === 'hing'
                  ? 'Gallery par Wapas'
                  : 'Back to Gallery & Demos'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   1. YASH CLOTH HOUSE — FULL INTERACTIVE STORE (#/yash-cloth)
   ========================================================= */
interface YashProduct {
  id: number;
  name: string;
  category: 'Men Wear' | 'Women Wear' | 'Kids Wear' | 'Cotton Fabric';
  price: number;
  old: number;
  sizes: string;
  swatch: string;
  customImg?: string;
}

interface YashOrder {
  id: number;
  name: string;
  phone: string;
  address: string;
  payment: string;
  total: number;
  items: string;
  date: string;
}

const DEFAULT_YASH_PRODUCTS: YashProduct[] = [
  { id: 1, name: 'Classic Polo T-Shirt', category: 'Men Wear', price: 499, old: 699, sizes: 'S, M, L, XL', swatch: 'from-blue-600 to-indigo-800' },
  { id: 2, name: 'Printed Round Neck Tee', category: 'Men Wear', price: 299, old: 399, sizes: 'M, L, XL', swatch: 'from-slate-700 to-slate-900' },
  { id: 3, name: 'Formal Slim Fit Shirt', category: 'Men Wear', price: 899, old: 1099, sizes: 'S, M, L, XL', swatch: 'from-cyan-700 to-blue-900' },
  { id: 4, name: 'Designer Kurti', category: 'Women Wear', price: 649, old: 799, sizes: 'S, M, L, XL', swatch: 'from-rose-600 to-pink-800' },
  { id: 5, name: 'Cotton Casual Top', category: 'Women Wear', price: 349, old: 449, sizes: 'S, M, L', swatch: 'from-amber-600 to-orange-800' },
  { id: 6, name: 'Embroidered Saree', category: 'Women Wear', price: 1499, old: 1799, sizes: 'Free Size', swatch: 'from-purple-600 to-rose-700' },
  { id: 7, name: 'Kids Combo Pack', category: 'Kids Wear', price: 599, old: 799, sizes: '2-3Y, 4-5Y, 6-7Y', swatch: 'from-emerald-600 to-teal-800' },
  { id: 8, name: 'Kids Round Neck T-Shirt', category: 'Kids Wear', price: 199, old: 299, sizes: '2-3Y, 4-5Y, 6-7Y', swatch: 'from-sky-500 to-blue-700' },
  { id: 9, name: 'Pure Cotton Fabric / Meter', category: 'Cotton Fabric', price: 199, old: 249, sizes: '1m, 2m, 5m', swatch: 'from-stone-500 to-stone-700' },
  { id: 10, name: 'Printed Cotton Fabric', category: 'Cotton Fabric', price: 149, old: 199, sizes: '1m, 2m, 5m', swatch: 'from-teal-600 to-emerald-800' },
  { id: 11, name: 'Cotton Dress Material', category: 'Cotton Fabric', price: 449, old: 599, sizes: '2.5m Set', swatch: 'from-violet-600 to-indigo-800' },
  { id: 12, name: 'Cotton Nightwear Set', category: 'Women Wear', price: 499, old: 649, sizes: 'S, M, L, XL', swatch: 'from-indigo-600 to-purple-800' },
];

const YASH_SHOP_PHONE = '916397610587';
const YASH_LIVE_URL = 'https://yashcloth.vercel.app/';

export function YashClothStorePortal() {
  const { language } = useAgency();

  const [products, setProducts] = useState<YashProduct[]>(() => {
    try {
      const saved = localStorage.getItem('yashProducts_v2');
      return saved ? (JSON.parse(saved) as YashProduct[]) : DEFAULT_YASH_PRODUCTS;
    } catch {
      return DEFAULT_YASH_PRODUCTS;
    }
  });

  const [cart, setCart] = useState<{ id: number; qty: number }[]>(() => {
    try {
      const saved = localStorage.getItem('yashCart_v2');
      return saved ? (JSON.parse(saved) as { id: number; qty: number }[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<YashOrder[]>(() => {
    try {
      const saved = localStorage.getItem('yashOrders_v2');
      return saved ? (JSON.parse(saved) as YashOrder[]) : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState<'' | 'low' | 'high'>('');
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custAddress, setCustAddress] = useState('');
  const [payment, setPayment] = useState('Cash on Delivery (confirm with shop)');
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [readyWaOrderHref, setReadyWaOrderHref] = useState<string | null>(null);

  // Admin state (Demo PIN: 1234)
  const [pinInput, setPinInput] = useState('');
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminMsg, setAdminMsg] = useState<string | null>(null);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCat, setNewCat] = useState<YashProduct['category']>('Men Wear');
  const [newImg, setNewImg] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('yashProducts_v2', JSON.stringify(products));
      localStorage.setItem('yashCart_v2', JSON.stringify(cart));
      localStorage.setItem('yashOrders_v2', JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [products, cart, orders]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const filteredProducts = products
    .filter(
      (p) =>
        `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase()) &&
        (!category || p.category === category)
    )
    .sort((a, b) => {
      if (sortBy === 'low') return a.price - b.price;
      if (sortBy === 'high') return b.price - a.price;
      return 0;
    });

  const cartItems = cart
    .map((c) => {
      const p = products.find((item) => item.id === c.id);
      return p ? { product: p, qty: c.qty } : null;
    })
    .filter((x): x is { product: YashProduct; qty: number } => Boolean(x));

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  const addToCart = (id: number) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) {
        return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { id, qty: 1 }];
    });
    showToast(language === 'hi' ? 'प्रोडक्ट कार्ट में जुड़ गया!' : 'Added to Cart!');
  };

  const changeQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const startQuickOrder = (id: number) => {
    setCart([{ id, qty: 1 }]);
    setCheckoutError(null);
    setReadyWaOrderHref(null);
    setCheckoutOpen(true);
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!cartItems.length) {
      setCheckoutError(language === 'hi' ? 'आपका कार्ट खाली है।' : 'Your cart is empty.');
      return;
    }
    const cleanPhone = custPhone.replace(/\D/g, '');
    if (!custName.trim() || !/^[6-9]\d{9}$/.test(cleanPhone) || !custAddress.trim()) {
      setCheckoutError(
        language === 'hi'
          ? 'सही नाम, 10 अंकों का मोबाइल नंबर और पूरा पता भरें।'
          : 'Please enter your name, valid 10-digit Indian mobile number, and delivery address.'
      );
      return;
    }

    const lines = cartItems.map(
      (x) => `${x.product.name} x ${x.qty} = ₹${x.product.price * x.qty}`
    );
    const newOrder: YashOrder = {
      id: Date.now(),
      name: custName.trim(),
      phone: cleanPhone,
      address: custAddress.trim(),
      payment,
      total: cartTotal,
      items: lines.join('; '),
      date: new Date().toLocaleString(),
    };
    setOrders((prev) => [newOrder, ...prev]);

    const waMsg = `YASH CLOTH HOUSE - NEW ORDER\nName: ${newOrder.name}\nPhone: ${newOrder.phone}\nAddress: ${newOrder.address}\nPayment: ${newOrder.payment}\n\n${lines.join('\n')}\nTotal: ₹${newOrder.total}`;
    setReadyWaOrderHref(buildWhatsAppHref(waMsg, YASH_SHOP_PHONE));
    setCheckoutError(null);
    setCart([]);
    setCustName('');
    setCustPhone('');
    setCustAddress('');
  };

  const exportCsv = () => {
    if (!orders.length) {
      setAdminMsg(language === 'hi' ? 'अभी कोई ऑर्डर सेव नहीं है।' : 'No orders saved yet.');
      return;
    }
    const csv = [
      'ID,Name,Phone,Address,Payment,Total,Items,Date',
      ...orders.map((o) =>
        [o.id, o.name, o.phone, o.address, o.payment, o.total, o.items, o.date]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(',')
      ),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'yash-orders.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAdminLogin = (e: FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() !== '1234') {
      setAdminMsg(language === 'hi' ? 'Demo PIN गलत है (PIN: 1234)।' : 'Incorrect Demo PIN (Use 1234).');
      return;
    }
    setAdminUnlocked(true);
    setAdminMsg(null);
  };

  const handleAddProduct = (e: FormEvent) => {
    e.preventDefault();
    const priceNum = Number(newPrice);
    if (!newName.trim() || !priceNum || priceNum < 1) {
      setAdminMsg(language === 'hi' ? 'सही नाम और कीमत भरें।' : 'Enter a valid product name and price.');
      return;
    }
    const nextItem: YashProduct = {
      id: Date.now(),
      name: newName.trim(),
      category: newCat,
      price: priceNum,
      old: Math.round(priceNum * 1.2),
      sizes: 'Ask on WhatsApp',
      swatch: 'from-blue-600 to-cyan-700',
      customImg: newImg.trim() || undefined,
    };
    setProducts((prev) => [nextItem, ...prev]);
    setNewName('');
    setNewPrice('');
    setNewImg('');
    setAdminMsg(language === 'hi' ? 'नया प्रोडक्ट जुड़ गया!' : 'Product added to store catalog.');
  };

  return (
    <div className="min-h-screen hero-3d-mesh pb-24 md:pb-8">
      <PortalHeader
        title="YASH CLOTH HOUSE — Online Fashion Store"
        subtitle={
          language === 'hi'
            ? 'लाइव ई-कॉमर्स डेमो · Men, Women, Kids & Cotton Fabric'
            : 'Live E-Commerce Demo · Men, Women, Kids & Cotton Fabric'
        }
        rightAction={
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-control multicolor-btn cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>
              Cart ({cartCount}) · ₹{cartTotal}
            </span>
          </button>
        }
      />

      {toast && (
        <div
          role="status"
          className="fixed bottom-20 right-4 z-50 px-4 py-2.5 rounded-control bg-emerald-600 text-white text-xs font-semibold shadow-lg"
        >
          {toast}
        </div>
      )}

      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Store Banner */}
        <div className="rounded-card band-3d-gradient text-white p-5 sm:p-10 border border-violet-400/35 card-3d flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-semibold text-cyan-300">NEW COLLECTION • 2026 · KASHIPUR</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">Wear Your Own Style.</h2>
            <p className="text-sm sm:text-base text-blue-100/90">
              {language === 'hi'
                ? 'Men, Women, Kids और शुद्ध Cotton Fabric का पूरा कलेक्शन — कार्ट में जोड़ें और सीधे WhatsApp पर ऑर्डर करें।'
                : 'Shop Men, Women, Kids & Pure Cotton Fabric — add to cart and dispatch formatted orders straight to WhatsApp.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={YASH_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-control multicolor-btn btn-3d"
              >
                <span>{language === 'hi' ? 'ओरिजिनल लाइव वेबसाइट खोलें' : 'Open Live Website'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Yash+Cloth+House+Front+of+Vaishali+Colony+Kashipur+Uttarakhand+244713"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-control bg-white/10 hover:bg-white/20 border border-violet-300/30 btn-3d"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Front of Vaishali Colony, Kashipur</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:min-w-[280px]">
            {(['Men Wear', 'Women Wear', 'Kids Wear', 'Cotton Fabric'] as const).map((catName) => (
              <button
                key={catName}
                type="button"
                onClick={() => setCategory((prev) => (prev === catName ? '' : catName))}
                className={`min-h-[48px] px-3 py-2 text-xs font-semibold rounded-control border transition-colors cursor-pointer btn-3d ${
                  category === catName
                    ? 'multicolor-btn border-transparent font-bold'
                    : 'bg-white/10 text-cyan-100 border-violet-300/25 hover:bg-white/20'
                }`}
              >
                {catName}
              </button>
            ))}
          </div>
        </div>

        {/* Search & Sort Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={language === 'hi' ? 'कपड़े या कैटेगरी खोजें...' : 'Search shirts, kurti, saree, fabric...'}
              className="w-full min-h-[44px] pl-10 pr-4 py-2 text-sm surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] rounded-control outline-hidden"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter category"
            className="min-h-[44px] px-3.5 py-2 text-sm surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] rounded-control outline-hidden"
          >
            <option value="">All Categories</option>
            <option value="Men Wear">Men Wear</option>
            <option value="Women Wear">Women Wear</option>
            <option value="Kids Wear">Kids Wear</option>
            <option value="Cotton Fabric">Cotton Fabric</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as '' | 'low' | 'high')}
            aria-label="Sort products"
            className="min-h-[44px] px-3.5 py-2 text-sm surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] rounded-control outline-hidden"
          >
            <option value="">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="p-8 text-center rounded-card surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] card-3d">
            <p className="text-sm font-semibold">
              {language === 'hi' ? 'कोई प्रोडक्ट नहीं मिला।' : 'No products matched your filter.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((p) => (
              <article
                key={p.id}
                className="surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] rounded-card overflow-hidden flex flex-col justify-between card-3d"
              >
                <div
                  className={`relative h-44 bg-gradient-to-br ${p.swatch} p-5 flex flex-col justify-between text-white`}
                >
                  {p.customImg ? (
                    <img
                      src={p.customImg}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : null}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider bg-black/30 px-2 py-0.5 rounded">
                      {p.category}
                    </span>
                    <Shirt className="w-5 h-5 opacity-80" aria-hidden="true" />
                  </div>
                  <p className="relative z-10 font-display text-lg font-bold leading-snug drop-shadow-xs">
                    {p.name}
                  </p>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono tabular-nums text-xl font-bold multicolor-text">
                        ₹{p.price}
                      </span>
                      <span className="font-mono tabular-nums text-xs line-through text-slate-400">
                        ₹{p.old}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-300 mt-1">
                      Sizes: {p.sizes}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-violet-200/60 dark:border-[#243B6B]">
                    <button
                      type="button"
                      onClick={() => addToCart(p.id)}
                      className="min-h-[40px] px-2 py-1.5 text-xs font-semibold rounded-control surface-3d-gradient hover:border-cyan-500 border border-violet-300/60 dark:border-[#243B6B] btn-3d cursor-pointer"
                    >
                      Add to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => startQuickOrder(p.id)}
                      className="min-h-[40px] px-2 py-1.5 text-xs font-semibold rounded-control multicolor-btn btn-3d cursor-pointer"
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Demo Admin Panel */}
        <section className="rounded-card surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] border-t-4 border-t-amber-500 p-4 sm:p-6 space-y-4 card-3d">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold flex items-center gap-2">
                <Lock className="w-4 h-4 text-amber-500" />
                <span>Demo Store Admin Panel (PIN: 1234)</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">
                Browser demo storage only (`localStorage`) — not connected to live payment gateways.
              </p>
            </div>
            <button
              type="button"
              onClick={exportCsv}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-slate-300 dark:border-[#1E3A5F] rounded-control btn-3d cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Orders CSV ({orders.length})</span>
            </button>
          </div>

          {!adminUnlocked ? (
            <form onSubmit={handleAdminLogin} className="flex flex-wrap gap-2 max-w-md">
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter Demo PIN (1234)"
                className="flex-1 min-h-[42px] px-3 py-2 text-sm bg-slate-50 dark:bg-[#071224] border border-slate-200 dark:border-[#1E3A5F] rounded-control outline-hidden"
              />
              <button
                type="submit"
                className="min-h-[42px] px-4 py-2 text-xs font-semibold rounded-control multicolor-btn cursor-pointer"
              >
                Unlock Demo Admin
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              <form onSubmit={handleAddProduct} className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Product Name"
                  className="sm:col-span-2 min-h-[42px] px-3 py-2 text-sm bg-slate-50 dark:bg-[#071224] border border-slate-200 dark:border-[#1E3A5F] rounded-control outline-hidden"
                />
                <input
                  type="number"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  placeholder="Price ₹"
                  className="min-h-[42px] px-3 py-2 text-sm bg-slate-50 dark:bg-[#071224] border border-slate-200 dark:border-[#1E3A5F] rounded-control outline-hidden"
                />
                <select
                  value={newCat}
                  onChange={(e) => setNewCat(e.target.value as YashProduct['category'])}
                  className="min-h-[42px] px-3 py-2 text-sm bg-slate-50 dark:bg-[#071224] border border-slate-200 dark:border-[#1E3A5F] rounded-control outline-hidden"
                >
                  <option value="Men Wear">Men Wear</option>
                  <option value="Women Wear">Women Wear</option>
                  <option value="Kids Wear">Kids Wear</option>
                  <option value="Cotton Fabric">Cotton Fabric</option>
                </select>
                <button
                  type="submit"
                  className="min-h-[42px] px-4 py-2 text-xs font-semibold rounded-control multicolor-btn cursor-pointer"
                >
                  + Add Product
                </button>
              </form>

              <div className="divide-y divide-slate-200 dark:divide-[#1E3A5F] max-h-60 overflow-y-auto">
                {products.map((p) => (
                  <div key={p.id} className="py-2 flex items-center justify-between gap-3 text-sm">
                    <span>
                      <b>{p.name}</b> · <span className="font-mono">₹{p.price}</span> ({p.category})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setProducts((prev) => prev.filter((item) => item.id !== p.id));
                        setCart((prev) => prev.filter((item) => item.id !== p.id));
                      }}
                      className="min-h-[34px] px-2.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          {adminMsg && (
            <p className="text-xs font-semibold text-amber-600 dark:text-amber-300">{adminMsg}</p>
          )}
        </section>
      </div>

      {/* Cart Modal */}
      {cartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050C1C]/75 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setCartOpen(false)}
        >
          <div className="w-full max-w-md max-h-[90vh] overflow-y-auto surface-3d-gradient rounded-card border border-violet-400/40 p-4 sm:p-5 space-y-4 card-3d">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold multicolor-text">Shopping Cart</h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="w-11 h-11 sm:w-9 sm:h-9 rounded-control border border-slate-300 dark:border-[#1E3A5F] inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-[#1E3A5F] max-h-64 overflow-y-auto">
              {cartItems.length === 0 ? (
                <p className="py-6 text-sm text-center text-slate-500">Your cart is empty.</p>
              ) : (
                cartItems.map(({ product, qty }) => (
                  <div key={product.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold">{product.name}</p>
                      <p className="text-xs font-mono text-slate-500">
                        ₹{product.price} × {qty}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => changeQty(product.id, -1)}
                        aria-label="Decrease quantity"
                        className="w-11 h-11 sm:w-9 sm:h-9 rounded-control border border-slate-300 dark:border-[#1E3A5F] inline-flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono text-sm font-bold w-6 text-center">{qty}</span>
                      <button
                        type="button"
                        onClick={() => changeQty(product.id, 1)}
                        aria-label="Increase quantity"
                        className="w-11 h-11 sm:w-9 sm:h-9 rounded-control bg-emerald-600 text-white inline-flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-[#1E3A5F] flex items-center justify-between">
              <span className="font-semibold text-sm">Total</span>
              <span className="font-mono text-xl font-bold multicolor-text">
                ₹{cartTotal}
              </span>
            </div>

            <button
              type="button"
              disabled={cartItems.length === 0}
              onClick={() => {
                setCartOpen(false);
                setCheckoutError(null);
                setReadyWaOrderHref(null);
                setCheckoutOpen(true);
              }}
              className="w-full min-h-[46px] py-2.5 text-sm font-semibold rounded-control multicolor-btn disabled:opacity-45 cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {checkoutOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050C1C]/75 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setCheckoutOpen(false)}
        >
          <div className="w-full max-w-md max-h-[90vh] overflow-y-auto surface-3d-gradient rounded-card border border-violet-400/40 p-4 sm:p-5 space-y-4 card-3d">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">Delivery Details</h2>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                aria-label="Close checkout"
                className="w-11 h-11 sm:w-9 sm:h-9 rounded-control border border-slate-300 dark:border-[#1E3A5F] inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {readyWaOrderHref ? (
              <div className="space-y-4 py-2">
                <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>Order saved! Tap below to send to Yash Cloth House on WhatsApp.</span>
                </p>
                <a
                  href={readyWaOrderHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold rounded-control bg-[#25D366] text-[#052E16]"
                >
                  <span>Send Order on WhatsApp (+91 63976 10587)</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="space-y-3">
                <input
                  type="text"
                  value={custName}
                  onChange={(e) => setCustName(e.target.value)}
                  placeholder="Customer Name *"
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-slate-50 dark:bg-[#071224] border border-slate-200 dark:border-[#1E3A5F] rounded-control outline-hidden"
                />
                <input
                  type="tel"
                  value={custPhone}
                  onChange={(e) => setCustPhone(e.target.value)}
                  placeholder="10-Digit Mobile Number *"
                  className="w-full min-h-[42px] px-3 py-2 text-sm font-mono bg-slate-50 dark:bg-[#071224] border border-slate-200 dark:border-[#1E3A5F] rounded-control outline-hidden"
                />
                <textarea
                  rows={2}
                  value={custAddress}
                  onChange={(e) => setCustAddress(e.target.value)}
                  placeholder="Full Delivery Address *"
                  className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-[#071224] border border-slate-200 dark:border-[#1E3A5F] rounded-control outline-hidden"
                />
                <select
                  value={payment}
                  onChange={(e) => setPayment(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-slate-50 dark:bg-[#071224] border border-slate-200 dark:border-[#1E3A5F] rounded-control outline-hidden"
                >
                  <option>Cash on Delivery (confirm with shop)</option>
                  <option>UPI / Prepaid (confirm with shop)</option>
                  <option>Pay at Store</option>
                </select>
                {checkoutError && (
                  <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                    {checkoutError}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full min-h-[46px] py-2.5 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
                >
                  Confirm Order (Total ₹{cartTotal})
                </button>
                <p className="text-[11px] text-amber-600 dark:text-amber-300">
                  Order is finalized only after shop confirmation on WhatsApp.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   2. RESTAURANT ORDERING DEMO (#/restaurant)
   ========================================================= */
export function RestaurantDemoPortal() {
  const { language } = useAgency();
  const menu = [
    { id: 1, name: 'Veg Burger', price: 80, desc: 'Crispy patty, cheese slice & house sauce' },
    { id: 2, name: 'Margherita & Veg Pizza', price: 180, desc: 'Stone-baked crust with fresh mozzarella' },
    { id: 3, name: 'Paneer Grilled Sandwich', price: 100, desc: 'Spiced cottage cheese & mint chutney' },
    { id: 4, name: 'Classic Cold Coffee', price: 90, desc: 'Chilled espresso blend with cream froth' },
  ];
  const [cart, setCart] = useState<Record<number, number>>({ 1: 1, 4: 1 });
  const [tableNote, setTableNote] = useState('');

  const addItem = (id: number) => setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  const removeItem = (id: number) =>
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });

  const lines = menu.filter((m) => (cart[m.id] || 0) > 0);
  const total = lines.reduce((sum, m) => sum + m.price * (cart[m.id] || 0), 0);
  const waMsg = `Restaurant Order (${AGENCY_INFO.fullName} Demo):\n${
    lines.length ? lines.map((m) => `${m.name} × ${cart[m.id]} = ₹${m.price * cart[m.id]}`).join('\n') : 'Menu enquiry'
  }\nNote: ${tableNote.trim() || 'Counter Pickup'}\nTotal: ₹${total}`;

  return (
    <div className="min-h-screen hero-3d-mesh pb-24 md:pb-8">
      <PortalHeader
        title="Restaurant Ordering Demo · Live Menu & WhatsApp Bill"
        subtitle={
          language === 'hi'
            ? '0% कमीशन डायरेक्ट फूड ऑर्डरिंग डेमो'
            : 'Zero-Commission Direct Food Ordering Demo'
        }
      />

      <div className="max-w-[1100px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        <div className="lg:col-span-7 surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] border-t-4 border-t-amber-500 rounded-card p-4 sm:p-6 space-y-4 card-3d">
          <h2 className="font-display text-xl font-bold flex items-center gap-2">
            <Utensils className="w-5 h-5 text-amber-500" />
            <span>{language === 'hi' ? 'रेस्टोरेंट मेन्यू' : 'Live Cafe & Restaurant Menu'}</span>
          </h2>
          <div className="divide-y divide-slate-200 dark:divide-[#1E3A5F]">
            {menu.map((item) => (
              <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-300">{item.desc}</p>
                  <p className="font-mono text-sm font-bold text-violet-700 dark:text-cyan-300 mt-1">
                    ₹{item.price}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => addItem(item.id)}
                  className="min-h-[40px] px-4 py-2 text-xs font-semibold rounded-control multicolor-btn btn-3d cursor-pointer shrink-0"
                >
                  Add +
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] border-t-4 border-t-emerald-500 rounded-card p-4 sm:p-6 space-y-4 h-fit card-3d">
          <div className="flex items-baseline justify-between">
            <h3 className="font-display text-lg font-bold">Your Food Cart</h3>
            <span className="font-mono text-2xl font-bold multicolor-text">
              ₹{total}
            </span>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-[#1E3A5F]">
            {lines.length === 0 ? (
              <p className="py-4 text-sm text-slate-500">Cart is empty — add items from menu.</p>
            ) : (
              lines.map((m) => (
                <div key={m.id} className="py-2.5 flex items-center justify-between text-sm">
                  <span>
                    {m.name} × {cart[m.id]}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeItem(m.id)}
                    className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>

          <input
            type="text"
            value={tableNote}
            onChange={(e) => setTableNote(e.target.value)}
            placeholder="Table no. or delivery address"
            className="w-full min-h-[42px] px-3 py-2 text-sm bg-slate-50 dark:bg-[#071224] border border-slate-200 dark:border-[#1E3A5F] rounded-control outline-hidden"
          />

          <a
            href={buildWhatsAppHref(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-control bg-[#25D366] text-[#052E16]"
          >
            <span>Order on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   3. CLOTHING E-COMMERCE SAAS PROTOTYPE (#/clothing-saas)
   ========================================================= */
export function ClothingSaasPortal() {
  const { language } = useAgency();
  const [items, setItems] = useState<{ id: number; name: string; price: number; category: string }[]>(() => {
    try {
      const saved = localStorage.getItem('shivay_clothing_saas_v1');
      return saved
        ? JSON.parse(saved)
        : [
            { id: 1, name: 'Men Classic Polo T-Shirt', price: 499, category: 'Men Wear' },
            { id: 2, name: 'Women Floral Designer Kurti', price: 649, category: 'Women Wear' },
            { id: 3, name: 'Slim Stretch Denim Jeans', price: 999, category: 'Men Wear' },
          ];
    } catch {
      return [
        { id: 1, name: 'Men Classic Polo T-Shirt', price: 499, category: 'Men Wear' },
        { id: 2, name: 'Women Floral Designer Kurti', price: 649, category: 'Women Wear' },
      ];
    }
  });
  const [nameInput, setNameInput] = useState('');
  const [priceInput, setPriceInput] = useState('599');
  const [catInput, setCatInput] = useState('Men Wear');

  useEffect(() => {
    try {
      localStorage.setItem('shivay_clothing_saas_v1', JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    setItems((prev) => [
      { id: Date.now(), name: nameInput.trim(), price: Number(priceInput) || 499, category: catInput },
      ...prev,
    ]);
    setNameInput('');
  };

  return (
    <div className="min-h-screen hero-3d-mesh pb-24 md:pb-8">
      <PortalHeader
        title="Clothing E-Commerce SaaS · Inventory Prototype"
        subtitle={
          language === 'hi'
            ? 'कपड़ों के शोरूम के लिए लाइव प्रोडक्ट व स्टॉक मैनेजमेंट प्रोटोटाइप'
            : 'Self-Serve Product & Catalog Manager Prototype'
        }
      />

      <div className="max-w-[1000px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 sm:p-5 rounded-card surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] border-t-4 border-t-cyan-500 card-3d">
            <p className="text-xs text-slate-500 dark:text-slate-300">Total Products</p>
            <p className="font-mono text-3xl font-bold multicolor-text mt-1">
              {items.length}
            </p>
          </div>
          <div className="p-4 sm:p-5 rounded-card surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] border-t-4 border-t-emerald-500 card-3d">
            <p className="text-xs text-slate-500 dark:text-slate-300">Active Categories</p>
            <p className="font-mono text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              {new Set(items.map((i) => i.category)).size}
            </p>
          </div>
          <div className="p-4 sm:p-5 rounded-card surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] border-t-4 border-t-pink-500 card-3d">
            <p className="text-xs text-slate-500 dark:text-slate-300">Avg Catalog Price</p>
            <p className="font-mono text-3xl font-bold text-amber-600 dark:text-amber-400 mt-1">
              ₹{items.length ? Math.round(items.reduce((s, i) => s + i.price, 0) / items.length) : 0}
            </p>
          </div>
        </div>

        <form
          onSubmit={handleAdd}
          className="surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] rounded-card p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-4 gap-3 card-3d"
        >
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="New product name *"
            required
            className="sm:col-span-2 min-h-[44px] px-3.5 py-2 text-sm bg-white/90 dark:bg-[#071224] border border-violet-200 dark:border-[#243B6B] rounded-control outline-hidden"
          />
          <input
            type="number"
            value={priceInput}
            onChange={(e) => setPriceInput(e.target.value)}
            placeholder="Price ₹"
            className="min-h-[44px] px-3.5 py-2 text-sm bg-white/90 dark:bg-[#071224] border border-violet-200 dark:border-[#243B6B] rounded-control outline-hidden"
          />
          <button
            type="submit"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-control multicolor-btn btn-3d cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>+ Add Product</span>
          </button>
          <select
            value={catInput}
            onChange={(e) => setCatInput(e.target.value)}
            className="sm:col-span-2 min-h-[40px] px-3 py-1.5 text-xs bg-white/90 dark:bg-[#071224] border border-violet-200 dark:border-[#243B6B] rounded-control outline-hidden"
          >
            <option>Men Wear</option>
            <option>Women Wear</option>
            <option>Kids Wear</option>
            <option>Cotton Fabric</option>
          </select>
        </form>

        <div className="surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] rounded-card divide-y divide-violet-200/60 dark:divide-[#243B6B] card-3d">
          {items.map((item) => (
            <div key={item.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-sm">{item.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-300">
                  {item.category} · <span className="font-mono font-bold">₹{item.price}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                className="min-h-[36px] px-3 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          ))}
        </div>

        <p className="text-xs text-amber-600 dark:text-amber-300">
          Frontend prototype saved in browser `localStorage` — ready to sync with live database & store checkout.
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   4. BUSINESS AUTOMATION CRM (#/crm)
   ========================================================= */
interface CrmLead {
  id: number;
  name: string;
  phone: string;
  status: 'New' | 'Contacted' | 'Converted';
}

export function AutomationCrmPortal() {
  const { language } = useAgency();
  const [leads, setLeads] = useState<CrmLead[]>(() => {
    try {
      const saved = localStorage.getItem('shivay_crm_demo_v1');
      return saved
        ? (JSON.parse(saved) as CrmLead[])
        : [
            { id: 1, name: 'Kumaon Electronics, Kashipur', phone: '9837011223', status: 'New' },
            { id: 2, name: 'Shree Sai Bakers', phone: '9758044556', status: 'Contacted' },
            { id: 3, name: 'Sharma Fitness Club', phone: '9917088990', status: 'Converted' },
          ];
    } catch {
      return [];
    }
  });
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('shivay_crm_demo_v1', JSON.stringify(leads));
    } catch {
      // ignore
    }
  }, [leads]);

  const addLead = (e: FormEvent) => {
    e.preventDefault();
    if (!leadName.trim()) {
      setError(language === 'hi' ? 'कृपया ग्राहक या बिज़नेस का नाम लिखें।' : 'Please enter customer or business name.');
      return;
    }
    setLeads((prev) => [
      { id: Date.now(), name: leadName.trim(), phone: leadPhone.trim() || '—', status: 'New' },
      ...prev,
    ]);
    setLeadName('');
    setLeadPhone('');
    setError(null);
  };

  const exportCsv = () => {
    if (!leads.length) return;
    const csv = [
      'ID,Name,Phone,Status',
      ...leads.map((l) => [l.id, l.name, l.phone, l.status].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'shivay-crm-leads.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen hero-3d-mesh pb-24 md:pb-8">
      <PortalHeader
        title="Business Automation CRM · Lead Pipeline"
        subtitle={
          language === 'hi'
            ? 'लाइव लीड ट्रैकिंग और स्टेटस कन्वर्जन डैशबोर्ड'
            : 'Lead Management, Pipeline Status & WhatsApp Follow-Up'
        }
        rightAction={
          <button
            type="button"
            onClick={exportCsv}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 border border-white/15 rounded-control btn-3d cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        }
      />

      <div className="max-w-[1000px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
        <div className="grid grid-cols-1 min-[400px]:grid-cols-3 gap-3 sm:gap-4">
          <div className="p-4 sm:p-5 rounded-card surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] border-t-4 border-t-cyan-500 text-center card-3d">
            <p className="text-xs text-slate-500 dark:text-slate-300">Total Leads</p>
            <p className="font-mono text-2xl sm:text-3xl font-bold multicolor-text mt-1">
              {leads.length}
            </p>
          </div>
          <div className="p-4 sm:p-5 rounded-card surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] border-t-4 border-t-amber-500 text-center card-3d">
            <p className="text-xs text-slate-500 dark:text-slate-300">New</p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-amber-600 dark:text-amber-400 mt-1">
              {leads.filter((l) => l.status === 'New').length}
            </p>
          </div>
          <div className="p-4 sm:p-5 rounded-card surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] border-t-4 border-t-emerald-500 text-center card-3d">
            <p className="text-xs text-slate-500 dark:text-slate-300">Converted</p>
            <p className="font-mono text-2xl sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              {leads.filter((l) => l.status === 'Converted').length}
            </p>
          </div>
        </div>

        <form
          onSubmit={addLead}
          className="surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] rounded-card p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-3 card-3d"
        >
          <input
            type="text"
            value={leadName}
            onChange={(e) => setLeadName(e.target.value)}
            placeholder="Customer / Business Name *"
            className="min-h-[44px] px-3.5 py-2 text-sm bg-white/90 dark:bg-[#071224] border border-violet-200 dark:border-[#243B6B] rounded-control outline-hidden"
          />
          <input
            type="tel"
            value={leadPhone}
            onChange={(e) => setLeadPhone(e.target.value)}
            placeholder="Phone Number"
            className="min-h-[44px] px-3.5 py-2 text-sm font-mono bg-white/90 dark:bg-[#071224] border border-violet-200 dark:border-[#243B6B] rounded-control outline-hidden"
          />
          <button
            type="submit"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-control multicolor-btn btn-3d cursor-pointer"
          >
            <Users className="w-4 h-4" />
            <span>+ Add Lead</span>
          </button>
          {error && <p className="sm:col-span-3 text-xs font-semibold text-rose-500">{error}</p>}
        </form>

        <div className="surface-3d-gradient border border-violet-300/60 dark:border-[#243B6B] rounded-card divide-y divide-violet-200/60 dark:divide-[#243B6B] card-3d">
          {leads.map((l) => (
            <div key={l.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-sm">{l.name}</p>
                <p className="font-mono text-xs text-slate-500 dark:text-slate-300">{l.phone}</p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={l.status}
                  onChange={(e) =>
                    setLeads((prev) =>
                      prev.map((row) =>
                        row.id === l.id
                          ? { ...row, status: e.target.value as CrmLead['status'] }
                          : row
                      )
                    )
                  }
                  className="min-h-[38px] px-3 py-1 text-xs font-semibold bg-slate-50 dark:bg-[#071224] border border-slate-200 dark:border-[#1E3A5F] rounded-control outline-hidden"
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Converted">Converted</option>
                </select>
                {l.phone !== '—' && (
                  <a
                    href={buildWhatsAppHref(
                      `Hello ${l.name}, following up from Shivay Growth Studio.`,
                      l.phone.replace(/\D/g, '').length === 10
                        ? `91${l.phone.replace(/\D/g, '')}`
                        : AGENCY_INFO.whatsappNumber
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[38px] inline-flex items-center px-3 text-xs font-semibold rounded-control bg-[#25D366] text-[#052E16]"
                  >
                    WhatsApp
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setLeads((prev) => prev.filter((row) => row.id !== l.id))}
                  aria-label="Delete lead"
                  className="min-h-[38px] px-2 text-rose-600 dark:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
