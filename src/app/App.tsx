import { useState, useRef, useEffect } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from "recharts";
import {
  LayoutDashboard, Package, Boxes, Users, BarChart2, Truck,
  LogOut, ChevronRight, AlertTriangle, TrendingUp, DollarSign,
  ShoppingCart, Plus, Minus, Trash2, X, Search, Tag, CreditCard,
  Smartphone, CheckCircle, Bell, Settings, Eye, EyeOff,
  ArrowUpRight, ArrowDownRight, Filter, MoreHorizontal, UserPlus,
  ChevronDown, Edit2, ToggleLeft, ToggleRight, Star
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type Screen = "login" | "admin" | "associate";
type AdminTab = "dashboard" | "products" | "inventory" | "users" | "analytics" | "suppliers";

interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
  stock: number;
  image: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Associate";
  active: boolean;
}

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  reorder: number;
  sku: string;
  image: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const revenueData = [
  { month: "Jan", gross: 142000, net: 89000 },
  { month: "Feb", gross: 168000, net: 104000 },
  { month: "Mar", gross: 155000, net: 97000 },
  { month: "Apr", gross: 191000, net: 122000 },
  { month: "May", gross: 203000, net: 138000 },
  { month: "Jun", gross: 178000, net: 114000 },
  { month: "Jul", gross: 224000, net: 151000 },
  { month: "Aug", gross: 247000, net: 169000 },
];

const weeklyData = [
  { day: "Mon", sales: 34 }, { day: "Tue", sales: 48 },
  { day: "Wed", sales: 41 }, { day: "Thu", sales: 67 },
  { day: "Fri", sales: 89 }, { day: "Sat", sales: 112 },
  { day: "Sun", sales: 73 },
];

const PRODUCTS: Product[] = [
  { id: 1, name: "Lay's Classic", category: "Snacks", price: 45, stock: 8, reorder: 20, sku: "SNK-001", image: "https://images.unsplash.com/photo-1621447504864-d8686e12698c?w=200&h=200&fit=crop&auto=format" },
  { id: 2, name: "Pringles Original", category: "Snacks", price: 79, stock: 3, reorder: 15, sku: "SNK-002", image: "https://images.unsplash.com/photo-1594498653385-d5172c532c00?w=200&h=200&fit=crop&auto=format" },
  { id: 3, name: "Doritos Nacho", category: "Snacks", price: 55, stock: 24, reorder: 20, sku: "SNK-003", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&h=200&fit=crop&auto=format" },
  { id: 4, name: "Coca-Cola 1.5L", category: "Drinks", price: 65, stock: 5, reorder: 30, sku: "DRK-001", image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=200&h=200&fit=crop&auto=format" },
  { id: 5, name: "Royal True Orange", category: "Drinks", price: 30, stock: 42, reorder: 30, sku: "DRK-002", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=200&h=200&fit=crop&auto=format" },
  { id: 6, name: "Kopiko Coffee", category: "Drinks", price: 12, stock: 2, reorder: 50, sku: "DRK-003", image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=200&h=200&fit=crop&auto=format" },
  { id: 7, name: "Sinandomeng Rice 5kg", category: "Grains", price: 285, stock: 18, reorder: 10, sku: "GRN-001", image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=200&h=200&fit=crop&auto=format" },
  { id: 8, name: "Rolled Oats 500g", category: "Grains", price: 120, stock: 11, reorder: 8, sku: "GRN-002", image: "https://images.unsplash.com/photo-1614961908057-ee56a99e0b94?w=200&h=200&fit=crop&auto=format" },
  { id: 9, name: "Skyflakes Crackers", category: "Snacks", price: 28, stock: 33, reorder: 25, sku: "SNK-004", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&h=200&fit=crop&auto=format" },
  { id: 10, name: "Mineral Water 500ml", category: "Drinks", price: 18, stock: 60, reorder: 40, sku: "DRK-004", image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=200&h=200&fit=crop&auto=format" },
  { id: 11, name: "Century Tuna 155g", category: "Canned", price: 48, stock: 7, reorder: 20, sku: "CAN-001", image: "https://images.unsplash.com/photo-1584555613497-9ecf9dd06f68?w=200&h=200&fit=crop&auto=format" },
  { id: 12, name: "Argentina Corned Beef", category: "Canned", price: 68, stock: 15, reorder: 20, sku: "CAN-002", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&h=200&fit=crop&auto=format" },
];

const INITIAL_USERS: User[] = [
  { id: 1, name: "Maria Santos", email: "maria.santos@itematic.ph", role: "Admin", active: true },
  { id: 2, name: "Juan dela Cruz", email: "juan.delacruz@itematic.ph", role: "Associate", active: true },
  { id: 3, name: "Ana Reyes", email: "ana.reyes@itematic.ph", role: "Associate", active: true },
  { id: 4, name: "Carlo Mendoza", email: "carlo.mendoza@itematic.ph", role: "Associate", active: false },
  { id: 5, name: "Liza Bautista", email: "liza.bautista@itematic.ph", role: "Associate", active: true },
];

const SUPPLIERS = [
  { id: 1, name: "PH Snacks Distributor Inc.", contact: "Ramon Villanueva", categories: ["Snacks"], lastOrder: "Jun 18, 2026", status: "Active" },
  { id: 2, name: "Metro Beverage Corp.", contact: "Delia Cruz", categories: ["Drinks"], lastOrder: "Jun 20, 2026", status: "Active" },
  { id: 3, name: "NFA Grains Depot", contact: "Ric Tomas", categories: ["Grains"], lastOrder: "Jun 15, 2026", status: "Active" },
  { id: 4, name: "Canned Goods Trading Co.", contact: "Nina Lim", categories: ["Canned"], lastOrder: "Jun 10, 2026", status: "Inactive" },
];

// ─── Utilities ────────────────────────────────────────────────────────────────
const fmt = (n: number) => `₱${n.toLocaleString()}`;

// ─── Components ───────────────────────────────────────────────────────────────

function Badge({ label, variant = "default" }: { label: string; variant?: "default" | "warning" | "danger" | "success" | "muted" }) {
  const cls: Record<string, string> = {
    default: "bg-primary/10 text-primary border-primary/20",
    warning: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    danger: "bg-red-500/10 text-red-400 border-red-500/20",
    success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    muted: "bg-muted text-muted-foreground border-border",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-[10px] font-mono font-semibold tracking-widest uppercase border rounded ${cls[variant]}`}>
      {label}
    </span>
  );
}

// ─── LOGIN SCREEN ─────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }: { onLogin: (role: "admin" | "associate") => void }) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(#00d98b 1px, transparent 1px), linear-gradient(90deg, #00d98b 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(0,217,139,0.04) 0%, transparent 70%)" }} />

      <div className="relative z-10 w-full max-w-sm px-4">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 border border-primary/30 rounded mb-4"
            style={{ background: "linear-gradient(135deg, rgba(0,217,139,0.15), rgba(0,217,139,0.05))" }}>
            <Boxes size={28} className="text-primary" />
          </div>
          <h1 className="font-mono text-2xl font-bold tracking-widest text-foreground uppercase">Itematic</h1>
          <p className="text-muted-foreground text-xs font-mono tracking-wider mt-1">INVENTORY MANAGEMENT SYSTEM</p>
        </div>

        {/* Card */}
        <div className="bg-card border border-border rounded p-8">
          <h2 className="text-sm font-mono font-semibold text-foreground mb-1 tracking-wide">Sign in to continue</h2>
          <p className="text-xs text-muted-foreground font-mono mb-6">Authentication is handled via Google SSO.</p>

          <button
            onClick={() => onLogin("admin")}
            className="w-full flex items-center justify-center gap-3 bg-white text-[#1a1a2e] font-semibold text-sm py-3 px-4 rounded border border-white/10 hover:bg-white/90 transition-all mb-3"
          >
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Sign in with Google
          </button>

          <button
            onClick={() => onLogin("associate")}
            className="w-full flex items-center justify-center gap-2 bg-muted text-muted-foreground text-xs py-2 px-4 rounded border border-border hover:text-foreground hover:border-primary/30 transition-all font-mono"
          >
            <Tag size={12} /> Sign in as Associate (Demo)
          </button>
        </div>

        <p className="text-center text-xs text-muted-foreground font-mono mt-6 leading-relaxed px-4">
          Only authorized emails can access the system.<br />
          Contact your manager if your email is not registered.
        </p>
      </div>
    </div>
  );
}

// ─── ADMIN SIDEBAR ────────────────────────────────────────────────────────────
const NAV_ITEMS: { tab: AdminTab; icon: React.ReactNode; label: string }[] = [
  { tab: "dashboard", icon: <LayoutDashboard size={16} />, label: "Dashboard" },
  { tab: "products", icon: <Package size={16} />, label: "Manage Products" },
  { tab: "inventory", icon: <Boxes size={16} />, label: "Inventory" },
  { tab: "users", icon: <Users size={16} />, label: "Manage Users" },
  { tab: "analytics", icon: <BarChart2 size={16} />, label: "Sales Analytics" },
  { tab: "suppliers", icon: <Truck size={16} />, label: "Suppliers" },
];

function AdminSidebar({ active, onChange, onLogout }: { active: AdminTab; onChange: (t: AdminTab) => void; onLogout: () => void }) {
  return (
    <div className="flex flex-col w-56 min-h-screen bg-sidebar border-r border-sidebar-border shrink-0">
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-sidebar-border">
        <div className="w-7 h-7 rounded flex items-center justify-center border border-primary/30"
          style={{ background: "linear-gradient(135deg, rgba(0,217,139,0.2), rgba(0,217,139,0.05))" }}>
          <Boxes size={14} className="text-primary" />
        </div>
        <span className="font-mono font-bold text-sm tracking-widest text-foreground uppercase">Itematic</span>
      </div>

      {/* Role badge */}
      <div className="px-5 py-3 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-mono font-bold text-primary">MS</div>
          <div>
            <p className="text-xs font-mono text-foreground font-medium">Maria Santos</p>
            <p className="text-[10px] font-mono text-primary tracking-wider">ADMIN</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2">
        <p className="px-3 py-2 text-[9px] font-mono font-semibold tracking-widest text-muted-foreground uppercase">Navigation</p>
        {NAV_ITEMS.map(({ tab, icon, label }) => (
          <button
            key={tab}
            onClick={() => onChange(tab)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-xs font-mono transition-all mb-0.5 text-left
              ${active === tab
                ? "bg-primary/10 text-primary border border-primary/20"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary border border-transparent"
              }`}
          >
            <span className={active === tab ? "text-primary" : ""}>{icon}</span>
            {label}
            {active === tab && <ChevronRight size={10} className="ml-auto" />}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-2 py-3 border-t border-sidebar-border">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
          <Settings size={14} /> Settings
        </button>
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded text-xs font-mono text-muted-foreground hover:text-red-400 transition-all">
          <LogOut size={14} /> Sign Out
        </button>
      </div>
    </div>
  );
}

// ─── METRIC CARD ──────────────────────────────────────────────────────────────
function MetricCard({ title, value, sub, icon, trend, trendUp }: {
  title: string; value: string; sub: string; icon: React.ReactNode; trend?: string; trendUp?: boolean
}) {
  return (
    <div className="bg-card border border-border rounded p-5 flex flex-col gap-3 hover:border-primary/20 transition-colors">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono font-semibold tracking-widest text-muted-foreground uppercase">{title}</span>
        <div className="w-7 h-7 rounded flex items-center justify-center bg-primary/10 text-primary">{icon}</div>
      </div>
      <div>
        <p className="text-2xl font-mono font-bold text-foreground">{value}</p>
        <p className="text-xs font-mono text-muted-foreground mt-0.5">{sub}</p>
      </div>
      {trend && (
        <div className={`flex items-center gap-1 text-[11px] font-mono ${trendUp ? "text-emerald-400" : "text-red-400"}`}>
          {trendUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {trend}
        </div>
      )}
    </div>
  );
}

// ─── ADMIN DASHBOARD ─────────────────────────────────────────────────────────
function AdminDashboard() {
  const lowStock = PRODUCTS.filter(p => p.stock <= p.reorder);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-card border border-border rounded p-3 font-mono text-xs">
        <p className="text-muted-foreground mb-2">{label}</p>
        {payload.map((entry: any) => (
          <p key={entry.dataKey} style={{ color: entry.color }}>
            {entry.name}: {fmt(entry.value)}
          </p>
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-mono font-bold text-foreground">Dashboard Overview</h1>
          <p className="text-xs font-mono text-muted-foreground mt-0.5">Saturday, June 21, 2026</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 bg-card border border-border rounded px-3 py-2 text-xs font-mono text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all">
            <Bell size={12} /> <span className="w-4 h-4 rounded-full bg-red-500 text-white text-[9px] flex items-center justify-center">4</span>
          </button>
          <button className="flex items-center gap-2 bg-primary text-primary-foreground rounded px-3 py-2 text-xs font-mono font-semibold hover:bg-primary/90 transition-all">
            <Plus size={12} /> New Sale
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard title="Gross Revenue" value="₱247,400" sub="August 2026" icon={<DollarSign size={14} />} trend="+9.7% vs last month" trendUp />
        <MetricCard title="Net Profit" value="₱169,200" sub="After expenses" icon={<TrendingUp size={14} />} trend="+11.3% vs last month" trendUp />
        <MetricCard title="Low Stock Alerts" value={`${lowStock.length}`} sub="Items below reorder level" icon={<AlertTriangle size={14} />} trend="Requires attention" trendUp={false} />
        <MetricCard title="Transactions" value="1,847" sub="This month" icon={<ShoppingCart size={14} />} trend="+6.2% vs last month" trendUp />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Revenue chart */}
        <div className="xl:col-span-2 bg-card border border-border rounded p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-xs font-mono font-semibold text-foreground tracking-wide">Revenue Trends</h3>
              <p className="text-[10px] font-mono text-muted-foreground mt-0.5">Jan – Aug 2026</p>
            </div>
            <div className="flex items-center gap-3 text-[10px] font-mono text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-primary inline-block" />Gross</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />Net</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="grossGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d98b" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#00d98b" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="netGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: "#5c607a", fontSize: 10, fontFamily: "Geist Mono" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#5c607a", fontSize: 10, fontFamily: "Geist Mono" }} axisLine={false} tickLine={false} tickFormatter={(v) => `₱${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="gross" name="Gross" stroke="#00d98b" strokeWidth={1.5} fill="url(#grossGrad)" dot={false} />
              <Area type="monotone" dataKey="net" name="Net" stroke="#3b82f6" strokeWidth={1.5} fill="url(#netGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly bar */}
        <div className="bg-card border border-border rounded p-5">
          <h3 className="text-xs font-mono font-semibold text-foreground tracking-wide mb-1">Weekly Transactions</h3>
          <p className="text-[10px] font-mono text-muted-foreground mb-5">This week</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "#5c607a", fontSize: 10, fontFamily: "Geist Mono" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#5c607a", fontSize: 10, fontFamily: "Geist Mono" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="sales" name="Sales" fill="#00d98b" fillOpacity={0.7} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Low stock */}
      <div className="bg-card border border-border rounded">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <AlertTriangle size={14} className="text-amber-400" />
            <h3 className="text-xs font-mono font-semibold text-foreground tracking-wide">Low Stock Warnings</h3>
            <span className="px-1.5 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[9px] font-mono rounded">{lowStock.length} critical</span>
          </div>
          <button className="text-[10px] font-mono text-primary hover:underline">View All</button>
        </div>
        <div className="divide-y divide-border">
          {lowStock.map(p => (
            <div key={p.id} className="flex items-center justify-between px-5 py-3 hover:bg-secondary/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded overflow-hidden bg-secondary border border-border">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-xs font-mono font-medium text-foreground">{p.name}</p>
                  <p className="text-[10px] font-mono text-muted-foreground">{p.sku} · {p.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-xs font-mono text-red-400 font-bold">{p.stock} units</p>
                  <p className="text-[10px] font-mono text-muted-foreground">Reorder at {p.reorder}</p>
                </div>
                <button className="flex items-center gap-1.5 bg-primary/10 text-primary border border-primary/20 text-[10px] font-mono px-2.5 py-1.5 rounded hover:bg-primary hover:text-primary-foreground transition-all">
                  <Plus size={10} /> Restock
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MANAGE PRODUCTS ─────────────────────────────────────────────────────────
function ManageProducts() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const categories = ["All", ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  const filtered = PRODUCTS.filter(p =>
    (cat === "All" || p.category === cat) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-mono font-bold text-foreground">Manage Products</h1>
          <p className="text-xs font-mono text-muted-foreground">{PRODUCTS.length} products in catalog</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-primary-foreground rounded px-3 py-2 text-xs font-mono font-semibold hover:bg-primary/90 transition-all">
          <Plus size={12} /> Add Product
        </button>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-card border border-border rounded px-3 py-2 flex-1 max-w-xs">
          <Search size={12} className="text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." className="bg-transparent text-xs font-mono text-foreground placeholder:text-muted-foreground outline-none flex-1" />
        </div>
        <div className="flex items-center gap-1">
          {categories.map(c => (
            <button key={c} onClick={() => setCat(c)} className={`px-3 py-1.5 text-[10px] font-mono rounded border transition-all ${cat === c ? "bg-primary/10 text-primary border-primary/30" : "bg-card text-muted-foreground border-border hover:text-foreground"}`}>{c}</button>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
              {["Product", "SKU", "Category", "Price", "Stock", "Status", ""].map(h => (
                <th key={h} className="px-4 py-3 text-left text-[9px] font-mono font-semibold tracking-widest text-muted-foreground uppercase">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map(p => (
              <tr key={p.id} className="hover:bg-secondary/20 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded overflow-hidden bg-secondary border border-border shrink-0">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-xs font-mono text-foreground font-medium">{p.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-[10px] font-mono text-muted-foreground">{p.sku}</td>
                <td className="px-4 py-3"><Badge label={p.category} variant="muted" /></td>
                <td className="px-4 py-3 text-xs font-mono text-foreground font-medium">{fmt(p.price)}</td>
                <td className="px-4 py-3 text-xs font-mono">
                  <span className={p.stock <= p.reorder ? "text-red-400 font-bold" : "text-foreground"}>{p.stock}</span>
                  <span className="text-muted-foreground text-[10px]"> / {p.reorder}</span>
                </td>
                <td className="px-4 py-3">
                  <Badge label={p.stock <= p.reorder ? "Low Stock" : "OK"} variant={p.stock <= p.reorder ? "danger" : "success"} />
                </td>
                <td className="px-4 py-3">
                  <button className="text-muted-foreground hover:text-primary transition-colors">
                    <Edit2 size={12} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── MANAGE INVENTORY ────────────────────────────────────────────────────────
function ManageInventory() {
  const low = PRODUCTS.filter(p => p.stock <= p.reorder);
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-lg font-mono font-bold text-foreground">Inventory Management</h1>
        <p className="text-xs font-mono text-muted-foreground">{low.length} items require restocking</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded p-4">
          <p className="text-[10px] font-mono font-semibold tracking-widest text-muted-foreground uppercase mb-2">Total SKUs</p>
          <p className="text-3xl font-mono font-bold text-foreground">{PRODUCTS.length}</p>
        </div>
        <div className="bg-card border border-border rounded p-4">
          <p className="text-[10px] font-mono font-semibold tracking-widest text-muted-foreground uppercase mb-2">Low Stock</p>
          <p className="text-3xl font-mono font-bold text-amber-400">{low.length}</p>
        </div>
        <div className="bg-card border border-border rounded p-4">
          <p className="text-[10px] font-mono font-semibold tracking-widest text-muted-foreground uppercase mb-2">Total Units</p>
          <p className="text-3xl font-mono font-bold text-foreground">{PRODUCTS.reduce((s, p) => s + p.stock, 0)}</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <h3 className="text-xs font-mono font-semibold text-foreground">Stock Levels</h3>
          <button className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground hover:text-foreground border border-border rounded px-2.5 py-1.5 transition-all">
            <Filter size={10} /> Filter
          </button>
        </div>
        <div className="divide-y divide-border">
          {PRODUCTS.map(p => {
            const pct = Math.min(100, (p.stock / (p.reorder * 2)) * 100);
            const isLow = p.stock <= p.reorder;
            return (
              <div key={p.id} className="px-5 py-3 flex items-center gap-4 hover:bg-secondary/20 transition-colors">
                <div className="w-7 h-7 rounded overflow-hidden bg-secondary border border-border shrink-0">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-mono text-foreground truncate">{p.name}</span>
                    <span className={`text-xs font-mono font-bold ml-2 shrink-0 ${isLow ? "text-red-400" : "text-emerald-400"}`}>{p.stock} units</span>
                  </div>
                  <div className="w-full h-1 bg-secondary rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all ${isLow ? "bg-red-500" : "bg-primary"}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
                {isLow && (
                  <button className="shrink-0 flex items-center gap-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-mono px-2.5 py-1.5 rounded hover:bg-amber-500 hover:text-primary-foreground transition-all">
                    <Plus size={10} /> Restock
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── MANAGE USERS ────────────────────────────────────────────────────────────
function ManageUsers() {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "" });

  const toggle = (id: number) => setUsers(us => us.map(u => u.id === id ? { ...u, active: !u.active } : u));
  const save = () => {
    if (!form.firstName || !form.email) return;
    setUsers(us => [...us, { id: Date.now(), name: `${form.firstName} ${form.lastName}`, email: form.email, role: "Associate", active: true }]);
    setForm({ firstName: "", lastName: "", email: "" });
    setShowModal(false);
  };

  return (
    <div className="flex flex-col gap-5 relative">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-mono font-bold text-foreground">Manage Users</h1>
          <p className="text-xs font-mono text-muted-foreground">{users.filter(u => u.active).length} active users</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-primary text-primary-foreground rounded px-3 py-2 text-xs font-mono font-semibold hover:bg-primary/90 transition-all">
          <UserPlus size={12} /> Add Associate
        </button>
      </div>

      <div className="bg-card border border-border rounded overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-secondary/30">
              {["Name", "Email", "Role", "Status", "Actions"].map(h => (
                <th key={h} className="px-5 py-3 text-left text-[9px] font-mono font-semibold tracking-widest text-muted-foreground uppercase">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.map(u => (
              <tr key={u.id} className="hover:bg-secondary/20 transition-colors">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-mono font-bold text-primary">
                      {u.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                    </div>
                    <span className="text-xs font-mono text-foreground font-medium">{u.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-xs font-mono text-muted-foreground">{u.email}</td>
                <td className="px-5 py-3"><Badge label={u.role} variant={u.role === "Admin" ? "default" : "muted"} /></td>
                <td className="px-5 py-3">
                  <Badge label={u.active ? "Active" : "Inactive"} variant={u.active ? "success" : "muted"} />
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => toggle(u.id)} className={`transition-colors ${u.active ? "text-primary hover:text-red-400" : "text-muted-foreground hover:text-primary"}`}>
                      {u.active ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
                    </button>
                    <button className="text-muted-foreground hover:text-primary transition-colors"><Edit2 size={12} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-card border border-border rounded w-full max-w-md mx-4">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
              <h3 className="text-sm font-mono font-bold text-foreground">Add New Associate</h3>
              <button onClick={() => setShowModal(false)} className="text-muted-foreground hover:text-foreground transition-colors"><X size={14} /></button>
            </div>
            <div className="px-6 py-5 flex flex-col gap-4">
              <p className="text-[11px] font-mono text-muted-foreground leading-relaxed">
                Enter the associate's details. Authentication is handled via Google SSO — no password required.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-mono font-semibold tracking-widest text-muted-foreground uppercase block mb-1.5">First Name</label>
                  <input value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} placeholder="Maria" className="w-full bg-secondary border border-border rounded px-3 py-2 text-xs font-mono text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-colors" />
                </div>
                <div>
                  <label className="text-[10px] font-mono font-semibold tracking-widest text-muted-foreground uppercase block mb-1.5">Last Name</label>
                  <input value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} placeholder="Santos" className="w-full bg-secondary border border-border rounded px-3 py-2 text-xs font-mono text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-colors" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-mono font-semibold tracking-widest text-muted-foreground uppercase block mb-1.5">Authorized Email Address</label>
                <input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="maria.santos@email.com" type="email" className="w-full bg-secondary border border-border rounded px-3 py-2 text-xs font-mono text-foreground placeholder:text-muted-foreground outline-none focus:border-primary/50 transition-colors" />
                <p className="text-[10px] font-mono text-muted-foreground mt-1.5">This email must match the associate's Google account.</p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-border">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-xs font-mono text-muted-foreground hover:text-foreground border border-border rounded hover:border-primary/30 transition-all">Cancel</button>
              <button onClick={save} className="px-4 py-2 text-xs font-mono font-semibold bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-all">Save Associate</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── SALES ANALYTICS ─────────────────────────────────────────────────────────
function SalesAnalytics() {
  const catData = [
    { name: "Snacks", value: 84200, pct: 34 },
    { name: "Drinks", value: 71600, pct: 29 },
    { name: "Grains", value: 49800, pct: 20 },
    { name: "Canned", value: 41800, pct: 17 },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-card border border-border rounded p-3 font-mono text-xs">
        <p className="text-muted-foreground mb-1">{label}</p>
        {payload.map((e: any) => (
          <p key={e.dataKey} style={{ color: e.color }}>{e.name}: {fmt(e.value)}</p>
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-lg font-mono font-bold text-foreground">Sales Analytics</h1>
        <p className="text-xs font-mono text-muted-foreground">Year-to-date performance · 2026</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "YTD Revenue", val: "₱1.31M", delta: "+18.4%", up: true },
          { label: "YTD Net Profit", val: "₱854K", delta: "+21.2%", up: true },
          { label: "Avg. Daily Sales", val: "₱7,240", delta: "+9.7%", up: true },
          { label: "Return Rate", val: "0.8%", delta: "-0.2%", up: true },
        ].map(m => (
          <div key={m.label} className="bg-card border border-border rounded p-4">
            <p className="text-[9px] font-mono font-semibold tracking-widest text-muted-foreground uppercase mb-2">{m.label}</p>
            <p className="text-xl font-mono font-bold text-foreground">{m.val}</p>
            <p className={`text-[10px] font-mono mt-1 flex items-center gap-1 ${m.up ? "text-emerald-400" : "text-red-400"}`}>
              {m.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}{m.delta}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-card border border-border rounded p-5">
          <h3 className="text-xs font-mono font-semibold text-foreground mb-5">Monthly Revenue Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={revenueData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: "#5c607a", fontSize: 10, fontFamily: "Geist Mono" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#5c607a", fontSize: 10, fontFamily: "Geist Mono" }} axisLine={false} tickLine={false} tickFormatter={v => `₱${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="gross" name="Gross" fill="#00d98b" fillOpacity={0.6} radius={[2, 2, 0, 0]} />
              <Bar dataKey="net" name="Net" fill="#3b82f6" fillOpacity={0.6} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border rounded p-5">
          <h3 className="text-xs font-mono font-semibold text-foreground mb-4">Top Categories</h3>
          <div className="flex flex-col gap-4">
            {catData.map((c, i) => (
              <div key={c.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono text-muted-foreground">#{i + 1}</span>
                    <span className="text-xs font-mono text-foreground">{c.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-foreground">{fmt(c.value)}</span>
                    <span className="text-[10px] font-mono text-muted-foreground ml-1">{c.pct}%</span>
                  </div>
                </div>
                <div className="w-full h-1 bg-secondary rounded-full">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${c.pct}%`, opacity: 1 - i * 0.15 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SUPPLIERS ───────────────────────────────────────────────────────────────
function ViewSuppliers() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-mono font-bold text-foreground">Suppliers</h1>
          <p className="text-xs font-mono text-muted-foreground">{SUPPLIERS.length} registered suppliers</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-primary-foreground rounded px-3 py-2 text-xs font-mono font-semibold hover:bg-primary/90 transition-all">
          <Plus size={12} /> Add Supplier
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {SUPPLIERS.map(s => (
          <div key={s.id} className="bg-card border border-border rounded p-5 hover:border-primary/20 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-sm font-mono font-bold text-foreground">{s.name}</h3>
                <p className="text-xs font-mono text-muted-foreground mt-0.5">Contact: {s.contact}</p>
              </div>
              <Badge label={s.status} variant={s.status === "Active" ? "success" : "muted"} />
            </div>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {s.categories.map(c => <Badge key={c} label={c} variant="muted" />)}
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground border-t border-border pt-3">
              <span>Last order: {s.lastOrder}</span>
              <button className="text-primary hover:underline">View Orders</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ADMIN VIEW ───────────────────────────────────────────────────────────────
function AdminView({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<AdminTab>("dashboard");

  const content: Record<AdminTab, React.ReactNode> = {
    dashboard: <AdminDashboard />,
    products: <ManageProducts />,
    inventory: <ManageInventory />,
    users: <ManageUsers />,
    analytics: <SalesAnalytics />,
    suppliers: <ViewSuppliers />,
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden font-[Inter,sans-serif]">
      <AdminSidebar active={tab} onChange={setTab} onLogout={onLogout} />
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-6 py-6">
          {content[tab]}
        </div>
      </main>
    </div>
  );
}

// ─── ASSOCIATE POS ────────────────────────────────────────────────────────────
function AssociatePOS({ onLogout }: { onLogout: () => void }) {
  const [activeCat, setActiveCat] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [payMethod, setPayMethod] = useState<"Cash" | "GCash">("Cash");
  const [search, setSearch] = useState("");
  const [txnDone, setTxnDone] = useState(false);
  const [cashInput, setCashInput] = useState("");

  const cats = ["All", ...Array.from(new Set(PRODUCTS.map(p => p.category)))];
  const filtered = PRODUCTS.filter(p =>
    (activeCat === "All" || p.category === activeCat) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (p: Product) => {
    setCart(c => {
      const ex = c.find(i => i.id === p.id);
      if (ex) return c.map(i => i.id === p.id && i.qty < i.stock ? { ...i, qty: i.qty + 1 } : i);
      return [...c, { id: p.id, name: p.name, price: p.price, qty: 1, stock: p.stock, image: p.image }];
    });
  };

  const adjust = (id: number, delta: number) => {
    setCart(c => c.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter(i => i.qty > 0));
  };

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = subtotal >= 1000 ? subtotal * 0.05 : 0;
  const total = subtotal - discount;
  const change = parseFloat(cashInput || "0") - total;

  const process = () => {
    if (!cart.length) return;
    setTxnDone(true);
    setTimeout(() => { setTxnDone(false); setCart([]); setCashInput(""); }, 3000);
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden font-[Inter,sans-serif]">
      {/* Left: Product Browser */}
      <div className="flex flex-col flex-1 min-w-0 border-r border-border">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-sidebar shrink-0">
          <div className="flex items-center gap-2">
            <Boxes size={16} className="text-primary" />
            <span className="font-mono font-bold text-sm tracking-widest text-foreground uppercase">Itematic</span>
            <span className="text-[10px] font-mono text-primary bg-primary/10 border border-primary/20 px-1.5 py-0.5 rounded tracking-wider">POS</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
              <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-[9px] font-mono font-bold text-primary">JC</div>
              Juan dela Cruz — Associate
            </div>
            <button onClick={onLogout} className="text-[10px] font-mono text-muted-foreground hover:text-red-400 transition-colors flex items-center gap-1"><LogOut size={11} /></button>
          </div>
        </div>

        {/* Search + Categories */}
        <div className="px-4 pt-4 pb-3 shrink-0 border-b border-border bg-background">
          <div className="flex items-center gap-2 bg-card border border-border rounded px-3 py-2 mb-3">
            <Search size={12} className="text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." className="bg-transparent text-xs font-mono text-foreground placeholder:text-muted-foreground outline-none flex-1" />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {cats.map(c => (
              <button key={c} onClick={() => setActiveCat(c)} className={`px-2.5 py-1 text-[10px] font-mono rounded border transition-all ${activeCat === c ? "bg-primary/10 text-primary border-primary/30" : "bg-card text-muted-foreground border-border hover:text-foreground"}`}>{c}</button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
            {filtered.map(p => {
              const outOfStock = p.stock === 0;
              return (
                <button
                  key={p.id}
                  onClick={() => !outOfStock && addToCart(p)}
                  disabled={outOfStock}
                  className={`bg-card border rounded text-left overflow-hidden transition-all group relative
                    ${outOfStock ? "opacity-40 cursor-not-allowed border-border" : "border-border hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 cursor-pointer"}`}
                >
                  <div className="h-28 overflow-hidden bg-secondary relative">
                    <img src={p.image} alt={p.name} className={`w-full h-full object-cover transition-transform duration-300 ${!outOfStock ? "group-hover:scale-105" : ""}`} />
                    {p.stock <= p.reorder && !outOfStock && (
                      <div className="absolute top-2 right-2 bg-amber-500/90 text-amber-950 text-[8px] font-mono font-bold px-1.5 py-0.5 rounded">LOW</div>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-mono font-medium text-foreground leading-tight mb-1">{p.name}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-mono font-bold text-primary">{fmt(p.price)}</span>
                      <span className="text-[9px] font-mono text-muted-foreground">{p.stock} left</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Cart */}
      <div className="w-80 flex flex-col bg-sidebar shrink-0">
        <div className="px-5 py-3.5 border-b border-border">
          <h2 className="text-xs font-mono font-bold text-foreground tracking-wide flex items-center gap-2">
            <ShoppingCart size={13} className="text-primary" /> Cart
            {cart.length > 0 && (
              <span className="ml-auto text-[9px] bg-primary/10 text-primary border border-primary/20 font-mono px-1.5 py-0.5 rounded">{cart.reduce((s, i) => s + i.qty, 0)} items</span>
            )}
          </h2>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-center px-6">
              <ShoppingCart size={28} className="text-muted-foreground/30" />
              <p className="text-[11px] font-mono text-muted-foreground">No items in cart.<br />Tap a product to add it.</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {cart.map(item => (
                <div key={item.id} className="px-4 py-3 flex items-center gap-3">
                  <div className="w-8 h-8 rounded overflow-hidden bg-secondary border border-border shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-mono text-foreground truncate leading-tight">{item.name}</p>
                    <p className="text-[10px] font-mono text-primary">{fmt(item.price)}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button onClick={() => adjust(item.id, -1)} className="w-5 h-5 rounded bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all">
                      <Minus size={8} />
                    </button>
                    <span className="w-5 text-center text-[11px] font-mono font-bold text-foreground">{item.qty}</span>
                    <button onClick={() => adjust(item.id, 1)} className="w-5 h-5 rounded bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all">
                      <Plus size={8} />
                    </button>
                  </div>
                  <p className="text-[11px] font-mono font-bold text-foreground w-12 text-right shrink-0">{fmt(item.price * item.qty)}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="border-t border-border px-4 pt-4 pb-2">
          <div className="space-y-1.5 mb-4">
            <div className="flex justify-between text-[11px] font-mono text-muted-foreground">
              <span>Subtotal</span><span className="text-foreground">{fmt(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[11px] font-mono text-emerald-400">
                <span>Discount (5%)</span><span>-{fmt(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-mono font-bold text-foreground border-t border-border pt-2 mt-2">
              <span>TOTAL</span><span className="text-primary">{fmt(total)}</span>
            </div>
          </div>

          {/* Payment Method */}
          <p className="text-[9px] font-mono font-semibold tracking-widest text-muted-foreground uppercase mb-2">Payment Method</p>
          <div className="grid grid-cols-2 gap-1.5 mb-3">
            {(["Cash", "GCash"] as const).map(m => (
              <button key={m} onClick={() => setPayMethod(m)}
                className={`flex items-center justify-center gap-1.5 py-2 text-[11px] font-mono rounded border transition-all ${payMethod === m ? "bg-primary/10 text-primary border-primary/30" : "bg-secondary text-muted-foreground border-border hover:text-foreground"}`}
              >
                {m === "Cash" ? <CreditCard size={11} /> : <Smartphone size={11} />} {m}
              </button>
            ))}
          </div>

          {payMethod === "Cash" && (
            <div className="mb-3">
              <div className="flex items-center gap-2 bg-secondary border border-border rounded px-3 py-2">
                <span className="text-[10px] font-mono text-muted-foreground">₱</span>
                <input value={cashInput} onChange={e => setCashInput(e.target.value.replace(/[^0-9.]/g, ""))} placeholder="Cash tendered" className="bg-transparent text-xs font-mono text-foreground placeholder:text-muted-foreground outline-none flex-1" />
              </div>
              {cashInput && parseFloat(cashInput) >= total && (
                <p className="text-[10px] font-mono text-emerald-400 mt-1">Change: {fmt(Math.max(0, change))}</p>
              )}
            </div>
          )}

          <button
            onClick={process}
            disabled={!cart.length}
            className="w-full py-3 bg-primary text-primary-foreground font-mono font-bold text-sm rounded tracking-wider flex items-center justify-center gap-2 hover:bg-primary/90 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {txnDone ? (
              <><CheckCircle size={14} /> Transaction Complete</>
            ) : (
              <><ShoppingCart size={14} /> Process Transaction</>
            )}
          </button>
          {discount > 0 && <p className="text-[9px] font-mono text-emerald-400 text-center mt-1.5">5% discount applied on orders ₱1,000+</p>}
        </div>

        {/* Recent transactions */}
        <div className="border-t border-border px-4 py-3">
          <p className="text-[9px] font-mono font-semibold tracking-widest text-muted-foreground uppercase mb-2">Recent</p>
          {[
            { ref: "#TXN-1847", total: "₱324", method: "Cash", time: "11:42 AM" },
            { ref: "#TXN-1846", total: "₱1,140", method: "GCash", time: "11:38 AM" },
            { ref: "#TXN-1845", total: "₱85", method: "Cash", time: "11:30 AM" },
          ].map(t => (
            <div key={t.ref} className="flex items-center justify-between py-1.5 text-[10px] font-mono">
              <span className="text-muted-foreground">{t.ref}</span>
              <span className="text-foreground font-medium">{t.total}</span>
              <span className="text-muted-foreground">{t.method}</span>
              <span className="text-muted-foreground">{t.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [role, setRole] = useState<"admin" | "associate">("admin");

  const handleLogin = (r: "admin" | "associate") => {
    setRole(r);
    setScreen(r === "admin" ? "admin" : "associate");
  };

  if (screen === "login") return <LoginScreen onLogin={handleLogin} />;
  if (screen === "associate") return <AssociatePOS onLogout={() => setScreen("login")} />;
  return <AdminView onLogout={() => setScreen("login")} />;
}
