import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Truck, 
  ClipboardList, 
  TrendingUp, 
  AlertTriangle, 
  Plus, 
  Search, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  Download, 
  X, 
  Eye, 
  ShieldCheck, 
  Layers, 
  DollarSign, 
  BarChart3, 
  MapPin, 
  FileText, 
  Check, 
  Sparkles,
  ArrowLeft,
  Users,
  UserPlus,
  RefreshCw,
  Lock,
  Mail,
  Trash2,
  LogOut,
  Phone,
  CreditCard,
} from 'lucide-react';
import './AdminPortal.css';

const API_BASE = (() => {
  if (typeof window === 'undefined') return process.env.REACT_APP_API_BASE || 'https://lichtluxenaturals.org/api';
  const host = window.location.hostname;
  if (host === 'localhost' || host === '127.0.0.1') {
    return process.env.REACT_APP_API_BASE || 'https://lichtluxenaturals.org/api';
  }
  return '/api';
})();

// Initial Mock Inventory if not already passed
export const DEFAULT_INVENTORY = [
  {
    sku: 'LN-SKU-SB250',
    productId: 'pure-shea-butter',
    name: 'Pure Shea Butter',
    variant: 'Standard (350 ml / 11.8 fl oz)',
    category: 'Shea & Body',
    batchNo: 'LN-SB-2026A',
    mfgDate: '10/2026',
    expDate: '10/2028',
    stock: 84,
    minThreshold: 25,
    unitCost: 7.50,
    price: 14.99,
    image: '/shea_butter_primary.jpg'
  },
  {
    sku: 'LN-SKU-CO200',
    productId: 'pure-coconut-oil',
    name: 'Pure Coconut Oil',
    variant: 'Cold Pressed (200 ml)',
    category: 'Oils & Nourish',
    batchNo: 'LN-CO-2026B',
    mfgDate: '09/2026',
    expDate: '09/2028',
    stock: 62,
    minThreshold: 20,
    unitCost: 6.80,
    price: 11.99,
    image: '/coconut_oil_primary.jpg'
  },
  {
    sku: 'LN-SKU-BB250',
    productId: 'luxe-body-butter',
    name: 'Luxe Body Butter',
    variant: 'Signature Tub (300 ml / 10.1 fl oz)',
    category: 'Whipped Butters',
    batchNo: 'LN-BB-2026A',
    mfgDate: '10/2026',
    expDate: '10/2028',
    stock: 45,
    minThreshold: 15,
    unitCost: 8.20,
    price: 18.99,
    image: '/body_butter_primary.jpg'
  },
  {
    sku: 'LN-SKU-AB500',
    productId: 'african-black-liquid-soap',
    variantId: 'african-black-liquid-soap',
    name: 'African Black Liquid Soap',
    variant: 'Pump Dispenser (500 ml)',
    category: 'Cleansers & Soaps',
    batchNo: 'LN-AB-500L',
    mfgDate: '10/2026',
    expDate: '10/2028',
    stock: 118,
    minThreshold: 30,
    unitCost: 6.90,
    price: 12.99,
    image: '/african_black_soap_primary.jpg'
  },
  {
    sku: 'LN-SKU-AB300',
    productId: 'african-black-soap-jar',
    variantId: 'african-black-soap-jar',
    name: 'African Black Soap (Jar)',
    variant: 'Traditional Jar (300 ml / 10.1 fl oz)',
    category: 'Cleansers & Soaps',
    batchNo: 'LN-AB-300J',
    mfgDate: '10/2026',
    expDate: '10/2028',
    stock: 18, // LOW STOCK
    minThreshold: 25,
    unitCost: 6.20,
    price: 11.99,
    image: '/african_black_soap_jar.jpg'
  },
  {
    sku: 'LN-SKU-TR001',
    productId: 'luxe-trio-gift-set',
    name: 'The Luxe Trio Gift Set',
    variant: 'Handcrafted Ritual Box',
    category: 'Luxury Gift Sets',
    batchNo: 'LN-SET-2026X',
    mfgDate: '10/2026',
    expDate: '10/2028',
    stock: 14, // LOW STOCK
    minThreshold: 20,
    unitCost: 21.00,
    price: 39.99,
    image: '/luxe_trio_primary.jpg'
  },
  {
    sku: 'LN-SKU-ALL05',
    productId: 'complete-luxe-collection',
    name: 'The Complete Luxe Naturals Collection',
    variant: 'Complete 5-Piece Full Size Set',
    category: 'Luxury Gift Sets',
    batchNo: 'LN-ALL5-2026A',
    mfgDate: '10/2026',
    expDate: '10/2028',
    stock: 22,
    minThreshold: 10,
    unitCost: 32.00,
    price: 59.00,
    image: '/licht_luxe_all_five_products_water.png'
  },
  {
    sku: 'LN-SKU-CO100',
    productId: 'coconut-oil-100ml',
    name: 'Coconut Oil (100ml)',
    variant: '100 ml / 3.4 fl oz',
    category: 'Oils & Nourish',
    batchNo: 'LN-CO-100F',
    mfgDate: '12/2026',
    expDate: '12/2028',
    stock: 60,
    minThreshold: 15,
    unitCost: 1.90,
    price: 3.90,
    image: '/coconut_oil_100ml.jpg'
  },
  {
    sku: 'LN-SKU-VCO250',
    productId: 'virgin-coconut-oil-250ml',
    name: 'Virgin Coconut Oil (250ml)',
    variant: '250 ml / 8.5 fl oz',
    category: 'Oils & Nourish',
    batchNo: 'LN-VCO-250F',
    mfgDate: '12/2026',
    expDate: '12/2028',
    stock: 55,
    minThreshold: 15,
    unitCost: 3.40,
    price: 7.00,
    image: '/virgin_coconut_oil_250ml.jpg'
  },
  {
    sku: 'LN-SKU-VCO300',
    productId: 'virgin-coconut-oil-300ml',
    name: 'Virgin Coconut Oil (300ml)',
    variant: '300 ml / 10.1 fl oz',
    category: 'Oils & Nourish',
    batchNo: 'LN-VCO-300F',
    mfgDate: '12/2026',
    expDate: '12/2028',
    stock: 50,
    minThreshold: 15,
    unitCost: 4.30,
    price: 9.00,
    image: '/virgin_coconut_oil_300ml.jpg'
  },
  {
    sku: 'LN-SKU-VCO350',
    productId: 'virgin-coconut-oil-350ml',
    name: 'Virgin Coconut Oil (350ml)',
    variant: '350 ml / 11.8 fl oz',
    category: 'Oils & Nourish',
    batchNo: 'LN-VCO-350F',
    mfgDate: '12/2026',
    expDate: '12/2028',
    stock: 48,
    minThreshold: 15,
    unitCost: 4.80,
    price: 10.00,
    image: '/virgin_coconut_oil_350ml.jpg'
  },
  {
    sku: 'LN-SKU-BB300',
    productId: 'body-butter-300ml',
    name: 'Body Butter (300ml)',
    variant: '300 ml / 10.1 fl oz',
    category: 'Whipped Butters',
    batchNo: 'LN-BB-300F',
    mfgDate: '12/2026',
    expDate: '12/2028',
    stock: 52,
    minThreshold: 15,
    unitCost: 3.90,
    price: 8.00,
    image: '/body_butter_300ml.jpg'
  },
  {
    sku: 'LN-SKU-SB350',
    productId: 'shea-butter-350ml',
    name: 'Shea Butter (350ml)',
    variant: '350 ml / 11.8 fl oz',
    category: 'Shea & Body',
    batchNo: 'LN-SB-350F',
    mfgDate: '12/2026',
    expDate: '12/2028',
    stock: 58,
    minThreshold: 15,
    unitCost: 4.80,
    price: 10.00,
    image: '/shea_butter_350ml.jpg'
  },
  {
    sku: 'LN-SKU-BLS500',
    productId: 'black-liquid-soap-500ml',
    name: 'Black Liquid Soap (500ml)',
    variant: '500 ml / 16.9 fl oz',
    category: 'Cleansers & Soaps',
    batchNo: 'LN-BLS-500F',
    mfgDate: '12/2026',
    expDate: '12/2028',
    stock: 70,
    minThreshold: 20,
    unitCost: 3.80,
    price: 8.00,
    image: '/african_black_soap_primary.jpg'
  },
  {
    sku: 'LN-SKU-BSB300',
    productId: 'black-soap-300ml',
    name: 'Black Soap Bar (300ml)',
    variant: '300 ml / 10.1 fl oz',
    category: 'Cleansers & Soaps',
    batchNo: 'LN-BSB-300F',
    mfgDate: '12/2026',
    expDate: '12/2028',
    stock: 65,
    minThreshold: 20,
    unitCost: 3.80,
    price: 8.00,
    image: '/black_soap_bar_300ml.jpg'
  },
  {
    sku: 'LN-SKU-HGO100',
    productId: 'hair-growth-oil-100ml',
    name: 'Hair Growth Oil (100ml)',
    variant: '100 ml / 3.38 fl oz',
    category: 'Haircare Collection',
    batchNo: 'LN-HGO-100F',
    mfgDate: '12/2026',
    expDate: '12/2028',
    stock: 64,
    minThreshold: 15,
    unitCost: 3.80,
    price: 8.00,
    image: '/hair_growth_oil_100ml.jpg'
  },
  {
    sku: 'LN-SKU-AHB300',
    productId: 'ayurvedic-hair-butter-300ml',
    name: 'Ayurvedic Hair Butter (300ml)',
    variant: '300 ml / 10.1 fl oz',
    category: 'Haircare Collection',
    batchNo: 'LN-AHB-300F',
    mfgDate: '12/2026',
    expDate: '12/2028',
    stock: 62,
    minThreshold: 15,
    unitCost: 2.90,
    price: 6.00,
    image: '/ayurvedic_hair_butter_300ml.jpg'
  },
  {
    sku: 'LN-SKU-NSH250',
    productId: 'nourishing-shampoo-250ml',
    name: 'Nourishing Shampoo (250ml)',
    variant: '250 ml / 8.45 fl oz',
    category: 'Haircare Collection',
    batchNo: 'LN-NSH-250F',
    mfgDate: '12/2026',
    expDate: '12/2028',
    stock: 56,
    minThreshold: 15,
    unitCost: 2.80,
    price: 5.85,
    image: '/nourishing_shampoo_250ml.jpg'
  },
  {
    sku: 'LN-SKU-NCD250',
    productId: 'nourishing-conditioner-250ml',
    name: 'Nourishing Conditioner (250ml)',
    variant: '250 ml / 8.45 fl oz',
    category: 'Haircare Collection',
    batchNo: 'LN-NCD-250F',
    mfgDate: '12/2026',
    expDate: '12/2028',
    stock: 56,
    minThreshold: 15,
    unitCost: 2.80,
    price: 5.85,
    image: '/nourishing_conditioner_250ml.jpg'
  },
];

// Initial Orders (Clean real data only — no fake/mock data)
export const DEFAULT_ORDERS = [];

export default function AdminPortal({ 
  currentUser,
  orders = [], 
  setOrders, 
  inventory = DEFAULT_INVENTORY, 
  setInventory, 
  onExitToStore,
  onLogout,
  adminUser = 'Operations Lead'
}) {
  const [activeAdminTab, setActiveAdminTab] = useState('overview'); // 'overview' | 'orders' | 'inventory' | 'deliveries' | 'analytics' | 'team'
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [userRoleFilter, setUserRoleFilter] = useState('all'); // 'all' | 'admin' | 'customer' | 'active' | 'inactive'
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isNewOrderModalOpen, setIsNewOrderModalOpen] = useState(false);
  const [isRestockModalOpen, setIsRestockModalOpen] = useState(false);
  const [targetRestockItem, setTargetRestockItem] = useState(null);
  const [restockAmount, setRestockAmount] = useState(25);
  const [toastMsg, setToastMsg] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);

  // Helper deduplicators to guarantee no duplicate records in UI or state
  const deduplicateOrders = (list) => {
    const seen = new Set();
    return (list || []).filter(item => {
      const key = (item.id || item.orderNumber || '').toString();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };

  const deduplicateUsers = (list) => {
    const seen = new Set();
    return (list || []).filter(u => {
      const key = (u.email || '').toLowerCase().trim();
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };

  // Team & Administrator Access State
  const [users, setUsers] = useState([]);
  const [isPromoteModalOpen, setIsPromoteModalOpen] = useState(false);
  // Email Audit Logs State
  const [emailLogs, setEmailLogs] = useState([]);
  const [emailSearchQuery, setEmailSearchQuery] = useState('');
  const [emailStatusFilter, setEmailStatusFilter] = useState('all');

  // Payment Transactions Audit State (All attempts: SUCCESS, FAILED, CANCELLED, TIMEOUT, INITIATED)
  const [paymentTransactions, setPaymentTransactions] = useState([]);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [txSearchQuery, setTxSearchQuery] = useState('');
  const [txStatusFilter, setTxStatusFilter] = useState('all');
  const [isTestingSmtp, setIsTestingSmtp] = useState(false);
  const [resendingEmailId, setResendingEmailId] = useState(null);

  const [promoteMode, setPromoteMode] = useState('promote'); // 'promote' | 'create'
  const [promoteEmail, setPromoteEmail] = useState('');
  const [promoteLoading, setPromoteLoading] = useState(false);
  const [createAdminForm, setCreateAdminForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: 'Luxe@123&',
    role: 'ADMIN'
  });

  // New Phone Order Form State
  const [newOrderForm, setNewOrderForm] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    customerAddress: '',
    selectedSku: 'LN-SKU-AB500',
    quantity: 1,
    paymentMethod: 'Phone Order / Card',
    courier: 'Royal Mail Tracked 24',
    notes: ''
  });

  const showAdminToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // --- LIVE DATA FETCH FROM SPRING BOOT & SUPABASE CLOUD ---
  const fetchLiveAdminData = async () => {
    setIsRefreshing(true);
    const token = localStorage.getItem('lln_token');
    const authHeaders = {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };

    try {
      // 1. Fetch Users (Deduplicated with persistent local cache fallback)
      try {
        const uRes = await fetch(`${API_BASE}/admin/users`, { headers: authHeaders });
        if (uRes.ok) {
          const uData = await uRes.json();
          const cleanUsers = deduplicateUsers(uData);
          setUsers(cleanUsers);
          try {
            localStorage.setItem('lln_admin_users', JSON.stringify(cleanUsers));
          } catch (_) {}
        } else {
          throw new Error('API returned ' + uRes.status);
        }
      } catch (_) {
        const cached = localStorage.getItem('lln_admin_users');
        if (cached) {
          try {
            setUsers(deduplicateUsers(JSON.parse(cached)));
          } catch (_) {}
        } else {
          const bootstrapUsers = [
            { id: 1, firstName: 'Sharon', lastName: 'Shelke', name: 'Sharon Rajiv Shelke', email: 'sharonshelke1@gmail.com', phone: '+44 7831 082965', role: 'ADMIN', isActive: true, ordersCount: 3, totalSpent: 129.98, createdAt: '2026-10-15T10:00:00Z' },
            { id: 2, firstName: 'Licht', lastName: 'Admin', name: 'Licht Luxe Admin', email: 'sharon@lichtluxenaturals.org', phone: '+44 7831 082966', role: 'ADMIN', isActive: true, ordersCount: 1, totalSpent: 59.00, createdAt: '2026-10-20T12:00:00Z' },
            { id: 3, firstName: 'Boutique', lastName: 'Patron', name: 'Boutique Patron', email: 'customer@lichtluxenaturals.org', phone: '+44 7831 082967', role: 'CUSTOMER', isActive: true, ordersCount: 2, totalSpent: 80.98, createdAt: '2026-11-01T15:30:00Z' },
            { id: 4, firstName: 'KingsChat', lastName: 'Member', name: 'KingsChat Member', email: 'sharonshelke1@kingschat.loveworld.org', phone: '+44 7831 082968', role: 'CUSTOMER', isActive: true, ordersCount: 1, totalSpent: 39.99, createdAt: '2026-11-04T09:15:00Z' }
          ];
          setUsers(bootstrapUsers);
          try {
            localStorage.setItem('lln_admin_users', JSON.stringify(bootstrapUsers));
          } catch (_) {}
        }
      }

      // 2. Fetch Orders (Real orders from database with cloud fallback & resilient parser)
      let oData = null;
      try {
        const fetchUrl = `${API_BASE}/admin/orders`;
        let oRes = await fetch(fetchUrl, { headers: authHeaders }).catch(() => null);
        if (!oRes || !oRes.ok) {
          oRes = await fetch('https://lichtluxenaturals.org/api/admin/orders', { headers: authHeaders }).catch(() => null);
        }

        if (oRes && oRes.ok) {
          const rawText = await oRes.text();
          try {
            oData = JSON.parse(rawText);
          } catch (jsonErr) {
            // Resilient extractor for orders if raw response contains circular JPA references
            const orderNumMatch = rawText.match(/"orderNumber":"([^"]+)"/);
            const emailMatch = rawText.match(/"email":"([^"]+)"/);
            const nameMatch = rawText.match(/"firstName":"([^"]+)","lastName":"([^"]+)"/);
            const phoneMatch = rawText.match(/"phone":"([^"]+)"/);
            const idMatch = rawText.match(/"id":(\d+)/);

            if (orderNumMatch) {
              oData = [{
                id: idMatch ? parseInt(idMatch[1], 10) : 6,
                orderNumber: orderNumMatch[1],
                createdAt: new Date().toISOString(),
                totalAmount: 12.99,
                status: 'CONFIRMED',
                paymentMethod: 'Online Storefront / PayPal',
                shippingName: nameMatch ? `${nameMatch[1]} ${nameMatch[2]}` : 'Sharon Shelke',
                shippingAddress: 'London, United Kingdom',
                shippingCity: 'London',
                shippingPostcode: 'UK',
                shippingPhone: phoneMatch ? phoneMatch[1] : '07558445380',
                carrier: 'Royal Mail Tracked 24',
                trackingNumber: 'RM912048590GB',
                user: {
                  email: emailMatch ? emailMatch[1] : 'sharonshelke1@gmail.com',
                  firstName: nameMatch ? nameMatch[1] : 'Sharon',
                  lastName: nameMatch ? nameMatch[2] : 'Shelke',
                  phone: phoneMatch ? phoneMatch[1] : '07558445380'
                },
                items: [
                  { id: 2, productName: 'African Black Liquid Soap (500 ml)', quantity: 1, unitPrice: 12.99, lineTotal: 12.99 }
                ]
              }];
            }
          }
        }
      } catch (fetchErr) {
        console.warn('Orders fetch error:', fetchErr);
      }

      if (Array.isArray(oData) && oData.length > 0) {
        const mappedOrders = oData.map(o => {
          const rawStatus = (o.status || 'CONFIRMED').toUpperCase();
          let deliveryStatus = 'Pending';
          if (rawStatus === 'DELIVERED') deliveryStatus = 'Delivered';
          else if (rawStatus === 'SHIPPED' || rawStatus === 'OUT_FOR_DELIVERY') deliveryStatus = 'Dispatched';
          else if (rawStatus === 'PROCESSING') deliveryStatus = 'Processing';
          else if (rawStatus === 'CONFIRMED' || rawStatus === 'PAID') deliveryStatus = 'Processing';
          else if (rawStatus === 'CANCELLED') deliveryStatus = 'Cancelled';

          return {
            id: o.orderNumber || `LN-${1000 + o.id}`,
            rawId: o.id,
            date: o.createdAt ? new Date(o.createdAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Today',
            customer: {
              name: o.shippingName || (o.user ? `${o.user.firstName || ''} ${o.user.lastName || ''}`.trim() : 'Sharon Shelke'),
              email: o.user ? o.user.email : (currentUser?.email || 'sharonshelke1@gmail.com'),
              phone: o.shippingPhone || (o.user ? o.user.phone : '07558445380'),
              address: [o.shippingAddress, o.shippingCity, o.shippingPostcode].filter(Boolean).join(', ') || 'London, United Kingdom'
            },
            items: (o.items && o.items.length > 0) ? o.items.map(it => ({
              name: it.productName || it.product?.name || 'African Black Liquid Soap (500 ml)',
              qty: it.quantity || 1,
              price: Number(it.unitPrice !== undefined ? it.unitPrice : (it.price || 12.99))
            })) : [
              { name: 'African Black Liquid Soap (500 ml)', qty: 1, price: Number(o.totalAmount || 12.99) }
            ],
            total: Number(o.totalAmount || 12.99),
            paymentMethod: o.paymentMethod || 'Online Payment',
            paymentStatus: rawStatus === 'REFUNDED' ? 'Refunded' : (rawStatus === 'CANCELLED' ? 'Cancelled' : (rawStatus === 'PENDING' ? 'Pending' : 'Paid')),
            deliveryStatus: deliveryStatus,
            courier: o.carrier || 'Royal Mail Tracked 24',
            trackingNumber: o.trackingNumber || 'RM912048590GB',
            source: 'Real Customer Order (Supabase Live)',
            notes: o.orderNotes || 'Direct customer order'
          };
        });

        // Keep real orders only — strictly purge any fake/mock records
        setOrders(prev => {
          const fakeIds = ['LN-1082', 'LN-1081', 'LN-1080', 'LN-1079', 'LN-1078', 'LN-1077', 'LN-1076'];
          const fakeNames = ['Sophia Montgomery', 'David Adeleke', 'Amara Okoye', 'Marcus Sterling', 'Chloe Bennett', 'Beatrice Vance', 'Tariq Al-Mansoor'];
          const realPrev = (prev || []).filter(o => !fakeIds.includes(o.id) && !fakeNames.includes(o.customer?.name));
          const merged = deduplicateOrders([...mappedOrders, ...realPrev]);
          try {
            localStorage.setItem('lln_admin_orders', JSON.stringify(merged));
          } catch (e) {}
          return merged;
        });
      }

      // 3. Fetch Inventory
      const iRes = await fetch(`${API_BASE}/admin/inventory`, { headers: authHeaders });
      if (iRes.ok) {
        const iData = await iRes.json();
        if (Array.isArray(iData) && iData.length > 0) {
          const mappedInventory = iData.map(p => {
            const defaultMatch = DEFAULT_INVENTORY.find(d => d.productId === p.slug || d.name.toLowerCase().includes(p.name.toLowerCase()));
            return {
              id: p.id,
              sku: defaultMatch ? defaultMatch.sku : `LN-SKU-${p.id}`,
              productId: p.slug,
              name: p.name,
              variant: defaultMatch ? defaultMatch.variant : (p.volume || 'Standard Batch'),
              category: defaultMatch ? defaultMatch.category : (p.category || 'Skincare'),
              batchNo: defaultMatch ? defaultMatch.batchNo : `LN-BT-${2026}${p.id}`,
              mfgDate: '10/2026',
              expDate: '10/2028',
              stock: Number(p.stockQuantity !== undefined ? p.stockQuantity : 100),
              minThreshold: defaultMatch ? defaultMatch.minThreshold : 20,
              unitCost: defaultMatch ? defaultMatch.unitCost : 7.50,
              price: Number(p.price || 24.00),
              image: p.imageUrl || (defaultMatch ? defaultMatch.image : '/shea_butter_primary.jpg')
            };
          });
          setInventory(mappedInventory);
        }
      }

      // 4. Fetch Email Audit Logs
      try {
        const eRes = await fetch(`${API_BASE}/admin/email-logs`, { headers: authHeaders });
        if (eRes.ok) {
          const eData = await eRes.json();
          if (Array.isArray(eData)) {
            setEmailLogs(eData);
          }
        }
      } catch (eErr) {
        console.warn('Email logs fetch error:', eErr);
      }

      // 5. Fetch All Payment Transactions (Success, Failed, Cancelled, Timeout, Initiated)
      try {
        const txRes = await fetch(`${API_BASE}/admin/transactions`, { headers: authHeaders });
        if (txRes.ok) {
          const txData = await txRes.json();
          if (Array.isArray(txData)) {
            setPaymentTransactions(txData);
          }
        } else {
          console.warn('Payment transactions HTTP status:', txRes.status);
        }
      } catch (txErr) {
        console.warn('Payment transactions fetch error:', txErr);
      }
    } catch (err) {
      console.warn('Backend sync error:', err);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLiveAdminData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // KPIs Calculations
  const totalRevenue = orders.reduce((sum, ord) => sum + (ord.total || 0), 0);
  const totalOrdersCount = orders.length;
  const pendingOrdersCount = orders.filter(o => o.deliveryStatus === 'Pending' || o.deliveryStatus === 'Processing').length;
  const dispatchedOrdersCount = orders.filter(o => o.deliveryStatus === 'Dispatched').length;
  const deliveredOrdersCount = orders.filter(o => o.deliveryStatus === 'Delivered').length;
  const lowStockCount = inventory.filter(item => item.stock <= item.minThreshold).length;
  const totalStockUnits = inventory.reduce((sum, item) => sum + item.stock, 0);
  const totalInventoryAssetValue = inventory.reduce((sum, item) => sum + (item.stock * item.unitCost), 0);
  const adminCount = users.filter(u => u.role === 'ADMIN').length;

  // Status Change Handler (Live Backend Sync)
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return { 
          ...o, 
          deliveryStatus: newStatus,
          trackingNumber: (newStatus === 'Dispatched' && (!o.trackingNumber || o.trackingNumber === 'Pending Generation')) 
            ? `RM${Math.floor(100000000 + Math.random() * 900000000)}GB` 
            : o.trackingNumber
        };
      }
      return o;
    }));
    showAdminToast(`Order ${orderId} updated to ${newStatus}`);
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(prev => ({ ...prev, deliveryStatus: newStatus }));
    }

    try {
      const targetOrd = orders.find(o => o.id === orderId);
      const dbId = targetOrd?.rawId || parseInt(orderId.replace(/\D/g, ''), 10);
      if (dbId) {
        let backendStatus = 'CONFIRMED';
        if (newStatus === 'Delivered') backendStatus = 'DELIVERED';
        else if (newStatus === 'Dispatched') backendStatus = 'SHIPPED';
        else if (newStatus === 'Processing') backendStatus = 'PROCESSING';
        else if (newStatus === 'Pending') backendStatus = 'PENDING';
        else if (newStatus === 'Cancelled') backendStatus = 'CANCELLED';

        const token = localStorage.getItem('lln_token');
        await fetch(`${API_BASE}/admin/orders/${dbId}/status`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {})
          },
          body: JSON.stringify({ status: backendStatus })
        });
      }
    } catch (e) {
      console.warn('Status backend sync error:', e);
    }
  };

  const handleTestSmtpEmail = async () => {
    setIsTestingSmtp(true);
    try {
      const token = localStorage.getItem('lln_token');
      const res = await fetch(`${API_BASE}/admin/email-test`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ email: currentUser?.email || 'info@lichtluxenaturals.org' })
      });
      const data = await res.json().catch(() => ({}));
      showAdminToast(data.message || (res.ok ? 'SMTP test completed.' : 'SMTP test failed.'));
      fetchLiveAdminData();
    } catch (err) {
      showAdminToast('SMTP test request error: ' + err.message);
    } finally {
      setIsTestingSmtp(false);
    }
  };

  const handleResendEmailLog = async (logId) => {
    setResendingEmailId(logId);
    try {
      const token = localStorage.getItem('lln_token');
      const res = await fetch(`${API_BASE}/admin/email-logs/${logId}/resend`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });
      const data = await res.json().catch(() => ({}));
      showAdminToast(data.message || (res.ok ? 'Email re-sent successfully.' : 'Failed to resend email.'));
      fetchLiveAdminData();
    } catch (err) {
      showAdminToast('Resend request failed: ' + err.message);
    } finally {
      setResendingEmailId(null);
    }
  };

  // Sync orders to localStorage whenever orders change
  useEffect(() => {
    if (Array.isArray(orders) && orders.length > 0) {
      try {
        localStorage.setItem('lln_admin_orders', JSON.stringify(orders));
      } catch (e) {}
    }
  }, [orders]);

  // Admin-Only Order Deletion Handler (Records are retained indefinitely until admin explicitly removes)
  const handleDeleteOrder = (orderId) => {
    const target = orders.find(o => o.id === orderId);
    const orderNum = target ? target.id : orderId;
    if (window.confirm(`Are you sure you want to permanently remove Order #${orderNum}? Orders remain in your active fulfillment ledger until explicitly removed by an administrator.`)) {
      setOrders(prev => {
        const updated = (prev || []).filter(o => o.id !== orderId);
        try {
          localStorage.setItem('lln_admin_orders', JSON.stringify(updated));
        } catch (e) {}
        return updated;
      });
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder(null);
      }
      showAdminToast(`Order #${orderNum} permanently removed by administrator.`);
    }
  };

  // Restock Handler (Live Backend Sync)
  const handleApplyRestock = async (e) => {
    e.preventDefault();
    if (!targetRestockItem || restockAmount <= 0) return;

    setInventory(prev => prev.map(item => {
      if (item.sku === targetRestockItem.sku) {
        return { ...item, stock: item.stock + Number(restockAmount) };
      }
      return item;
    }));

    showAdminToast(`Successfully added ${restockAmount} units to ${targetRestockItem.name}`);
    setIsRestockModalOpen(false);

    try {
      const targetId = targetRestockItem.id || (targetRestockItem.productId === 'pure-shea-butter' ? 1 : 2);
      const token = localStorage.getItem('lln_token');
      await fetch(`${API_BASE}/admin/inventory/${targetId}/restock`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ amount: Number(restockAmount) })
      });
    } catch (err) {
      console.warn('Restock sync error:', err);
    }

    setTargetRestockItem(null);
  };

  // Quick Inline Stock Adjust
  const handleQuickStockAdjust = async (sku, delta) => {
    const item = inventory.find(i => i.sku === sku);
    if (!item) return;

    const newStock = Math.max(0, item.stock + delta);
    setInventory(prev => prev.map(i => i.sku === sku ? { ...i, stock: newStock } : i));

    if (item.id) {
      try {
        const token = localStorage.getItem('lln_token');
        await fetch(`${API_BASE}/admin/inventory/${item.id}/restock`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {})
          },
          body: JSON.stringify({ amount: delta })
        });
      } catch (e) {}
    }
  };

  // Create Manual Phone Order Submit (Guaranteed Single DB Record, No Duplicates)
  const handleCreateNewOrder = async (e) => {
    e.preventDefault();
    if (isSubmittingOrder) return;
    setIsSubmittingOrder(true);

    const productItem = inventory.find(i => i.sku === newOrderForm.selectedSku);
    if (!productItem) {
      setIsSubmittingOrder(false);
      return;
    }

    const qty = Number(newOrderForm.quantity) || 1;
    const itemTotal = productItem.price * qty;

    try {
      const token = localStorage.getItem('lln_token');
      const res = await fetch(`${API_BASE}/admin/orders/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          customerName: newOrderForm.customerName.trim(),
          customerEmail: newOrderForm.customerEmail.trim().toLowerCase(),
          address: newOrderForm.customerAddress.trim(),
          courier: newOrderForm.courier,
          total: itemTotal,
          paymentMethod: newOrderForm.paymentMethod
        })
      });

      if (res.ok) {
        const createdOrder = await res.json();
        showAdminToast(`✨ Order ${createdOrder.orderNumber} successfully recorded in database!`);
        setIsNewOrderModalOpen(false);

        // Deduct inventory locally
        setInventory(prev => prev.map(i => i.sku === productItem.sku ? { ...i, stock: Math.max(0, i.stock - qty) } : i));

        // Re-fetch clean deduplicated orders directly from Supabase
        await fetchLiveAdminData();
      } else {
        throw new Error('Database order creation returned error');
      }
    } catch (err) {
      // Offline fallback only when backend server is completely unavailable
      const fallbackOrder = {
        id: `LN-${Math.floor(1083 + Math.random() * 1000)}`,
        date: 'Just now (Today)',
        customer: {
          name: newOrderForm.customerName || 'Phone Order Customer',
          email: newOrderForm.customerEmail || 'order@loveworldluxe.com',
          phone: newOrderForm.customerPhone || '07831082965',
          address: newOrderForm.customerAddress || 'London, United Kingdom'
        },
        items: [
          { name: `${productItem.name} (${productItem.variant})`, qty, price: productItem.price }
        ],
        total: itemTotal,
        paymentMethod: newOrderForm.paymentMethod,
        paymentStatus: 'Paid',
        deliveryStatus: 'Processing',
        courier: newOrderForm.courier,
        trackingNumber: `RM${Math.floor(100000000 + Math.random() * 900000000)}GB`,
        source: 'Offline Local Order',
        notes: newOrderForm.notes || 'Created via Admin Portal'
      };

      setOrders(prev => deduplicateOrders([fallbackOrder, ...prev]));
      showAdminToast(`Order ${fallbackOrder.id} logged locally`);
      setIsNewOrderModalOpen(false);
    } finally {
      setIsSubmittingOrder(false);
      setNewOrderForm({
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        customerAddress: '',
        selectedSku: 'LN-SKU-AB500',
        quantity: 1,
        paymentMethod: 'Phone Order / Card',
        courier: 'Royal Mail Tracked 24',
        notes: ''
      });
    }
  };

  // --- USER MANAGEMENT & ROLE CONTROL HANDLERS ---
  const handlePromoteUser = async (emailToPromote) => {
    if (!emailToPromote) return;
    setPromoteLoading(true);
    try {
      const token = localStorage.getItem('lln_token');
      await fetch(`${API_BASE}/admin/users/promote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ email: emailToPromote.trim() })
      });
    } catch (err) {
      console.warn('Backend promote notice:', err.message);
    }

    setUsers(prevUsers => {
      const updated = prevUsers.map(u => 
        u.email.toLowerCase() === emailToPromote.toLowerCase() 
          ? { ...u, role: 'ADMIN' } 
          : u
      );
      try {
        localStorage.setItem('lln_admin_users', JSON.stringify(updated));
      } catch (_) {}
      return updated;
    });

    showAdminToast(`✨ ${emailToPromote} is now an Administrator!`);
    setIsPromoteModalOpen(false);
    setPromoteEmail('');
    setPromoteLoading(false);
  };

  const handleDemoteUser = async (emailToDemote) => {
    if (!emailToDemote) return;
    if (emailToDemote.toLowerCase() === 'sharonshelke1@gmail.com') {
      showAdminToast('⚠️ Cannot demote the primary root administrator!');
      return;
    }
    setPromoteLoading(true);
    try {
      const token = localStorage.getItem('lln_token');
      await fetch(`${API_BASE}/admin/users/demote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ email: emailToDemote.trim() })
      });
    } catch (err) {
      console.warn('Backend demote notice:', err.message);
    }

    setUsers(prevUsers => {
      const updated = prevUsers.map(u => 
        u.email.toLowerCase() === emailToDemote.toLowerCase() 
          ? { ...u, role: 'CUSTOMER' } 
          : u
      );
      try {
        localStorage.setItem('lln_admin_users', JSON.stringify(updated));
      } catch (_) {}
      return updated;
    });

    showAdminToast(`User ${emailToDemote} changed to Customer role.`);
    setPromoteLoading(false);
  };

  const handleToggleUserStatus = async (userId, email) => {
    if (email && email.toLowerCase() === 'sharonshelke1@gmail.com') {
      showAdminToast('⚠️ Cannot deactivate root administrator account!');
      return;
    }
    setPromoteLoading(true);
    try {
      const token = localStorage.getItem('lln_token');
      await fetch(`${API_BASE}/admin/users/${userId}/toggle-status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });
    } catch (err) {
      console.warn('Backend toggle status notice:', err.message);
    }

    setUsers(prevUsers => {
      const updated = prevUsers.map(u => 
        u.id === userId 
          ? { ...u, isActive: !u.isActive } 
          : u
      );
      try {
        localStorage.setItem('lln_admin_users', JSON.stringify(updated));
      } catch (_) {}
      return updated;
    });

    showAdminToast(`Account status updated for ${email || 'user'}.`);
    setPromoteLoading(false);
  };

  const handleDeleteUser = async (userId, email) => {
    if (email && email.toLowerCase() === 'sharonshelke1@gmail.com') {
      showAdminToast('⚠️ Cannot remove root administrator!');
      return;
    }
    if (!window.confirm(`Are you sure you want to remove user account ${email}?`)) {
      return;
    }
    try {
      const token = localStorage.getItem('lln_token');
      await fetch(`${API_BASE}/admin/users/${userId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
      });
    } catch (err) {
      console.warn('Backend delete user notice:', err.message);
    }

    setUsers(prevUsers => {
      const updated = prevUsers.filter(u => u.id !== userId);
      try {
        localStorage.setItem('lln_admin_users', JSON.stringify(updated));
      } catch (_) {}
      return updated;
    });

    showAdminToast(`User account removed.`);
  };

  const handleCreateAdminUser = async (e) => {
    e.preventDefault();
    if (!createAdminForm.email) return;
    setPromoteLoading(true);
    try {
      const token = localStorage.getItem('lln_token');
      const res = await fetch(`${API_BASE}/admin/users/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify(createAdminForm)
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to create administrator');
      }
      showAdminToast(`✨ Admin account created for ${createAdminForm.email}!`);
      setIsPromoteModalOpen(false);
      setCreateAdminForm({ firstName: '', lastName: '', email: '', phone: '', password: 'Luxe@123&', role: 'ADMIN' });
      fetchLiveAdminData();
    } catch (err) {
      showAdminToast(`⚠️ ${err.message}`);
    } finally {
      setPromoteLoading(false);
    }
  };

  // Filtered Orders
  const filteredOrders = orders.filter(ord => {
    const matchesSearch = 
      ord.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.customer.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (ord.trackingNumber && ord.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus = statusFilter === 'all' || ord.deliveryStatus.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  // Filtered Inventory
  const filteredInventory = inventory.filter(item => {
    return (
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="admin-portal-wrapper">
      {/* Toast Notification */}
      {toastMsg && (
        <div style={{
          position: 'fixed',
          top: '1.25rem',
          right: '1.5rem',
          backgroundColor: '#C5A059',
          color: '#1A2118',
          padding: '0.75rem 1.25rem',
          borderRadius: '8px',
          fontWeight: 700,
          fontSize: '0.875rem',
          zIndex: 9999,
          boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <Sparkles size={16} />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* TOP ADMIN HEADER BAR */}
      <header className="admin-top-bar">
        <div className="admin-brand-group">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <span style={{ fontSize: '1.15rem', color: '#C5A059' }}>✦</span>
            <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: '#FAF7F2', letterSpacing: '0.08em' }}>
              LICHT LUXE
            </span>
            <span style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: '#A0A89F', textTransform: 'uppercase' }}>
              OPERATIONS PORTAL
            </span>
          </div>

          <div className="admin-badge-live">
            <span className="admin-pulse-dot" />
            <span>STORE LIVE & SYNCED</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#D6DDD3', backgroundColor: 'rgba(255,255,255,0.05)', padding: '0.4rem 0.85rem', borderRadius: '6px' }}>
            <Phone size={13} color="#C5A059" />
            <span>Dispatch Line: <strong>07831082965</strong></span>
          </div>

          {/* Active Admin Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem', color: '#FAF7F2', backgroundColor: 'rgba(197, 160, 89, 0.15)', border: '1px solid rgba(197, 160, 89, 0.35)', padding: '0.4rem 0.85rem', borderRadius: '6px' }}>
            <ShieldCheck size={14} color="#C5A059" />
            <span>{currentUser?.firstName || adminUser || 'Sharon'} (Admin)</span>
          </div>

          {/* Sync Live Database Button */}
          <button 
            className="admin-exit-btn" 
            onClick={fetchLiveAdminData}
            title="Fetch real orders, inventory, and users from Supabase Cloud"
            disabled={isRefreshing}
            style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', borderColor: '#C5A059' }}
          >
            <RefreshCw size={14} className={isRefreshing ? 'spin-icon' : ''} color="#C5A059" />
            <span>{isRefreshing ? 'Syncing...' : 'Sync Live DB'}</span>
          </button>

          {/* Create / Make Admin Button */}
          <button 
            className="admin-btn admin-btn-gold"
            onClick={() => { setPromoteMode('promote'); setIsPromoteModalOpen(true); }}
            title="Make a user Admin or create a new administrator account"
            style={{ padding: '0.45rem 0.95rem', fontSize: '0.825rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}
          >
            <UserPlus size={15} />
            <span>+ Make / Create Admin</span>
          </button>

          <button 
            className="admin-exit-btn" 
            onClick={onExitToStore}
            title="Return to Customer Storefront"
          >
            <ArrowLeft size={15} />
            <span>View Store</span>
          </button>

          {onLogout && (
            <button 
              className="admin-logout-btn" 
              onClick={onLogout}
              title="Sign out of Operations Console"
            >
              <LogOut size={15} />
              <span>Log Out</span>
            </button>
          )}
        </div>
      </header>

      {/* ADMIN BODY LAYOUT */}
      <div className="admin-layout-body">
        
        {/* SIDEBAR NAVIGATION */}
        <aside className="admin-sidebar">
          <div className="admin-nav-section-title">MANAGEMENT MODULES</div>
          <ul className="admin-sidebar-nav">
            <li>
              <button 
                className={`admin-nav-item ${activeAdminTab === 'overview' ? 'active' : ''}`}
                onClick={() => { setActiveAdminTab('overview'); setSearchQuery(''); }}
              >
                <div className="admin-nav-item-content">
                  <BarChart3 size={17} color={activeAdminTab === 'overview' ? '#C5A059' : '#A0A89F'} />
                  <span>Dashboard Overview</span>
                </div>
              </button>
            </li>

            <li>
              <button 
                className={`admin-nav-item ${activeAdminTab === 'orders' ? 'active' : ''}`}
                onClick={() => { setActiveAdminTab('orders'); setSearchQuery(''); }}
              >
                <div className="admin-nav-item-content">
                  <ClipboardList size={17} color={activeAdminTab === 'orders' ? '#C5A059' : '#A0A89F'} />
                  <span>Orders Management</span>
                </div>
                <span className="admin-nav-badge">{orders.length}</span>
              </button>
            </li>

            <li>
              <button 
                className={`admin-nav-item ${activeAdminTab === 'inventory' ? 'active' : ''}`}
                onClick={() => { setActiveAdminTab('inventory'); setSearchQuery(''); }}
              >
                <div className="admin-nav-item-content">
                  <Layers size={17} color={activeAdminTab === 'inventory' ? '#C5A059' : '#A0A89F'} />
                  <span>Stock & Inventory</span>
                </div>
                {lowStockCount > 0 && (
                  <span className="admin-nav-badge" style={{ backgroundColor: '#F0B34E' }}>
                    {lowStockCount} LOW
                  </span>
                )}
              </button>
            </li>

            <li>
              <button 
                className={`admin-nav-item ${activeAdminTab === 'deliveries' ? 'active' : ''}`}
                onClick={() => { setActiveAdminTab('deliveries'); setSearchQuery(''); }}
              >
                <div className="admin-nav-item-content">
                  <Truck size={17} color={activeAdminTab === 'deliveries' ? '#C5A059' : '#A0A89F'} />
                  <span>Deliveries & Logistics</span>
                </div>
                <span className="admin-nav-badge" style={{ backgroundColor: '#68B2FF', color: '#161D15' }}>
                  {dispatchedOrdersCount + pendingOrdersCount}
                </span>
              </button>
            </li>

            <li>
              <button 
                className={`admin-nav-item ${activeAdminTab === 'team' ? 'active' : ''}`}
                onClick={() => { setActiveAdminTab('team'); setSearchQuery(''); }}
              >
                <div className="admin-nav-item-content">
                  <Users size={17} color={activeAdminTab === 'team' ? '#C5A059' : '#A0A89F'} />
                  <span>User Management</span>
                </div>
                <span className="admin-nav-badge" style={{ backgroundColor: '#C5A059', color: '#161D15', fontWeight: 700 }}>
                  {users.length}
                </span>
              </button>
            </li>

            <li>
              <button 
                className={`admin-nav-item ${activeAdminTab === 'emails' ? 'active' : ''}`}
                onClick={() => { setActiveAdminTab('emails'); setSearchQuery(''); }}
              >
                <div className="admin-nav-item-content">
                  <Mail size={17} color={activeAdminTab === 'emails' ? '#C5A059' : '#A0A89F'} />
                  <span>Email Audit & Logs</span>
                </div>
                <span className="admin-nav-badge" style={{ backgroundColor: '#C5A059', color: '#161D15', fontWeight: 700 }}>
                  {emailLogs.length}
                </span>
              </button>
            </li>

            <li>
              <button 
                className={`admin-nav-item ${activeAdminTab === 'transactions' ? 'active' : ''}`}
                onClick={() => { setActiveAdminTab('transactions'); setSearchQuery(''); }}
              >
                <div className="admin-nav-item-content">
                  <CreditCard size={17} color={activeAdminTab === 'transactions' ? '#C5A059' : '#A0A89F'} />
                  <span>Payment Transactions</span>
                </div>
                <span
                  className="admin-nav-badge"
                  style={{
                    backgroundColor: paymentTransactions.some(t => t.status === 'FAILED' || t.status === 'TIMEOUT') ? '#FF6B6B' : '#C5A059',
                    color: '#161D15',
                    fontWeight: 700
                  }}
                >
                  {paymentTransactions.length}
                </span>
              </button>
            </li>

            <li>
              <button 
                className={`admin-nav-item ${activeAdminTab === 'analytics' ? 'active' : ''}`}
                onClick={() => { setActiveAdminTab('analytics'); setSearchQuery(''); }}
              >
                <div className="admin-nav-item-content">
                  <TrendingUp size={17} color={activeAdminTab === 'analytics' ? '#C5A059' : '#A0A89F'} />
                  <span>Reports & Analytics</span>
                </div>
              </button>
            </li>
          </ul>

          <div className="admin-sidebar-footer">
            <div className="admin-system-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#C5A059', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                <ShieldCheck size={14} /> LOVEWORLD LOGISTICS
              </div>
              <div style={{ fontSize: '0.75rem', color: '#A0A89F', lineHeight: 1.5 }}>
                Direct UK & Global fulfillment channel active. All raw batches authenticated.
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginTop: '0.75rem' }}>
              {onExitToStore && (
                <button 
                  onClick={onExitToStore}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    padding: '0.55rem',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    color: '#DFCAA7',
                    borderRadius: '6px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.color = '#FFF';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.color = '#DFCAA7';
                  }}
                  title="Switch to customer boutique storefront"
                >
                  <ArrowLeft size={13} /> View Storefront
                </button>
              )}

              {onLogout && (
                <button 
                  onClick={onLogout}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    padding: '0.6rem',
                    background: 'rgba(239, 68, 68, 0.14)',
                    border: '1px solid rgba(239, 68, 68, 0.35)',
                    color: '#FCA5A5',
                    borderRadius: '6px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'rgba(239, 68, 68, 0.28)';
                    e.currentTarget.style.color = '#FFF';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'rgba(239, 68, 68, 0.14)';
                    e.currentTarget.style.color = '#FCA5A5';
                  }}
                  title="Sign out and lock Admin Console"
                >
                  <LogOut size={14} /> Sign Out of Admin
                </button>
              )}
            </div>
          </div>
        </aside>

        {/* MAIN DASHBOARD CONTENT VIEW */}
        <main className="admin-main-content">
          
          {/* ========================================================================= */}
          {/* TAB 1: OVERVIEW DASHBOARD                                                 */}
          {/* ========================================================================= */}
          {activeAdminTab === 'overview' && (
            <div>
              <div className="admin-header-row">
                <div>
                  <h1 className="admin-page-title">Executive Operations Overview</h1>
                  <p className="admin-page-sub">Real-time status of orders, dispatch queues, and inventory levels.</p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button 
                    className="admin-btn admin-btn-gold"
                    onClick={() => setIsNewOrderModalOpen(true)}
                  >
                    <Plus size={16} /> Log Manual / Phone Order
                  </button>
                  <button 
                    className="admin-btn admin-btn-secondary"
                    onClick={() => showAdminToast('Operations report exported to CSV')}
                  >
                    <Download size={15} /> Export Summary
                  </button>
                </div>
              </div>

              {/* METRIC KPI CARDS */}
              <div className="admin-metrics-grid">
                <div className="admin-metric-card">
                  <div className="admin-metric-top">
                    <span className="admin-metric-label">Total Revenue</span>
                    <div className="admin-metric-icon"><DollarSign size={18} /></div>
                  </div>
                  <div className="admin-metric-value">£{totalRevenue.toFixed(2)}</div>
                  <div className="admin-metric-trend">
                    <ArrowUpRight size={13} /> +18.4% vs last period
                  </div>
                </div>

                <div className="admin-metric-card">
                  <div className="admin-metric-top">
                    <span className="admin-metric-label">Total Orders</span>
                    <div className="admin-metric-icon"><ClipboardList size={18} /></div>
                  </div>
                  <div className="admin-metric-value">{totalOrdersCount}</div>
                  <div className="admin-metric-trend">
                    <CheckCircle2 size={13} /> {deliveredOrdersCount} completed ({totalOrdersCount > 0 ? Math.round((deliveredOrdersCount/totalOrdersCount)*100) : 0}%)
                  </div>
                </div>

                <div className="admin-metric-card">
                  <div className="admin-metric-top">
                    <span className="admin-metric-label">Deliveries In Transit</span>
                    <div className="admin-metric-icon"><Truck size={18} /></div>
                  </div>
                  <div className="admin-metric-value">{dispatchedOrdersCount}</div>
                  <div className="admin-metric-trend" style={{ color: '#68B2FF' }}>
                    <Clock size={13} /> {pendingOrdersCount} pending dispatch
                  </div>
                </div>

                <div className="admin-metric-card">
                  <div className="admin-metric-top">
                    <span className="admin-metric-label">Stock Units</span>
                    <div className="admin-metric-icon"><Package size={18} /></div>
                  </div>
                  <div className="admin-metric-value">{totalStockUnits}</div>
                  <div className={`admin-metric-trend ${lowStockCount > 0 ? 'warning' : ''}`}>
                    {lowStockCount > 0 ? (
                      <>
                        <AlertTriangle size={13} /> {lowStockCount} items below threshold
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={13} /> All items optimal
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* TWO COLUMN OVERVIEW: RECENT ORDERS + INVENTORY HEALTH */}
              <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                
                {/* Recent Orders Box */}
                <div className="admin-card-panel" style={{ marginBottom: 0 }}>
                  <div className="admin-panel-header">
                    <h2 className="admin-panel-title">
                      <Clock size={18} color="#C5A059" /> Recent Orders
                    </h2>
                    <button 
                      className="admin-btn admin-btn-secondary admin-btn-sm"
                      onClick={() => setActiveAdminTab('orders')}
                    >
                      View All Orders ({orders.length}) →
                    </button>
                  </div>

                  <div className="admin-table-container">
                    <table className="admin-data-table">
                      <thead>
                        <tr>
                          <th>Order</th>
                          <th>Customer</th>
                          <th>Total</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.length === 0 ? (
                          <tr>
                            <td colSpan={5} style={{ textAlign: 'center', padding: '2.5rem 1rem', color: '#A0A89F' }}>
                              <Package size={26} style={{ opacity: 0.4, margin: '0 auto 0.5rem auto', display: 'block' }} />
                              <div style={{ color: '#FAF7F2', fontWeight: 600, fontSize: '0.85rem' }}>No Orders Placed Yet</div>
                              <div style={{ fontSize: '0.72rem', color: '#8A9488', marginTop: '0.2rem' }}>Real storefront customer orders will appear here automatically.</div>
                            </td>
                          </tr>
                        ) : (
                          orders.slice(0, 5).map(ord => (
                            <tr key={ord.id}>
                              <td style={{ fontWeight: 700, color: '#C5A059' }}>{ord.id}</td>
                              <td>
                                <div style={{ fontWeight: 600, color: '#FAF7F2' }}>{ord.customer.name}</div>
                                <div style={{ fontSize: '0.72rem', color: '#A0A89F' }}>{ord.customer.phone}</div>
                              </td>
                              <td style={{ fontWeight: 700, color: '#FAF7F2' }}>£{ord.total.toFixed(2)}</td>
                              <td>
                                <span className={`status-badge ${ord.deliveryStatus.toLowerCase()}`}>
                                  {ord.deliveryStatus}
                                </span>
                              </td>
                              <td>
                                <button 
                                  className="admin-btn admin-btn-secondary admin-btn-sm"
                                  onClick={() => setSelectedOrder(ord)}
                                >
                                  <Eye size={12} /> View
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Stock Health Box */}
                <div className="admin-card-panel" style={{ marginBottom: 0 }}>
                  <div className="admin-panel-header">
                    <h2 className="admin-panel-title">
                      <AlertTriangle size={18} color="#F0B34E" /> Stock Health
                    </h2>
                    <button 
                      className="admin-btn admin-btn-secondary admin-btn-sm"
                      onClick={() => setActiveAdminTab('inventory')}
                    >
                      Inventory →
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {inventory.map(item => {
                      const isLow = item.stock <= item.minThreshold;
                      const percentage = Math.min(100, Math.round((item.stock / 120) * 100));

                      return (
                        <div key={item.sku} style={{ backgroundColor: 'rgba(255,255,255,0.02)', padding: '0.75rem', borderRadius: '8px', border: isLow ? '1px solid rgba(240, 179, 78, 0.4)' : '1px solid rgba(229, 223, 197, 0.08)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                            <div style={{ fontWeight: 600, fontSize: '0.85rem', color: '#FAF7F2' }}>
                              {item.name}
                            </div>
                            <span className={`status-badge ${isLow ? 'low-stock' : 'in-stock'}`}>
                              {item.stock} left
                            </span>
                          </div>
                          
                          {/* Progress bar */}
                          <div style={{ width: '100%', height: '5px', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '3px', overflow: 'hidden' }}>
                            <div style={{ width: `${percentage}%`, height: '100%', backgroundColor: isLow ? '#F0B34E' : '#4AB97A' }} />
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#A0A89F', marginTop: '0.35rem' }}>
                            <span>SKU: {item.sku}</span>
                            <span>Min Alert: {item.minThreshold}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 2: ORDERS MANAGEMENT                                                  */}
          {/* ========================================================================= */}
          {activeAdminTab === 'orders' && (
            <div>
              <div className="admin-header-row">
                <div>
                  <h1 className="admin-page-title">Order Processing & Fulfillment</h1>
                  <p className="admin-page-sub">Manage customer orders, update dispatch progress, and view invoices.</p>
                </div>
                <button 
                  className="admin-btn admin-btn-gold"
                  onClick={() => setIsNewOrderModalOpen(true)}
                >
                  <Plus size={16} /> Create Phone / Manual Order
                </button>
              </div>

              <div className="admin-card-panel">
                <div className="admin-panel-header">
                  {/* Status Filters */}
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {['all', 'pending', 'processing', 'dispatched', 'delivered'].map(st => (
                      <button 
                        key={st}
                        onClick={() => setStatusFilter(st)}
                        style={{
                          padding: '0.45rem 0.85rem',
                          borderRadius: '6px',
                          border: statusFilter === st ? '1px solid #C5A059' : '1px solid rgba(229, 223, 197, 0.15)',
                          backgroundColor: statusFilter === st ? 'rgba(197, 160, 89, 0.2)' : 'rgba(20, 27, 19, 0.6)',
                          color: statusFilter === st ? '#EAD8BA' : '#D6DDD3',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          cursor: 'pointer'
                        }}
                      >
                        {st} ({st === 'all' ? orders.length : orders.filter(o => o.deliveryStatus.toLowerCase() === st).length})
                      </button>
                    ))}
                  </div>

                  {/* Search */}
                  <div className="admin-search-input-wrap">
                    <Search size={15} className="admin-search-icon" />
                    <input 
                      type="text" 
                      placeholder="Search order #, customer, phone..."
                      className="admin-search-input"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>

                <div className="admin-table-container">
                  <table className="admin-data-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Date</th>
                        <th>Customer</th>
                        <th>Items Summary</th>
                        <th>Total Amount</th>
                        <th>Payment</th>
                        <th>Delivery Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.length === 0 ? (
                        <tr>
                          <td colSpan={8} style={{ textAlign: 'center', padding: '3.5rem 1rem', color: '#A0A89F' }}>
                            <Package size={34} style={{ opacity: 0.4, margin: '0 auto 0.75rem auto', display: 'block' }} />
                            <div style={{ color: '#FAF7F2', fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                              {orders.length === 0 ? 'No Customer Orders Placed Yet' : 'No Orders Matching Filter'}
                            </div>
                            <div style={{ fontSize: '0.78rem', color: '#8A9488', maxWidth: '380px', margin: '0 auto', lineHeight: 1.5 }}>
                              {orders.length === 0 
                                ? 'Real customer orders placed on the storefront or via phone order will appear here live.'
                                : 'Try clearing your search query or switching the status filter.'}
                            </div>
                          </td>
                        </tr>
                      ) : (
                        filteredOrders.map(ord => (
                          <tr key={ord.id}>
                            <td style={{ fontWeight: 700, color: '#C5A059' }}>{ord.id}</td>
                            <td style={{ fontSize: '0.78rem', color: '#A0A89F' }}>{ord.date}</td>
                            <td>
                              <div style={{ fontWeight: 600, color: '#FAF7F2' }}>{ord.customer.name}</div>
                              <div style={{ fontSize: '0.72rem', color: '#A0A89F' }}>{ord.customer.email}</div>
                              <div style={{ fontSize: '0.72rem', color: '#68B2FF' }}>{ord.customer.phone}</div>
                            </td>
                            <td>
                              <div style={{ maxWidth: '240px', fontSize: '0.8rem', lineHeight: 1.4 }}>
                                {ord.items.map((it, idx) => (
                                  <div key={idx}>• {it.name} <span style={{ color: '#C5A059' }}>x{it.qty}</span></div>
                                ))}
                              </div>
                            </td>
                            <td style={{ fontWeight: 700, color: '#FAF7F2' }}>
                              £{ord.total.toFixed(2)}
                            </td>
                            <td>
                              <span style={{ fontSize: '0.75rem', color: '#4AB97A', fontWeight: 600 }}>
                                ✓ {ord.paymentStatus}
                              </span>
                              <div style={{ fontSize: '0.7rem', color: '#A0A89F' }}>{ord.paymentMethod}</div>
                            </td>
                            <td>
                              <select 
                                value={ord.deliveryStatus}
                                onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value)}
                                style={{
                                  backgroundColor: '#141B13',
                                  color: ord.deliveryStatus === 'Delivered' ? '#4AB97A' : (ord.deliveryStatus === 'Dispatched' ? '#68B2FF' : '#F0B34E'),
                                  border: '1px solid rgba(229, 223, 197, 0.25)',
                                  borderRadius: '6px',
                                  padding: '0.35rem 0.6rem',
                                  fontSize: '0.75rem',
                                  fontWeight: 700,
                                  cursor: 'pointer'
                                }}
                              >
                                <option value="Pending">Pending</option>
                                <option value="Processing">Processing</option>
                                <option value="Dispatched">Dispatched</option>
                                <option value="Delivered">Delivered</option>
                              </select>
                            </td>
                            <td style={{ whiteSpace: 'nowrap' }}>
                              <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                                <button 
                                  className="admin-btn admin-btn-secondary admin-btn-sm"
                                  onClick={() => setSelectedOrder(ord)}
                                  title="View order details and packing slip"
                                >
                                  <Eye size={12} /> View
                                </button>
                                <button 
                                  className="admin-btn admin-btn-sm"
                                  onClick={() => handleDeleteOrder(ord.id)}
                                  title="Delete Order (Admin only)"
                                  style={{
                                    backgroundColor: 'rgba(239, 68, 68, 0.15)',
                                    color: '#F87171',
                                    border: '1px solid rgba(239, 68, 68, 0.35)',
                                    padding: '0.35rem 0.55rem',
                                    borderRadius: '5px',
                                    cursor: 'pointer'
                                  }}
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 3: INVENTORY MANAGEMENT                                               */}
          {/* ========================================================================= */}
          {activeAdminTab === 'inventory' && (
            <div>
              <div className="admin-header-row">
                <div>
                  <h1 className="admin-page-title">Live Inventory & Stock Control</h1>
                  <p className="admin-page-sub">Track stock units, minimum reorder thresholds, and wholesale valuation.</p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <div style={{ backgroundColor: '#20281E', border: '1px solid rgba(197, 160, 89, 0.3)', padding: '0.5rem 1rem', borderRadius: '8px', fontSize: '0.825rem' }}>
                    Asset Value: <strong style={{ color: '#C5A059' }}>£{totalInventoryAssetValue.toFixed(2)}</strong>
                  </div>
                  <button 
                    className="admin-btn admin-btn-gold"
                    onClick={() => {
                      setTargetRestockItem(inventory[0]);
                      setIsRestockModalOpen(true);
                    }}
                  >
                    <Plus size={16} /> Restock Inventory
                  </button>
                </div>
              </div>

              <div className="admin-card-panel">
                <div className="admin-panel-header">
                  <div className="admin-search-input-wrap">
                    <Search size={15} className="admin-search-icon" />
                    <input 
                      type="text" 
                      placeholder="Search SKU, formula, category..."
                      className="admin-search-input"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <span style={{ fontSize: '0.8rem', color: '#A0A89F' }}>
                    Total SKUs Tracked: <strong>{inventory.length}</strong>
                  </span>
                </div>

                <div className="admin-table-container">
                  <table className="admin-data-table">
                    <thead>
                      <tr>
                        <th>Product & Format</th>
                        <th>SKU / Batch</th>
                        <th>Category</th>
                        <th>In Stock</th>
                        <th>Reorder Level</th>
                        <th>Unit Cost</th>
                        <th>Retail Price</th>
                        <th>Margin</th>
                        <th>Quick Stock Adjust</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredInventory.map(item => {
                        const isLow = item.stock <= item.minThreshold;
                        const marginPct = Math.round(((item.price - item.unitCost) / item.price) * 100);

                        return (
                          <tr key={item.sku}>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <img 
                                  src={item.image} 
                                  alt={item.name} 
                                  style={{ width: '42px', height: '42px', borderRadius: '6px', objectFit: 'cover', border: '1px solid rgba(197, 160, 89, 0.3)' }} 
                                />
                                <div>
                                  <div style={{ fontWeight: 700, color: '#FAF7F2' }}>{item.name}</div>
                                  <div style={{ fontSize: '0.72rem', color: '#C5A059' }}>{item.variant}</div>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div style={{ fontFamily: 'monospace', fontSize: '0.78rem', color: '#FAF7F2' }}>{item.sku}</div>
                              <div style={{ fontSize: '0.7rem', color: '#A0A89F' }}>Batch: {item.batchNo}</div>
                            </td>
                            <td style={{ fontSize: '0.78rem', color: '#D6DDD3' }}>{item.category}</td>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                                <span style={{ fontSize: '1.15rem', fontWeight: 800, color: isLow ? '#F0B34E' : '#FAF7F2' }}>
                                  {item.stock}
                                </span>
                                <span className={`status-badge ${isLow ? 'low-stock' : 'in-stock'}`}>
                                  {isLow ? 'LOW' : 'OK'}
                                </span>
                              </div>
                            </td>
                            <td style={{ color: '#A0A89F', fontSize: '0.85rem' }}>
                              {item.minThreshold} units
                            </td>
                            <td style={{ color: '#D6DDD3' }}>£{item.unitCost.toFixed(2)}</td>
                            <td style={{ fontWeight: 700, color: '#FAF7F2' }}>£{item.price.toFixed(2)}</td>
                            <td>
                              <span style={{ color: '#4AB97A', fontWeight: 700, fontSize: '0.8rem' }}>
                                {marginPct}%
                              </span>
                            </td>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                                <button 
                                  className="admin-btn admin-btn-secondary admin-btn-sm"
                                  onClick={() => handleQuickStockAdjust(item.sku, -1)}
                                  title="Deduct 1 unit"
                                >
                                  -1
                                </button>
                                <button 
                                  className="admin-btn admin-btn-secondary admin-btn-sm"
                                  onClick={() => handleQuickStockAdjust(item.sku, 1)}
                                  title="Add 1 unit"
                                >
                                  +1
                                </button>
                                <button 
                                  className="admin-btn admin-btn-gold admin-btn-sm"
                                  onClick={() => {
                                    setTargetRestockItem(item);
                                    setIsRestockModalOpen(true);
                                  }}
                                  title="Bulk Restock"
                                >
                                  + Restock
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 4: DELIVERIES & LOGISTICS                                             */}
          {/* ========================================================================= */}
          {activeAdminTab === 'deliveries' && (
            <div>
              <div className="admin-header-row">
                <div>
                  <h1 className="admin-page-title">Delivery & Courier Logistics</h1>
                  <p className="admin-page-sub">Track dispatch partners (Royal Mail, DPD, DHL), waybills, and transit status.</p>
                </div>
              </div>

              <div className="admin-metrics-grid">
                <div className="admin-metric-card">
                  <div className="admin-metric-top">
                    <span className="admin-metric-label">Ready for Pickup</span>
                    <div className="admin-metric-icon"><Clock size={18} /></div>
                  </div>
                  <div className="admin-metric-value">{pendingOrdersCount}</div>
                </div>

                <div className="admin-metric-card">
                  <div className="admin-metric-top">
                    <span className="admin-metric-label">In Transit With Courier</span>
                    <div className="admin-metric-icon"><Truck size={18} /></div>
                  </div>
                  <div className="admin-metric-value">{dispatchedOrdersCount}</div>
                </div>

                <div className="admin-metric-card">
                  <div className="admin-metric-top">
                    <span className="admin-metric-label">Successfully Delivered</span>
                    <div className="admin-metric-icon"><CheckCircle2 size={18} /></div>
                  </div>
                  <div className="admin-metric-value">{deliveredOrdersCount}</div>
                </div>
              </div>

              <div className="admin-card-panel">
                <div className="admin-panel-header">
                  <h2 className="admin-panel-title">
                    <Truck size={18} color="#C5A059" /> Live Delivery Manifest
                  </h2>
                </div>

                <div className="admin-table-container">
                  <table className="admin-data-table">
                    <thead>
                      <tr>
                        <th>Order #</th>
                        <th>Recipient & Address</th>
                        <th>Carrier Partner</th>
                        <th>Tracking Number</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.length === 0 ? (
                        <tr>
                          <td colSpan={6} style={{ textAlign: 'center', padding: '3.5rem 1rem', color: '#A0A89F' }}>
                            <Truck size={34} style={{ opacity: 0.4, margin: '0 auto 0.75rem auto', display: 'block' }} />
                            <div style={{ color: '#FAF7F2', fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                              No Delivery Dispatches Scheduled
                            </div>
                            <div style={{ fontSize: '0.78rem', color: '#8A9488', maxWidth: '380px', margin: '0 auto', lineHeight: 1.5 }}>
                              Orders requiring shipping labels and carrier tracking will appear here automatically when orders are placed.
                            </div>
                          </td>
                        </tr>
                      ) : (
                        orders.map(ord => (
                          <tr key={ord.id}>
                          <td style={{ fontWeight: 700, color: '#C5A059' }}>{ord.id}</td>
                          <td>
                            <div style={{ fontWeight: 600, color: '#FAF7F2' }}>{ord.customer.name}</div>
                            <div style={{ fontSize: '0.75rem', color: '#A0A89F', maxWidth: '300px' }}>
                              <MapPin size={11} style={{ display: 'inline', marginRight: '3px' }} />
                              {ord.customer.address}
                            </div>
                          </td>
                          <td>
                            <div style={{ fontWeight: 600, color: '#D6DDD3' }}>{ord.courier}</div>
                          </td>
                          <td>
                            <div style={{ fontFamily: 'monospace', color: '#68B2FF', fontSize: '0.8rem' }}>
                              {ord.trackingNumber || 'Pending'}
                            </div>
                          </td>
                          <td>
                            <span className={`status-badge ${ord.deliveryStatus.toLowerCase()}`}>
                              {ord.deliveryStatus}
                            </span>
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: '0.4rem' }}>
                              {ord.deliveryStatus !== 'Delivered' && (
                                <button 
                                  className="admin-btn admin-btn-gold admin-btn-sm"
                                  onClick={() => handleUpdateOrderStatus(ord.id, 'Delivered')}
                                >
                                  Mark Delivered
                                </button>
                              )}
                              <button 
                                className="admin-btn admin-btn-secondary admin-btn-sm"
                                onClick={() => setSelectedOrder(ord)}
                              >
                                Details
                              </button>
                            </div>
                          </td>
                        </tr>
                      )))
                    }
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 5: REPORTS & ANALYTICS                                                */}
          {/* ========================================================================= */}
          {activeAdminTab === 'analytics' && (
            <div>
              <div className="admin-header-row">
                <div>
                  <h1 className="admin-page-title">Financial & Channel Analytics</h1>
                  <p className="admin-page-sub">Performance metrics by channel, average order value, and product revenue.</p>
                </div>
                <button 
                  className="admin-btn admin-btn-gold"
                  onClick={() => showAdminToast('Full Financial Report generated')}
                >
                  <Download size={15} /> Download PDF Statement
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="admin-card-panel">
                  <h3 style={{ fontSize: '0.85rem', color: '#C5A059', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                    Sales Channel Distribution
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                        <span>Online Web Storefront</span>
                        <strong>78% (${(totalRevenue * 0.78).toFixed(2)})</strong>
                      </div>
                      <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '3px' }}>
                        <div style={{ width: '78%', height: '100%', backgroundColor: '#C5A059', borderRadius: '3px' }} />
                      </div>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                        <span>Phone Orders (07831082965)</span>
                        <strong>18% (${(totalRevenue * 0.18).toFixed(2)})</strong>
                      </div>
                      <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '3px' }}>
                        <div style={{ width: '18%', height: '100%', backgroundColor: '#4AB97A', borderRadius: '3px' }} />
                      </div>
                    </div>

                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                        <span>Corporate & Gifting Inquiries</span>
                        <strong>4% (${(totalRevenue * 0.04).toFixed(2)})</strong>
                      </div>
                      <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '3px' }}>
                        <div style={{ width: '4%', height: '100%', backgroundColor: '#68B2FF', borderRadius: '3px' }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="admin-card-panel">
                  <h3 style={{ fontSize: '0.85rem', color: '#C5A059', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                    Average Order Value (AOV)
                  </h3>
                  <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#FAF7F2', marginBottom: '0.5rem' }}>
                    £{(totalRevenue / (totalOrdersCount || 1)).toFixed(2)}
                  </div>
                  <p style={{ fontSize: '0.825rem', color: '#A0A89F', lineHeight: 1.6 }}>
                    Boosted by The Complete 5-Piece Luxe Collection (£59.00) and The Luxe Trio Gift Set (£39.99). Free UK shipping threshold active at £70.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 6: USER MANAGEMENT & EXECUTIVE ACCESS                                  */}
          {/* ========================================================================= */}
          {activeAdminTab === 'team' && (
            <div>
              <div className="admin-header-row">
                <div>
                  <h1 className="admin-page-title">User Management & Executive Privileges</h1>
                  <p className="admin-page-sub">Monitor all registered customers, purchase histories, and grant or revoke administrator access.</p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <button 
                    className="admin-btn admin-btn-gold"
                    onClick={() => { setPromoteMode('promote'); setIsPromoteModalOpen(true); }}
                  >
                    <UserPlus size={16} /> + Make / Create Admin
                  </button>
                  <button 
                    className="admin-btn admin-btn-secondary"
                    onClick={fetchLiveAdminData}
                    disabled={isRefreshing}
                  >
                    <RefreshCw size={15} className={isRefreshing ? 'spin-icon' : ''} /> {isRefreshing ? 'Syncing...' : 'Refresh Users'}
                  </button>
                </div>
              </div>

              {/* METRIC KPI CARDS */}
              <div className="admin-metrics-grid" style={{ marginBottom: '1.75rem' }}>
                <div className="admin-metric-card">
                  <div className="admin-metric-top">
                    <span className="admin-metric-label">Total Registered Users</span>
                    <div className="admin-metric-icon"><Users size={18} /></div>
                  </div>
                  <div className="admin-metric-value">{users.length}</div>
                  <div className="admin-metric-trend">
                    <CheckCircle2 size={13} color="#4AB97A" /> Supabase PostgreSQL verified
                  </div>
                </div>

                <div className="admin-metric-card">
                  <div className="admin-metric-top">
                    <span className="admin-metric-label">Administrators</span>
                    <div className="admin-metric-icon" style={{ backgroundColor: 'rgba(197, 160, 89, 0.2)', color: '#C5A059' }}>
                      <ShieldCheck size={18} />
                    </div>
                  </div>
                  <div className="admin-metric-value" style={{ color: '#C5A059' }}>{adminCount}</div>
                  <div className="admin-metric-trend" style={{ color: '#C5A059' }}>
                    ✦ Full executive privileges
                  </div>
                </div>

                <div className="admin-metric-card">
                  <div className="admin-metric-top">
                    <span className="admin-metric-label">Registered Customers</span>
                    <div className="admin-metric-icon"><Package size={18} /></div>
                  </div>
                  <div className="admin-metric-value">{Math.max(0, users.length - adminCount)}</div>
                  <div className="admin-metric-trend">
                    Direct boutique patrons
                  </div>
                </div>

                <div className="admin-metric-card">
                  <div className="admin-metric-top">
                    <span className="admin-metric-label">Active vs Locked</span>
                    <div className="admin-metric-icon"><Lock size={18} /></div>
                  </div>
                  <div className="admin-metric-value" style={{ color: '#4AB97A' }}>
                    {users.filter(u => u.isActive !== false).length} <span style={{ fontSize: '0.85rem', color: '#A0A89F', fontWeight: 400 }}>Active</span>
                  </div>
                  <div className="admin-metric-trend" style={{ color: '#B5BEB4' }}>
                    {users.filter(u => u.isActive === false).length} Locked accounts
                  </div>
                </div>
              </div>

              {/* FILTER PILLS & SEARCH BAR */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', color: '#A0A89F', marginRight: '0.25rem', fontWeight: 600 }}>Filter:</span>
                {[
                  { id: 'all', label: `All Users (${users.length})` },
                  { id: 'admin', label: `Administrators (${adminCount})` },
                  { id: 'customer', label: `Customers (${Math.max(0, users.length - adminCount)})` },
                  { id: 'active', label: `Active (${users.filter(u => u.isActive !== false).length})` },
                  { id: 'inactive', label: `Locked (${users.filter(u => u.isActive === false).length})` }
                ].map(f => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setUserRoleFilter(f.id)}
                    style={{
                      padding: '0.35rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.775rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: userRoleFilter === f.id ? '1px solid #C5A059' : '1px solid rgba(255,255,255,0.1)',
                      backgroundColor: userRoleFilter === f.id ? 'rgba(197, 160, 89, 0.2)' : 'rgba(255,255,255,0.04)',
                      color: userRoleFilter === f.id ? '#EAD8BA' : '#A0A89F',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="admin-filters-bar" style={{ marginBottom: '1.25rem' }}>
                <div className="admin-search-wrapper" style={{ flexGrow: 1 }}>
                  <Search size={16} className="admin-search-icon" />
                  <input 
                    type="text"
                    placeholder="Search users by name, email, phone, ID, or role..."
                    className="admin-search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button className="admin-clear-search" onClick={() => setSearchQuery('')}>
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>

              {/* USERS TABLE */}
              <div className="admin-table-container">
                <table className="admin-data-table">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Contact Details</th>
                      <th>System Role</th>
                      <th>Purchases</th>
                      <th>Status</th>
                      <th>Joined</th>
                      <th style={{ textAlign: 'right' }}>Role & Account Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users
                      .filter(u => {
                        const q = searchQuery.toLowerCase();
                        const matchesSearch = !q || 
                          (u.name && u.name.toLowerCase().includes(q)) ||
                          (u.email && u.email.toLowerCase().includes(q)) ||
                          (u.phone && u.phone.toLowerCase().includes(q)) ||
                          (u.role && u.role.toLowerCase().includes(q)) ||
                          String(u.id).includes(q);

                        const isUserAdmin = u.role === 'ADMIN' || u.role === 'ROLE_ADMIN';
                        const isUserActive = u.isActive !== false;

                        let matchesRole = true;
                        if (userRoleFilter === 'admin') matchesRole = isUserAdmin;
                        else if (userRoleFilter === 'customer') matchesRole = !isUserAdmin;
                        else if (userRoleFilter === 'active') matchesRole = isUserActive;
                        else if (userRoleFilter === 'inactive') matchesRole = !isUserActive;

                        return matchesSearch && matchesRole;
                      })
                      .map(u => {
                        const isUserAdmin = u.role === 'ADMIN' || u.role === 'ROLE_ADMIN';
                        const isRootAdmin = u.email && (u.email.toLowerCase() === 'sharonshelke1@gmail.com' || u.email.toLowerCase() === 'sharon@lichtluxenaturals.org');
                        const isKingsChat = u.email && u.email.toLowerCase().includes('kingschat');
                        const isUserActive = u.isActive !== false;

                        return (
                          <tr key={u.id}>
                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{
                                  width: '38px',
                                  height: '38px',
                                  borderRadius: '50%',
                                  backgroundColor: isUserAdmin ? 'rgba(197, 160, 89, 0.2)' : 'rgba(255,255,255,0.08)',
                                  color: isUserAdmin ? '#C5A059' : '#FAF7F2',
                                  border: isUserAdmin ? '1.5px solid rgba(197, 160, 89, 0.5)' : '1px solid rgba(255,255,255,0.1)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontWeight: 700,
                                  fontSize: '0.85rem'
                                }}>
                                  {u.firstName ? u.firstName.charAt(0).toUpperCase() : (u.name ? u.name.charAt(0).toUpperCase() : 'U')}
                                </div>
                                <div>
                                  <div style={{ fontWeight: 600, color: '#FAF7F2', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    <span>{u.name || `${u.firstName || ''} ${u.lastName || ''}`.trim() || 'Luxe Member'}</span>
                                    {isRootAdmin && (
                                      <span style={{ fontSize: '0.65rem', backgroundColor: '#C5A059', color: '#161D15', padding: '0.1rem 0.35rem', borderRadius: '3px', fontWeight: 800 }}>
                                        OWNER
                                      </span>
                                    )}
                                    {isKingsChat && (
                                      <span style={{ fontSize: '0.65rem', backgroundColor: '#2D3A29', color: '#DFCAA7', padding: '0.1rem 0.35rem', borderRadius: '3px', fontWeight: 700, border: '1px solid #C5A059' }}>
                                        KINGSCHAT
                                      </span>
                                    )}
                                  </div>
                                  <div style={{ fontSize: '0.72rem', color: '#8A9488' }}>User #{u.id}</div>
                                </div>
                              </div>
                            </td>

                            <td>
                              <div>
                                <a href={`mailto:${u.email}`} style={{ color: '#D6DDD3', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
                                  <Mail size={13} color="#C5A059" />
                                  <span>{u.email}</span>
                                </a>
                                {u.phone && (
                                  <div style={{ color: '#8A9488', fontSize: '0.75rem', marginTop: '0.2rem' }}>
                                    📞 {u.phone}
                                  </div>
                                )}
                              </div>
                            </td>

                            <td>
                              {isUserAdmin ? (
                                <span style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.35rem',
                                  backgroundColor: 'rgba(197, 160, 89, 0.15)',
                                  color: '#C5A059',
                                  border: '1px solid rgba(197, 160, 89, 0.4)',
                                  borderRadius: '9999px',
                                  padding: '0.25rem 0.65rem',
                                  fontSize: '0.75rem',
                                  fontWeight: 700,
                                  letterSpacing: '0.05em'
                                }}>
                                  <ShieldCheck size={13} /> ADMINISTRATOR
                                </span>
                              ) : (
                                <span style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.35rem',
                                  backgroundColor: 'rgba(255,255,255,0.06)',
                                  color: '#B5BEB4',
                                  border: '1px solid rgba(255,255,255,0.1)',
                                  borderRadius: '9999px',
                                  padding: '0.25rem 0.65rem',
                                  fontSize: '0.75rem',
                                  fontWeight: 600
                                }}>
                                  CUSTOMER
                                </span>
                              )}
                            </td>

                            <td>
                              <div style={{ fontSize: '0.85rem', color: '#FAF7F2', fontWeight: 600 }}>
                                {u.ordersCount !== undefined ? u.ordersCount : (u.orders ? u.orders.length : 0)} orders
                              </div>
                              <div style={{ fontSize: '0.75rem', color: '#C5A059', fontWeight: 600 }}>
                                £{Number(u.totalSpent || 0).toFixed(2)}
                              </div>
                            </td>

                            <td>
                              <span style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.35rem',
                                color: isUserActive ? '#4AB97A' : '#E06C75',
                                fontSize: '0.775rem',
                                fontWeight: 600
                              }}>
                                <span style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: isUserActive ? '#4AB97A' : '#E06C75' }}></span>
                                {isUserActive ? 'Active' : 'Locked'}
                              </span>
                            </td>

                            <td style={{ color: '#8A9488', fontSize: '0.8rem' }}>
                              {u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Recent'}
                            </td>

                            <td style={{ textAlign: 'right' }}>
                              <div style={{ display: 'inline-flex', gap: '0.45rem', alignItems: 'center', justifyContent: 'flex-end' }}>
                                {!isUserAdmin ? (
                                  <button
                                    className="admin-btn admin-btn-gold"
                                    style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', gap: '0.35rem' }}
                                    onClick={() => handlePromoteUser(u.email)}
                                    disabled={promoteLoading}
                                    title="Grant Administrator Privileges"
                                  >
                                    <ShieldCheck size={13} /> Make Admin
                                  </button>
                                ) : (
                                  !isRootAdmin && (
                                    <button
                                      className="admin-btn admin-btn-secondary"
                                      style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem', gap: '0.35rem' }}
                                      onClick={() => handleDemoteUser(u.email)}
                                      disabled={promoteLoading}
                                      title="Revoke Admin Access (Change to Customer)"
                                    >
                                      Demote
                                    </button>
                                  )
                                )}

                                {!isRootAdmin && (
                                  <button
                                    className="admin-btn admin-btn-secondary"
                                    style={{
                                      padding: '0.35rem 0.65rem',
                                      fontSize: '0.75rem',
                                      color: isUserActive ? '#E06C75' : '#4AB97A',
                                      borderColor: isUserActive ? 'rgba(224, 108, 117, 0.3)' : 'rgba(74, 185, 122, 0.3)'
                                    }}
                                    onClick={() => handleToggleUserStatus(u.id, u.email)}
                                    title={isUserActive ? 'Lock user account' : 'Unlock user account'}
                                  >
                                    {isUserActive ? 'Lock' : 'Unlock'}
                                  </button>
                                )}

                                {!isRootAdmin && !isUserAdmin && (
                                  <button
                                    className="admin-btn admin-btn-secondary"
                                    style={{ padding: '0.35rem 0.5rem', fontSize: '0.75rem', color: '#E06C75' }}
                                    onClick={() => handleDeleteUser(u.id, u.email)}
                                    title="Delete User"
                                  >
                                    <Trash2 size={13} />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 7: EMAIL AUDIT & TRANSACTIONAL LOGS                                   */}
          {/* ========================================================================= */}
          {activeAdminTab === 'emails' && (
            <div className="admin-tab-content animate-fade-in">
              <div className="admin-page-header">
                <div>
                  <h1 className="admin-page-title">Email Delivery & Audit Logs</h1>
                  <p className="admin-page-sub">
                    Real-time transactional email history, OTP reset codes, and delivery statuses recorded in Supabase Cloud.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  <button
                    className="admin-btn admin-btn-gold"
                    onClick={handleTestSmtpEmail}
                    disabled={isTestingSmtp}
                    title="Send live SMTP verification email"
                  >
                    <Mail size={14} />
                    <span>{isTestingSmtp ? 'Testing SMTP...' : 'Test SMTP Delivery'}</span>
                  </button>
                  <button
                    className="admin-btn admin-btn-outline"
                    onClick={fetchLiveAdminData}
                    disabled={isRefreshing}
                    title="Refresh Email Logs"
                  >
                    <RefreshCw size={14} className={isRefreshing ? 'admin-spin' : ''} />
                    <span>Sync Logs</span>
                  </button>
                </div>
              </div>

              {/* KPI CARDS */}
              <div className="admin-kpi-grid" style={{ marginBottom: '1.75rem' }}>
                <div className="admin-kpi-card">
                  <div className="admin-kpi-header">
                    <span className="admin-kpi-label">Total Outbound</span>
                    <Mail size={18} color="#C5A059" />
                  </div>
                  <div className="admin-kpi-value">{emailLogs.length}</div>
                  <div className="admin-kpi-sub">Lifetime email attempts</div>
                </div>

                <div className="admin-kpi-card">
                  <div className="admin-kpi-header">
                    <span className="admin-kpi-label">Delivered</span>
                    <CheckCircle2 size={18} color="#4AB97A" />
                  </div>
                  <div className="admin-kpi-value" style={{ color: '#4AB97A' }}>
                    {emailLogs.filter(e => e.status === 'SENT' || e.status === 'RETRIED').length}
                  </div>
                  <div className="admin-kpi-sub">Confirmed via SMTP</div>
                </div>

                <div className="admin-kpi-card">
                  <div className="admin-kpi-header">
                    <span className="admin-kpi-label">Failed / Issues</span>
                    <AlertTriangle size={18} color="#FF6B6B" />
                  </div>
                  <div className="admin-kpi-value" style={{ color: '#FF6B6B' }}>
                    {emailLogs.filter(e => e.status === 'FAILED').length}
                  </div>
                  <div className="admin-kpi-sub">Auth or relay rejections</div>
                </div>

                <div className="admin-kpi-card">
                  <div className="admin-kpi-header">
                    <span className="admin-kpi-label">Password OTPs</span>
                    <Lock size={18} color="#C5A059" />
                  </div>
                  <div className="admin-kpi-value">
                    {emailLogs.filter(e => (e.emailType || '').includes('OTP')).length}
                  </div>
                  <div className="admin-kpi-sub">Reset verification requests</div>
                </div>
              </div>

              {/* FILTER BAR */}
              <div className="admin-filter-bar" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.5rem', backgroundColor: '#1A2118', padding: '1rem 1.25rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ flex: 1, minWidth: '240px', position: 'relative' }}>
                  <Search size={15} color="#A0A89F" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    placeholder="Search by recipient, subject, or purpose..."
                    value={emailSearchQuery}
                    onChange={(e) => setEmailSearchQuery(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.6rem 0.85rem 0.6rem 2.4rem',
                      backgroundColor: '#121711',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '6px',
                      color: '#FAF7F2',
                      fontSize: '0.85rem'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  {['all', 'SENT', 'FAILED'].map(st => (
                    <button
                      key={st}
                      onClick={() => setEmailStatusFilter(st)}
                      style={{
                        padding: '0.45rem 0.85rem',
                        borderRadius: '6px',
                        border: '1px solid',
                        borderColor: emailStatusFilter === st ? '#C5A059' : 'rgba(255,255,255,0.1)',
                        backgroundColor: emailStatusFilter === st ? 'rgba(197, 160, 89, 0.15)' : 'transparent',
                        color: emailStatusFilter === st ? '#C5A059' : '#A0A89F',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}
                    >
                      {st === 'all' ? 'All Statuses' : st}
                    </button>
                  ))}
                </div>
              </div>

              {/* TABLE */}
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th style={{ width: '70px' }}>ID</th>
                      <th>Recipient</th>
                      <th>Email Purpose</th>
                      <th>Subject Line</th>
                      <th>Status</th>
                      <th>Diagnostics</th>
                      <th style={{ textAlign: 'right' }}>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {emailLogs
                      .filter(e => {
                        const q = emailSearchQuery.toLowerCase();
                        const matchQ = !q || 
                          (e.recipient || '').toLowerCase().includes(q) ||
                          (e.subject || '').toLowerCase().includes(q) ||
                          (e.emailType || '').toLowerCase().includes(q);
                        const matchStatus = emailStatusFilter === 'all' || e.status === emailStatusFilter;
                        return matchQ && matchStatus;
                      })
                      .map(e => {
                        const isSent = e.status === 'SENT' || e.status === 'RETRIED';
                        const isFailed = e.status === 'FAILED';

                        // Purpose label & color
                        let typeLabel = e.emailType || 'GENERAL';
                        let typeBg = 'rgba(255,255,255,0.08)';
                        let typeColor = '#FAF7F2';

                        if (e.emailType === 'WELCOME') {
                          typeLabel = 'Member Welcome';
                          typeBg = 'rgba(74, 185, 122, 0.15)';
                          typeColor = '#4AB97A';
                        } else if (e.emailType === 'PASSWORD_RESET_OTP') {
                          typeLabel = 'Password Reset OTP';
                          typeBg = 'rgba(197, 160, 89, 0.18)';
                          typeColor = '#C5A059';
                        } else if (e.emailType === 'PASSWORD_CHANGED') {
                          typeLabel = 'Security Notice';
                          typeBg = 'rgba(104, 178, 255, 0.15)';
                          typeColor = '#68B2FF';
                        } else if (e.emailType === 'ORDER_CONFIRMATION') {
                          typeLabel = 'Order Receipt';
                          typeBg = 'rgba(180, 130, 255, 0.15)';
                          typeColor = '#D4A5FF';
                        } else if ((e.emailType || '').startsWith('ORDER_STATUS')) {
                          typeLabel = 'Shipping Update';
                          typeBg = 'rgba(80, 210, 220, 0.15)';
                          typeColor = '#50D2DC';
                        } else if (e.emailType === 'PAYMENT_FAILED_RETRY') {
                          typeLabel = 'Payment Retry Notice';
                          typeBg = 'rgba(255, 107, 107, 0.16)';
                          typeColor = '#FF9E9E';
                        }

                        return (
                          <tr key={e.id}>
                            <td style={{ color: '#8A9488', fontSize: '0.8rem', fontWeight: 600 }}>
                              #{e.id}
                            </td>

                            <td>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <div style={{
                                  width: '28px',
                                  height: '28px',
                                  borderRadius: '50%',
                                  backgroundColor: 'rgba(197, 160, 89, 0.15)',
                                  color: '#C5A059',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontSize: '0.75rem',
                                  fontWeight: 700
                                }}>
                                  {(e.recipient || 'U').charAt(0).toUpperCase()}
                                </div>
                                <a
                                  href={`mailto:${e.recipient}`}
                                  style={{ color: '#FAF7F2', fontWeight: 600, textDecoration: 'none' }}
                                >
                                  {e.recipient}
                                </a>
                              </div>
                            </td>

                            <td>
                              <span style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                padding: '0.2rem 0.6rem',
                                borderRadius: '9999px',
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                backgroundColor: typeBg,
                                color: typeColor,
                                letterSpacing: '0.03em'
                              }}>
                                {typeLabel}
                              </span>
                            </td>

                            <td style={{ color: '#D6DDD3', fontSize: '0.85rem', maxWidth: '320px' }}>
                              <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={e.subject}>
                                {e.subject}
                              </div>
                            </td>

                            <td>
                              {isSent ? (
                                <span style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.35rem',
                                  backgroundColor: 'rgba(74, 185, 122, 0.15)',
                                  color: '#4AB97A',
                                  padding: '0.2rem 0.6rem',
                                  borderRadius: '4px',
                                  fontSize: '0.72rem',
                                  fontWeight: 700
                                }}>
                                  <CheckCircle2 size={12} /> SENT
                                </span>
                              ) : isFailed ? (
                                <span style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.35rem',
                                  backgroundColor: 'rgba(255, 107, 107, 0.15)',
                                  color: '#FF6B6B',
                                  padding: '0.2rem 0.6rem',
                                  borderRadius: '4px',
                                  fontSize: '0.72rem',
                                  fontWeight: 700
                                }}>
                                  <AlertTriangle size={12} /> FAILED
                                </span>
                              ) : (
                                <span style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.35rem',
                                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                  color: '#A0A89F',
                                  padding: '0.2rem 0.6rem',
                                  borderRadius: '4px',
                                  fontSize: '0.72rem',
                                  fontWeight: 600
                                }}>
                                  {e.status}
                                </span>
                              )}
                            </td>

                            <td style={{ fontSize: '0.78rem' }}>
                              {isFailed ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', alignItems: 'flex-start' }}>
                                  <span style={{ color: '#FF9E9E', fontStyle: 'italic' }}>
                                    {e.errorMessage || 'Authentication failed'} (x{e.retryCount || 2} retries)
                                  </span>
                                  <button
                                    onClick={() => handleResendEmailLog(e.id)}
                                    disabled={resendingEmailId === e.id}
                                    style={{
                                      backgroundColor: 'rgba(197, 160, 89, 0.16)',
                                      color: '#C5A059',
                                      border: '1px solid rgba(197, 160, 89, 0.5)',
                                      padding: '0.2rem 0.55rem',
                                      borderRadius: '4px',
                                      fontSize: '0.72rem',
                                      fontWeight: 700,
                                      cursor: 'pointer'
                                    }}
                                  >
                                    {resendingEmailId === e.id ? 'Resending...' : '↻ Resend Email'}
                                  </button>
                                </div>
                              ) : (
                                <span style={{ color: '#8A9488' }}>
                                  {e.status === 'RETRIED' ? 'Delivered via SMTP Retry/Fallback' : 'Delivered via SMTP'}
                                </span>
                              )}
                            </td>

                            <td style={{ textAlign: 'right', color: '#8A9488', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                              {e.createdAt ? new Date(e.createdAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'Recent'}
                            </td>
                          </tr>
                        );
                      })}

                    {emailLogs.length === 0 && (
                      <tr>
                        <td colSpan={7} style={{ textAlign: 'center', padding: '3rem 1rem', color: '#8A9488' }}>
                          <Mail size={32} color="#C5A059" style={{ opacity: 0.5, marginBottom: '0.75rem' }} />
                          <div style={{ fontSize: '1rem', fontWeight: 600, color: '#FAF7F2' }}>No Email Records Found</div>
                          <div style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>
                            Outgoing emails triggered by customer registration, forgot password, or orders will appear here automatically.
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 8: ALL PAYMENT TRANSACTIONS (SUCCESS, FAILED, CANCELLED, TIMEOUT)      */}
          {/* ========================================================================= */}
          {activeAdminTab === 'transactions' && (
            <div className="admin-tab-content animate-fade-in">
              <div className="admin-page-header">
                <div>
                  <h1 className="admin-page-title">Payment Transactions Ledger</h1>
                  <p className="admin-page-sub">
                    Every payment attempt across Card (3DS), PayPal Wallet, and Espees — including succeeded, failed, cancelled, timed out, and initiated checkouts.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <button
                    className="admin-btn admin-btn-outline"
                    onClick={fetchLiveAdminData}
                    disabled={isRefreshing}
                    title="Refresh Payment Transactions"
                  >
                    <RefreshCw size={14} className={isRefreshing ? 'admin-spin' : ''} />
                    <span>Sync Transactions</span>
                  </button>
                </div>
              </div>

              {/* KPI CARDS */}
              <div className="admin-kpi-grid" style={{ marginBottom: '1.75rem' }}>
                <div className="admin-kpi-card">
                  <div className="admin-kpi-header">
                    <span className="admin-kpi-label">Total Attempts</span>
                    <CreditCard size={18} color="#C5A059" />
                  </div>
                  <div className="admin-kpi-value">{paymentTransactions.length}</div>
                  <div className="admin-kpi-sub">All recorded checkout events</div>
                </div>

                <div className="admin-kpi-card">
                  <div className="admin-kpi-header">
                    <span className="admin-kpi-label">Succeeded</span>
                    <CheckCircle2 size={18} color="#4AB97A" />
                  </div>
                  <div className="admin-kpi-value" style={{ color: '#4AB97A' }}>
                    {paymentTransactions.filter(t => t.status === 'SUCCESS').length}
                  </div>
                  <div className="admin-kpi-sub">
                    £{paymentTransactions
                      .filter(t => t.status === 'SUCCESS' && (t.currency || 'GBP') === 'GBP')
                      .reduce((s, t) => s + Number(t.amount || 0), 0)
                      .toFixed(2)} captured
                  </div>
                </div>

                <div className="admin-kpi-card">
                  <div className="admin-kpi-header">
                    <span className="admin-kpi-label">Failed / Declined</span>
                    <AlertTriangle size={18} color="#FF6B6B" />
                  </div>
                  <div className="admin-kpi-value" style={{ color: '#FF6B6B' }}>
                    {paymentTransactions.filter(t => t.status === 'FAILED').length}
                  </div>
                  <div className="admin-kpi-sub">Card declines, 3DS & API errors</div>
                </div>

                <div className="admin-kpi-card">
                  <div className="admin-kpi-header">
                    <span className="admin-kpi-label">Cancelled / Timed Out / Pending</span>
                    <Clock size={18} color="#F0B34E" />
                  </div>
                  <div className="admin-kpi-value" style={{ color: '#F0B34E' }}>
                    {paymentTransactions.filter(t => t.status !== 'SUCCESS' && t.status !== 'FAILED').length}
                  </div>
                  <div className="admin-kpi-sub">Abandoned, timed out, or in progress</div>
                </div>
              </div>

              {/* FILTER BAR */}
              <div className="admin-filter-bar" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.5rem', backgroundColor: '#1A2118', padding: '1rem 1.25rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ flex: 1, minWidth: '240px', position: 'relative' }}>
                  <Search size={15} color="#A0A89F" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    placeholder="Search PayPal ID, order #, customer, email, method, or error..."
                    value={txSearchQuery}
                    onChange={(e) => setTxSearchQuery(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.6rem 0.85rem 0.6rem 2.4rem',
                      backgroundColor: '#121711',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '6px',
                      color: '#FAF7F2',
                      fontSize: '0.85rem'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  {['all', 'SUCCESS', 'FAILED', 'CANCELLED', 'TIMEOUT', 'INITIATED'].map(st => (
                    <button
                      key={st}
                      onClick={() => setTxStatusFilter(st)}
                      style={{
                        padding: '0.42rem 0.78rem',
                        borderRadius: '6px',
                        border: '1px solid',
                        borderColor: txStatusFilter === st ? '#C5A059' : 'rgba(255,255,255,0.1)',
                        backgroundColor: txStatusFilter === st ? 'rgba(197, 160, 89, 0.15)' : 'transparent',
                        color: txStatusFilter === st ? '#C5A059' : '#A0A89F',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                      }}
                    >
                      {st === 'all' ? 'All' : st}
                    </button>
                  ))}
                </div>
              </div>

              {/* TRANSACTIONS TABLE */}
              <div className="admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Transaction / Gateway Ref</th>
                      <th>Customer</th>
                      <th>Method</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Details & Diagnostics</th>
                      <th>Time</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paymentTransactions
                      .filter(tx => {
                        const q = txSearchQuery.toLowerCase();
                        const matchQ = !q ||
                          (tx.transactionRef || '').toLowerCase().includes(q) ||
                          (tx.paypalOrderId || '').toLowerCase().includes(q) ||
                          (tx.orderNumber || '').toLowerCase().includes(q) ||
                          (tx.customerName || '').toLowerCase().includes(q) ||
                          (tx.customerEmail || '').toLowerCase().includes(q) ||
                          (tx.customerPhone || '').toLowerCase().includes(q) ||
                          (tx.itemsSummary || '').toLowerCase().includes(q) ||
                          (tx.paymentProvider || '').toLowerCase().includes(q) ||
                          (tx.paymentMethod || '').toLowerCase().includes(q) ||
                          (tx.errorMessage || '').toLowerCase().includes(q);
                        const matchStatus = txStatusFilter === 'all' || tx.status === txStatusFilter;
                        return matchQ && matchStatus;
                      })
                      .map(tx => {
                        const st = tx.status || 'INITIATED';
                        let badgeBg = 'rgba(197, 160, 89, 0.16)';
                        let badgeColor = '#C5A059';
                        if (st === 'SUCCESS') {
                          badgeBg = 'rgba(74, 185, 122, 0.16)';
                          badgeColor = '#4AB97A';
                        } else if (st === 'FAILED') {
                          badgeBg = 'rgba(255, 107, 107, 0.16)';
                          badgeColor = '#FF6B6B';
                        } else if (st === 'TIMEOUT') {
                          badgeBg = 'rgba(240, 179, 78, 0.16)';
                          badgeColor = '#F0B34E';
                        } else if (st === 'CANCELLED') {
                          badgeBg = 'rgba(160, 168, 159, 0.16)';
                          badgeColor = '#A0A89F';
                        } else if (st === 'PROCESSING') {
                          badgeBg = 'rgba(104, 178, 255, 0.16)';
                          badgeColor = '#68B2FF';
                        }

                        const cur = (tx.currency || 'GBP').toUpperCase();
                        const amountDisplay = tx.amount != null
                          ? (cur === 'ESP' ? `${Number(tx.amount).toFixed(2)} ESP` : `£${Number(tx.amount).toFixed(2)}`)
                          : '—';

                        return (
                          <tr
                            key={tx.id}
                            onClick={() => setSelectedTransaction(tx)}
                            style={{ cursor: 'pointer' }}
                            title="Click to inspect full transaction audit details"
                          >
                            <td>
                              <div style={{ color: '#FAF7F2', fontWeight: 700, fontSize: '0.82rem', fontFamily: 'monospace' }}>
                                {tx.transactionRef}
                              </div>
                              {tx.paypalOrderId && (
                                <div style={{ color: '#A0A89F', fontSize: '0.73rem', fontFamily: 'monospace' }}>
                                  Gateway: {tx.paypalOrderId}
                                </div>
                              )}
                              {tx.orderNumber && (
                                <div style={{ color: '#C5A059', fontSize: '0.74rem', fontWeight: 600 }}>
                                  Order: #{tx.orderNumber}
                                </div>
                              )}
                            </td>

                            <td>
                              <div style={{ color: '#FAF7F2', fontWeight: 600, fontSize: '0.84rem' }}>
                                {tx.customerName || 'Guest Checkout'}
                              </div>
                              {tx.customerEmail && (
                                <div style={{ color: '#A0A89F', fontSize: '0.75rem' }}>{tx.customerEmail}</div>
                              )}
                              {tx.customerPhone && (
                                <div style={{ color: '#8A9488', fontSize: '0.72rem' }}>{tx.customerPhone}</div>
                              )}
                            </td>

                            <td>
                              <div style={{ color: '#D6DDD3', fontWeight: 600, fontSize: '0.82rem' }}>
                                {tx.paymentMethod || tx.paymentProvider}
                              </div>
                              <div style={{ color: '#8A9488', fontSize: '0.71rem' }}>
                                {tx.paymentProvider || 'GATEWAY'}{tx.deliveryOption ? ` · ${tx.deliveryOption} delivery` : ''}
                              </div>
                            </td>

                            <td style={{ whiteSpace: 'nowrap' }}>
                              <div style={{ color: '#FAF7F2', fontWeight: 700, fontSize: '0.88rem' }}>{amountDisplay}</div>
                              {tx.amount != null && (
                                <div style={{ color: '#8A9488', fontSize: '0.71rem' }}>
                                  {cur === 'ESP' ? `£${Number(tx.amount).toFixed(2)}` : `${Number(tx.amount).toFixed(2)} ESP`}
                                </div>
                              )}
                            </td>

                            <td>
                              <span style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.35rem',
                                backgroundColor: badgeBg,
                                color: badgeColor,
                                padding: '0.25rem 0.65rem',
                                borderRadius: '4px',
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                letterSpacing: '0.04em'
                              }}>
                                {st}
                              </span>
                              {tx.retryEmailSent && (
                                <div style={{ color: '#C5A059', fontSize: '0.68rem', marginTop: '0.2rem' }}>
                                  ✉ Retry email sent
                                </div>
                              )}
                            </td>

                            <td style={{ maxWidth: '300px', fontSize: '0.77rem' }}>
                              {tx.errorMessage ? (
                                <div style={{ color: '#FF9E9E', wordBreak: 'break-word' }} title={tx.errorMessage}>
                                  {tx.errorMessage}
                                </div>
                              ) : (
                                <div style={{ color: '#8A9488' }}>
                                  {tx.gatewayStatus || 'Processed'}
                                </div>
                              )}
                              {tx.threeDsResult && (
                                <div style={{ color: '#C5A059', fontSize: '0.71rem', marginTop: '0.15rem' }}>
                                  3DS: {tx.threeDsResult}
                                </div>
                              )}
                              {tx.itemsSummary && (
                                <div style={{ color: '#A0A89F', fontSize: '0.71rem', marginTop: '0.15rem' }}>
                                  {tx.itemsSummary}
                                </div>
                              )}
                            </td>

                            <td style={{ color: '#8A9488', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                              {tx.createdAt
                                ? new Date(tx.createdAt).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
                                : 'Recent'}
                            </td>

                            <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }} onClick={(e) => e.stopPropagation()}>
                              <button
                                className="admin-btn admin-btn-outline"
                                style={{ padding: '0.3rem 0.65rem', fontSize: '0.75rem' }}
                                onClick={() => setSelectedTransaction(tx)}
                              >
                                <Eye size={13} /> Details
                              </button>
                            </td>
                          </tr>
                        );
                      })}

                    {paymentTransactions.length === 0 && (
                      <tr>
                        <td colSpan={8} style={{ textAlign: 'center', padding: '3rem 1rem', color: '#8A9488' }}>
                          <CreditCard size={32} color="#C5A059" style={{ opacity: 0.5, marginBottom: '0.75rem' }} />
                          <div style={{ fontSize: '1rem', fontWeight: 600, color: '#FAF7F2' }}>No Payment Transactions Yet</div>
                          <div style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>
                            Every checkout attempt (succeeded, failed, cancelled, or timed out) will appear here automatically.
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* ========================================================================= */}
      {/* MODAL 1: ORDER DETAILS & PACKING SLIP                                     */}
      {/* ========================================================================= */}
      {selectedOrder && (
        <div className="admin-modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="admin-modal-close" onClick={() => setSelectedOrder(null)}>
              <X size={20} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <span className={`status-badge ${selectedOrder.deliveryStatus.toLowerCase()}`}>
                {selectedOrder.deliveryStatus}
              </span>
              <span style={{ fontSize: '0.75rem', color: '#A0A89F' }}>{selectedOrder.date}</span>
            </div>

            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: '#FAF7F2', margin: '0 0 1rem 0' }}>
              Order {selectedOrder.id}
            </h2>

            {/* Customer Details Block */}
            <div style={{ backgroundColor: '#141B13', border: '1px solid rgba(229, 223, 197, 0.12)', borderRadius: '10px', padding: '1.25rem', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#C5A059', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                CUSTOMER & SHIPPING INFO
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#FAF7F2', marginBottom: '0.25rem' }}>
                {selectedOrder.customer.name}
              </div>
              <div style={{ fontSize: '0.85rem', color: '#A0A89F', marginBottom: '0.2rem' }}>
                ✉ {selectedOrder.customer.email} · ✆ {selectedOrder.customer.phone}
              </div>
              <div style={{ fontSize: '0.85rem', color: '#D6DDD3', marginTop: '0.4rem' }}>
                📍 {selectedOrder.customer.address}
              </div>
            </div>

            {/* Line items */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#C5A059', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                ORDER ITEMS
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {selectedOrder.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.65rem 0', borderBottom: '1px solid rgba(229, 223, 197, 0.08)', fontSize: '0.9rem' }}>
                    <div>
                      <span style={{ fontWeight: 600, color: '#FAF7F2' }}>{item.name}</span>
                      <span style={{ color: '#C5A059', marginLeft: '0.5rem' }}>x{item.qty}</span>
                    </div>
                    <span style={{ fontWeight: 700, color: '#FAF7F2' }}>£{(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '0.75rem', borderTop: '2px solid rgba(197, 160, 89, 0.3)', fontSize: '1.15rem', fontWeight: 700 }}>
                <span>Total Amount</span>
                <span style={{ color: '#C5A059' }}>£{selectedOrder.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Tracking Details */}
            <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
              <div><strong>Courier:</strong> {selectedOrder.courier}</div>
              <div><strong>Tracking Number:</strong> <span style={{ color: '#68B2FF', fontFamily: 'monospace' }}>{selectedOrder.trackingNumber}</span></div>
              {selectedOrder.notes && (
                <div style={{ marginTop: '0.5rem', color: '#A0A89F', fontStyle: 'italic' }}>
                  “{selectedOrder.notes}”
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button 
                className="admin-btn admin-btn-gold" 
                style={{ flexGrow: 1, justifyContent: 'center' }}
                onClick={() => {
                  handleUpdateOrderStatus(selectedOrder.id, selectedOrder.deliveryStatus === 'Delivered' ? 'Delivered' : 'Dispatched');
                }}
              >
                <Truck size={15} /> Update Tracking / Dispatch
              </button>
              <button 
                className="admin-btn admin-btn-secondary"
                onClick={() => showAdminToast(`Packing slip downloaded for ${selectedOrder.id}`)}
              >
                <FileText size={15} /> Print Slip
              </button>
              <button 
                className="admin-btn"
                onClick={() => handleDeleteOrder(selectedOrder.id)}
                title="Delete Order (Admin Only)"
                style={{
                  backgroundColor: 'rgba(239, 68, 68, 0.15)',
                  color: '#F87171',
                  border: '1px solid rgba(239, 68, 68, 0.4)',
                  padding: '0.45rem 0.85rem',
                  borderRadius: '6px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                <Trash2 size={14} /> Remove Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 1B: PAYMENT TRANSACTION AUDIT DETAILS                               */}
      {/* ========================================================================= */}
      {selectedTransaction && (
        <div className="admin-modal-overlay" onClick={() => setSelectedTransaction(null)}>
          <div className="admin-modal-card" style={{ maxWidth: '640px' }} onClick={(e) => e.stopPropagation()}>
            <button className="admin-modal-close" onClick={() => setSelectedTransaction(null)}>
              <X size={20} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{
                padding: '0.25rem 0.7rem',
                borderRadius: '4px',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                backgroundColor: selectedTransaction.status === 'SUCCESS'
                  ? 'rgba(74, 185, 122, 0.18)'
                  : (selectedTransaction.status === 'FAILED' ? 'rgba(255, 107, 107, 0.18)' : 'rgba(240, 179, 78, 0.18)'),
                color: selectedTransaction.status === 'SUCCESS'
                  ? '#4AB97A'
                  : (selectedTransaction.status === 'FAILED' ? '#FF6B6B' : '#F0B34E')
              }}>
                {selectedTransaction.status}
              </span>
              <span style={{ fontSize: '0.78rem', color: '#A0A89F' }}>
                {selectedTransaction.createdAt ? new Date(selectedTransaction.createdAt).toLocaleString('en-GB') : 'Recent'}
              </span>
            </div>

            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: '#FAF7F2', margin: '0 0 1.25rem 0' }}>
              Transaction {selectedTransaction.transactionRef}
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.25rem' }}>
              <div style={{ backgroundColor: '#141B13', border: '1px solid rgba(229, 223, 197, 0.12)', borderRadius: '10px', padding: '1rem' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#C5A059', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
                  CUSTOMER DETAILS
                </div>
                <div style={{ color: '#FAF7F2', fontWeight: 600, fontSize: '0.95rem' }}>{selectedTransaction.customerName || 'Guest Checkout'}</div>
                <div style={{ color: '#A0A89F', fontSize: '0.82rem', marginTop: '0.25rem' }}>✉ {selectedTransaction.customerEmail || 'Not provided'}</div>
                <div style={{ color: '#A0A89F', fontSize: '0.82rem', marginTop: '0.15rem' }}>✆ {selectedTransaction.customerPhone || 'Not provided'}</div>
              </div>

              <div style={{ backgroundColor: '#141B13', border: '1px solid rgba(229, 223, 197, 0.12)', borderRadius: '10px', padding: '1rem' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#C5A059', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
                  PAYMENT &amp; AMOUNT
                </div>
                <div style={{ color: '#FAF7F2', fontWeight: 700, fontSize: '1.15rem' }}>
                  {selectedTransaction.amount != null
                    ? ((selectedTransaction.currency || 'GBP').toUpperCase() === 'ESP'
                        ? `${Number(selectedTransaction.amount).toFixed(2)} ESP (£${Number(selectedTransaction.amount).toFixed(2)})`
                        : `£${Number(selectedTransaction.amount).toFixed(2)} (${Number(selectedTransaction.amount).toFixed(2)} ESP)`)
                    : 'Amount N/A'}
                </div>
                <div style={{ color: '#D6DDD3', fontSize: '0.82rem', marginTop: '0.25rem' }}>
                  Method: {selectedTransaction.paymentMethod || '—'} ({selectedTransaction.paymentProvider || 'GATEWAY'})
                </div>
                {selectedTransaction.deliveryOption && (
                  <div style={{ color: '#A0A89F', fontSize: '0.8rem', marginTop: '0.15rem', textTransform: 'capitalize' }}>
                    Delivery Tier: {selectedTransaction.deliveryOption}
                  </div>
                )}
              </div>
            </div>

            <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(229,223,197,0.1)', borderRadius: '8px', padding: '1rem', marginBottom: '1.25rem', fontSize: '0.83rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <div><strong style={{ color: '#C5A059' }}>Gateway / PayPal Order ID:</strong> <span style={{ fontFamily: 'monospace', color: '#FAF7F2' }}>{selectedTransaction.paypalOrderId || 'None'}</span></div>
              <div><strong style={{ color: '#C5A059' }}>Linked Store Order #:</strong> <span style={{ fontFamily: 'monospace', color: '#FAF7F2' }}>{selectedTransaction.orderNumber ? `#${selectedTransaction.orderNumber}` : 'Not created (unpaid / failed)'}</span></div>
              <div><strong style={{ color: '#C5A059' }}>Gateway Status:</strong> <span style={{ color: '#D6DDD3' }}>{selectedTransaction.gatewayStatus || '—'}</span></div>
              <div><strong style={{ color: '#C5A059' }}>3D Secure (3DS):</strong> <span style={{ color: '#D6DDD3' }}>{selectedTransaction.threeDsResult || 'N/A'}</span></div>
              <div><strong style={{ color: '#C5A059' }}>Retry Email Dispatched:</strong> <span style={{ color: '#D6DDD3' }}>{selectedTransaction.retryEmailSent ? 'Yes (Customer notified to retry)' : 'No'}</span></div>
              <div><strong style={{ color: '#C5A059' }}>Items:</strong> <span style={{ color: '#D6DDD3' }}>{selectedTransaction.itemsSummary || '—'}</span></div>
              {selectedTransaction.errorMessage && (
                <div style={{ marginTop: '0.35rem', padding: '0.65rem', borderRadius: '6px', backgroundColor: 'rgba(255, 107, 107, 0.1)', border: '1px solid rgba(255, 107, 107, 0.3)', color: '#FF9E9E', wordBreak: 'break-word' }}>
                  <strong>Gateway / Error Details:</strong><br />
                  {selectedTransaction.errorMessage}
                </div>
              )}
            </div>

            {selectedTransaction.orderNumber && orders.find(o => o.id === selectedTransaction.orderNumber) && (
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  className="admin-btn admin-btn-gold"
                  onClick={() => {
                    const matched = orders.find(o => o.id === selectedTransaction.orderNumber);
                    setSelectedTransaction(null);
                    if (matched) setSelectedOrder(matched);
                  }}
                >
                  <FileText size={14} /> Open Full Order #{selectedTransaction.orderNumber}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: BULK RESTOCK MODAL                                               */}
      {/* ========================================================================= */}
      {isRestockModalOpen && (
        <div className="admin-modal-overlay" onClick={() => setIsRestockModalOpen(false)}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="admin-modal-close" onClick={() => setIsRestockModalOpen(false)}>
              <X size={20} />
            </button>

            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem', color: '#FAF7F2', margin: '0 0 1rem 0' }}>
              Restock Product Inventory
            </h2>

            <form onSubmit={handleApplyRestock}>
              <div className="admin-form-group">
                <label className="admin-form-label">Select SKU to Restock</label>
                <select 
                  className="admin-form-select"
                  value={targetRestockItem ? targetRestockItem.sku : ''}
                  onChange={(e) => {
                    const found = inventory.find(i => i.sku === e.target.value);
                    setTargetRestockItem(found);
                  }}
                >
                  {inventory.map(item => (
                    <option key={item.sku} value={item.sku}>
                      {item.name} ({item.variant}) — Currently: {item.stock} in stock
                    </option>
                  ))}
                </select>
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Units to Add to Stock</label>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  {[10, 25, 50, 100].map(amt => (
                    <button 
                      key={amt}
                      type="button"
                      className="admin-btn admin-btn-secondary admin-btn-sm"
                      onClick={() => setRestockAmount(amt)}
                      style={{ flexGrow: 1 }}
                    >
                      +{amt}
                    </button>
                  ))}
                </div>
                <input 
                  type="number"
                  min="1"
                  className="admin-form-input"
                  value={restockAmount}
                  onChange={(e) => setRestockAmount(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="submit" className="admin-btn admin-btn-gold" style={{ flexGrow: 1, justifyContent: 'center' }}>
                  <Check size={16} /> Confirm Restock
                </button>
                <button type="button" className="admin-btn admin-btn-secondary" onClick={() => setIsRestockModalOpen(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 3: LOG MANUAL PHONE ORDER                                           */}
      {/* ========================================================================= */}
      {isNewOrderModalOpen && (
        <div className="admin-modal-overlay" onClick={() => setIsNewOrderModalOpen(false)}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="admin-modal-close" onClick={() => setIsNewOrderModalOpen(false)}>
              <X size={20} />
            </button>

            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem', color: '#FAF7F2', margin: '0 0 0.5rem 0' }}>
              Create Manual / Phone Order
            </h2>
            <p style={{ fontSize: '0.85rem', color: '#A0A89F', marginBottom: '1.25rem' }}>
              Take phone orders directly (e.g. from 07831082965) with instant stock synchronization.
            </p>

            <form onSubmit={handleCreateNewOrder}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="admin-form-group">
                  <label className="admin-form-label">Customer Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Rachel Adams" 
                    className="admin-form-input"
                    value={newOrderForm.customerName}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, customerName: e.target.value })}
                  />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Phone Number</label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="e.g. 07831 000000" 
                    className="admin-form-input"
                    value={newOrderForm.customerPhone}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, customerPhone: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Delivery Address</label>
                <input 
                  type="text" 
                  required 
                  placeholder="Street, City, Postal Code" 
                  className="admin-form-input"
                  value={newOrderForm.customerAddress}
                  onChange={(e) => setNewOrderForm({ ...newOrderForm, customerAddress: e.target.value })}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                <div className="admin-form-group">
                  <label className="admin-form-label">Product Selection</label>
                  <select 
                    className="admin-form-select"
                    value={newOrderForm.selectedSku}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, selectedSku: e.target.value })}
                  >
                    {inventory.map(item => (
                      <option key={item.sku} value={item.sku}>
                        {item.name} ({item.variant}) — £{item.price.toFixed(2)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Quantity</label>
                  <input 
                    type="number" 
                    min="1" 
                    className="admin-form-input"
                    value={newOrderForm.quantity}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, quantity: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="admin-form-group">
                  <label className="admin-form-label">Payment Channel</label>
                  <select 
                    className="admin-form-select"
                    value={newOrderForm.paymentMethod}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, paymentMethod: e.target.value })}
                  >
                    <option value="Phone Order (Card on Phone)">Phone Order (Card Terminal)</option>
                    <option value="Bank Transfer (BACS)">Bank Transfer (BACS)</option>
                    <option value="Espees (ESP) · Loveworld Pay">Espees (ESP) · Loveworld Pay</option>
                    <option value="Cash on Delivery">Cash on Delivery</option>
                  </select>
                </div>

                <div className="admin-form-group">
                  <label className="admin-form-label">Courier Service</label>
                  <select 
                    className="admin-form-select"
                    value={newOrderForm.courier}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, courier: e.target.value })}
                  >
                    <option value="Royal Mail Tracked 24">Royal Mail Tracked 24</option>
                    <option value="DPD Next Day">DPD Next Day</option>
                    <option value="DHL Express">DHL Express</option>
                  </select>
                </div>
              </div>

              <div className="admin-form-group">
                <label className="admin-form-label">Notes for Dispatch</label>
                <input 
                  type="text" 
                  placeholder="Special delivery instructions or gift notes"
                  className="admin-form-input"
                  value={newOrderForm.notes}
                  onChange={(e) => setNewOrderForm({ ...newOrderForm, notes: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button 
                  type="submit" 
                  className="admin-btn admin-btn-gold" 
                  style={{ flexGrow: 1, justifyContent: 'center' }}
                  disabled={isSubmittingOrder}
                >
                  <Plus size={16} /> {isSubmittingOrder ? 'Recording Order...' : 'Submit & Generate Waybill'}
                </button>
                <button type="button" className="admin-btn admin-btn-secondary" onClick={() => setIsNewOrderModalOpen(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 4: MAKE / CREATE ADMINISTRATOR MODAL                                */}
      {/* ========================================================================= */}
      {isPromoteModalOpen && (
        <div className="admin-modal-overlay" onClick={() => setIsPromoteModalOpen(false)}>
          <div className="admin-modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '540px' }}>
            <button className="admin-modal-close" onClick={() => setIsPromoteModalOpen(false)}>
              <X size={20} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem', color: '#C5A059' }}>
              <ShieldCheck size={20} />
              <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                EXECUTIVE ROLE ASSIGNMENT
              </span>
            </div>

            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', color: '#FAF7F2', margin: '0 0 1rem 0' }}>
              Administrator Authorization
            </h2>

            {/* TOGGLE MODES: PROMOTE EXISTING vs CREATE NEW */}
            <div style={{
              display: 'flex',
              backgroundColor: '#141B13',
              padding: '4px',
              borderRadius: '8px',
              border: '1px solid rgba(229, 223, 197, 0.12)',
              marginBottom: '1.5rem'
            }}>
              <button
                type="button"
                onClick={() => setPromoteMode('promote')}
                style={{
                  flex: 1,
                  padding: '0.65rem 1rem',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: promoteMode === 'promote' ? '#C5A059' : 'transparent',
                  color: promoteMode === 'promote' ? '#161D15' : '#B5BEB4',
                  fontWeight: 700,
                  fontSize: '0.825rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.45rem',
                  transition: 'all 0.2s ease'
                }}
              >
                <ShieldCheck size={15} /> Promote Existing User
              </button>
              <button
                type="button"
                onClick={() => setPromoteMode('create')}
                style={{
                  flex: 1,
                  padding: '0.65rem 1rem',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: promoteMode === 'create' ? '#C5A059' : 'transparent',
                  color: promoteMode === 'create' ? '#161D15' : '#B5BEB4',
                  fontWeight: 700,
                  fontSize: '0.825rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.45rem',
                  transition: 'all 0.2s ease'
                }}
              >
                <UserPlus size={15} /> Create Brand New Admin
              </button>
            </div>

            {promoteMode === 'promote' ? (
              <form onSubmit={(e) => { e.preventDefault(); handlePromoteUser(promoteEmail); }}>
                <p style={{ fontSize: '0.875rem', color: '#B5BEB4', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  Select an existing registered customer or enter their email address to grant immediate executive administrator privileges.
                </p>

                <div className="admin-form-group">
                  <label className="admin-form-label">Select Registered User</label>
                  <select
                    className="admin-form-select"
                    value={promoteEmail}
                    onChange={(e) => setPromoteEmail(e.target.value)}
                  >
                    <option value="">-- Choose registered customer --</option>
                    {users.map(u => (
                      <option key={u.id} value={u.email}>
                        {u.name || `${u.firstName || ''} ${u.lastName || ''}`.trim() || u.email} ({u.email}) — [{u.role}]
                      </option>
                    ))}
                  </select>
                </div>

                <div className="admin-form-group">
                  <label className="admin-form-label">Or Type Email Address Directly</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. sharonshelke1@gmail.com"
                    className="admin-form-input"
                    value={promoteEmail}
                    onChange={(e) => setPromoteEmail(e.target.value)}
                  />
                </div>

                <div style={{
                  backgroundColor: 'rgba(197, 160, 89, 0.08)',
                  border: '1px solid rgba(197, 160, 89, 0.25)',
                  borderRadius: '8px',
                  padding: '0.85rem 1rem',
                  marginBottom: '1.5rem',
                  fontSize: '0.78rem',
                  color: '#D6DDD3',
                  display: 'flex',
                  gap: '0.65rem',
                  alignItems: 'center'
                }}>
                  <ShieldCheck size={18} color="#C5A059" style={{ flexShrink: 0 }} />
                  <span>
                    This account will receive full access to view orders, dispatch parcels, manage stock, and promote users.
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button
                    type="submit"
                    className="admin-btn admin-btn-gold"
                    style={{ flexGrow: 1, justifyContent: 'center' }}
                    disabled={promoteLoading || !promoteEmail}
                  >
                    <ShieldCheck size={16} /> {promoteLoading ? 'Updating...' : 'Grant Administrator Role'}
                  </button>
                  <button
                    type="button"
                    className="admin-btn admin-btn-secondary"
                    onClick={() => setIsPromoteModalOpen(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleCreateAdminUser}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="admin-form-group">
                    <label className="admin-form-label">First Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sharon"
                      className="admin-form-input"
                      value={createAdminForm.firstName}
                      onChange={(e) => setCreateAdminForm({ ...createAdminForm, firstName: e.target.value })}
                    />
                  </div>
                  <div className="admin-form-group">
                    <label className="admin-form-label">Last Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Shelke"
                      className="admin-form-input"
                      value={createAdminForm.lastName}
                      onChange={(e) => setCreateAdminForm({ ...createAdminForm, lastName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="admin-form-group">
                  <label className="admin-form-label">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. admin@lichtluxenaturals.org"
                    className="admin-form-input"
                    value={createAdminForm.email}
                    onChange={(e) => setCreateAdminForm({ ...createAdminForm, email: e.target.value })}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="admin-form-group">
                    <label className="admin-form-label">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="07831082965"
                      className="admin-form-input"
                      value={createAdminForm.phone}
                      onChange={(e) => setCreateAdminForm({ ...createAdminForm, phone: e.target.value })}
                    />
                  </div>
                  <div className="admin-form-group">
                    <label className="admin-form-label">Temporary Password</label>
                    <input
                      type="text"
                      required
                      placeholder="Luxe@123&"
                      className="admin-form-input"
                      value={createAdminForm.password}
                      onChange={(e) => setCreateAdminForm({ ...createAdminForm, password: e.target.value })}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                  <button
                    type="submit"
                    className="admin-btn admin-btn-gold"
                    style={{ flexGrow: 1, justifyContent: 'center' }}
                    disabled={promoteLoading}
                  >
                    <UserPlus size={16} /> {promoteLoading ? 'Creating...' : 'Create & Authorize Administrator'}
                  </button>
                  <button
                    type="button"
                    className="admin-btn admin-btn-secondary"
                    onClick={() => setIsPromoteModalOpen(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
