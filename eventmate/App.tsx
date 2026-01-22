
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link, useNavigate, useLocation } from 'react-router-dom';
import { User, UserRole, Event, Booking, Review, Notification } from './types';
import { INITIAL_EVENTS, INITIAL_REVIEWS, INITIAL_NOTIFICATIONS } from './store';
import { 
  Home, 
  Calendar, 
  BookOpen, 
  User as UserIcon, 
  PlusCircle, 
  Settings, 
  LogOut, 
  Bell, 
  Search, 
  ChevronRight,
  Star,
  CheckCircle,
  CreditCard,
  QrCode,
  LayoutDashboard,
  ShieldCheck,
  Menu,
  X
} from 'lucide-react';

// --- Context ---
interface AuthContextType {
  user: User | null;
  login: (email: string, role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

// --- Helper Components ---
const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button', disabled = false }: any) => {
  const base = "px-4 py-2 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2";
  const variants: any = {
    primary: "bg-cyan-500 hover:bg-cyan-600 text-white disabled:bg-slate-300",
    secondary: "bg-slate-100 hover:bg-slate-200 text-slate-700",
    outline: "border-2 border-slate-200 hover:border-cyan-500 hover:text-cyan-600 text-slate-600",
    danger: "bg-red-500 hover:bg-red-600 text-white"
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const Card = ({ children, className = '' }: any) => (
  <div className={`bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden ${className}`}>
    {children}
  </div>
);

// --- Layout Wrapper ---
// Added optional children to the type definition to resolve TS missing children errors
const AppLayout = ({ children, title }: { children?: React.ReactNode, title?: string }) => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const menuItems = user?.role === UserRole.ADMIN 
    ? [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
        { name: 'Events', icon: Calendar, path: '/admin/events' },
        { name: 'Bookings', icon: BookOpen, path: '/admin/bookings' },
        { name: 'Feedback', icon: Star, path: '/admin/reviews' },
        { name: 'Settings', icon: Settings, path: '/settings' },
      ]
    : [
        { name: 'Explore', icon: Home, path: '/user' },
        { name: 'My Bookings', icon: BookOpen, path: '/user/bookings' },
        { name: 'Reminders', icon: Bell, path: '/user/notifications' },
        { name: 'Profile', icon: UserIcon, path: '/profile' },
      ];

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transition-transform duration-300 transform
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0
      `}>
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-cyan-500 rounded-xl flex items-center justify-center text-white">
              <Calendar size={24} />
            </div>
            <span className="text-xl font-bold text-slate-800">EventMaster</span>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  location.pathname === item.path 
                    ? 'bg-cyan-50 text-cyan-600 font-semibold' 
                    : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <item.icon size={20} />
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 w-full p-6 border-t border-slate-100">
          <button 
            onClick={logout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-slate-500" onClick={() => setSidebarOpen(true)}>
              <Menu size={24} />
            </button>
            <h1 className="text-lg font-bold text-slate-800 hidden md:block">{title || "Dashboard"}</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative group cursor-pointer">
              <Bell size={20} className="text-slate-500" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </div>
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-700">{user?.name}</p>
                <p className="text-xs text-slate-400 capitalize">{user?.role.toLowerCase()}</p>
              </div>
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.id}`} className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200" alt="Avatar" />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

// --- Views ---

const LoginView = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      // Mock login logic
      const role = email.includes('admin') ? UserRole.ADMIN : UserRole.USER;
      login(email, role);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-cyan-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 shadow-xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
            <Calendar size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Welcome Back</h2>
          <p className="text-slate-500">Sign in to manage your events</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all"
              placeholder="email@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all"
              placeholder="••••••••"
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded text-cyan-500" />
              <span className="text-slate-500">Remember me</span>
            </label>
            <a href="#" className="text-cyan-600 font-medium">Forgot Password?</a>
          </div>
          <Button type="submit" className="w-full py-4 text-lg" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </Button>
        </form>

        <p className="text-center mt-6 text-slate-500 text-sm">
          Don't have an account? <Link to="/register" className="text-cyan-600 font-semibold">Sign Up</Link>
        </p>
        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400">Hint: Use 'admin@test.com' for Admin Role</p>
        </div>
      </Card>
    </div>
  );
};

const UserExploreView = ({ events }: { events: Event[] }) => {
  const [filter, setFilter] = useState('');
  const filteredEvents = events.filter(e => e.title.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="space-y-8">
      <div className="relative">
        <div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Discover Amazing Events Near You</h2>
            <p className="text-cyan-100 mb-8 text-lg">Browse through hundreds of tech talks, music festivals, and culinary workshops happening this month.</p>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input 
                type="text" 
                placeholder="Search events, categories, locations..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl text-slate-800 outline-none"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </div>
          </div>
          <div className="absolute right-0 bottom-0 w-1/3 opacity-20 pointer-events-none">
             <Calendar size={300} strokeWidth={0.5} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map(event => (
          <Link to={`/event/${event.id}`} key={event.id}>
            <Card className="group cursor-pointer hover:shadow-md transition-all h-full">
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={event.imageUrl} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  alt={event.title} 
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-cyan-600">
                  ${event.price.toFixed(2)}
                </div>
              </div>
              <div className="p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-500 mb-2 block">{event.category}</span>
                <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-cyan-600 transition-colors line-clamp-1">{event.title}</h3>
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                  <Calendar size={14} />
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-50">
                   <div className="flex items-center gap-1 text-xs text-slate-400">
                     <UserIcon size={12} />
                     <span>{event.capacity} seats left</span>
                   </div>
                   <span className="text-cyan-600 text-sm font-bold flex items-center gap-1">
                     View Details <ChevronRight size={14} />
                   </span>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

const EventDetailsView = ({ events }: { events: Event[] }) => {
  // Using useLocation or similar for ID or passed through props.
  return null; // Implemented inside App component below for context access
};

const SeatSelectionView = ({ event, onConfirm }: { event: Event, onConfirm: (seats: string[]) => void }) => {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  
  const toggleSeat = (id: string) => {
    if (selectedSeats.includes(id)) {
      setSelectedSeats(selectedSeats.filter(s => s !== id));
    } else {
      setSelectedSeats([...selectedSeats, id]);
    }
  };

  const rows = ['A', 'B', 'C', 'D', 'E'];
  const cols = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <Card className="p-8">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-10">
          <div className="w-full h-2 bg-slate-200 rounded-full mb-2"></div>
          <p className="text-xs text-slate-400 uppercase tracking-widest">Stage / Screen</p>
        </div>

        <div className="grid gap-4 justify-center">
          {rows.map(row => (
            <div key={row} className="flex gap-4 items-center">
              <span className="w-4 text-xs font-bold text-slate-400">{row}</span>
              <div className="flex gap-2">
                {cols.map(col => {
                  const seatId = `${row}${col}`;
                  const isSelected = selectedSeats.includes(seatId);
                  const isReserved = Math.random() < 0.1; // Simulated random reserved seats
                  return (
                    <button
                      key={seatId}
                      disabled={isReserved}
                      onClick={() => toggleSeat(seatId)}
                      className={`
                        w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold transition-all
                        ${isReserved ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 
                          isSelected ? 'bg-cyan-500 text-white scale-110 shadow-lg ring-2 ring-cyan-200' : 
                          'bg-cyan-50 text-cyan-600 hover:bg-cyan-100'}
                      `}
                    >
                      {col}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center gap-8 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-cyan-50"></div>
            <span className="text-slate-500">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-cyan-500"></div>
            <span className="text-slate-500">Selected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-slate-200"></div>
            <span className="text-slate-500">Reserved</span>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-xs uppercase font-bold mb-1">Total Amount</p>
            <p className="text-2xl font-bold text-slate-800">${(selectedSeats.length * event.price).toFixed(2)}</p>
          </div>
          <Button 
            disabled={selectedSeats.length === 0} 
            onClick={() => onConfirm(selectedSeats)}
            className="px-8 py-3"
          >
            Confirm Seats
          </Button>
        </div>
      </div>
    </Card>
  );
};

const PaymentView = ({ amount, onPay }: { amount: number, onPay: () => void }) => {
  const [method, setMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onPay();
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <Card className="p-8 max-w-lg mx-auto">
      <h3 className="text-xl font-bold text-slate-800 mb-6">Payment Method</h3>
      <div className="space-y-3 mb-8">
        {[
          { id: 'card', name: 'Credit / Debit Card', icon: CreditCard },
          { id: 'upi', name: 'UPI Payment', icon: ShieldCheck },
          { id: 'wallet', name: 'Digital Wallet', icon: BookOpen }
        ].map((m) => (
          <label 
            key={m.id}
            className={`
              flex items-center gap-4 p-4 border rounded-2xl cursor-pointer transition-all
              ${method === m.id ? 'border-cyan-500 bg-cyan-50' : 'border-slate-100 hover:border-slate-200'}
            `}
          >
            <input 
              type="radio" 
              name="payment" 
              className="w-4 h-4 text-cyan-500" 
              checked={method === m.id}
              onChange={() => setMethod(m.id)}
            />
            <div className="p-2 bg-white rounded-lg border border-slate-100">
               <m.icon size={20} className={method === m.id ? 'text-cyan-600' : 'text-slate-400'} />
            </div>
            <span className="font-medium text-slate-700">{m.name}</span>
          </label>
        ))}
      </div>

      <div className="bg-slate-50 p-6 rounded-2xl space-y-3 mb-8">
        <div className="flex justify-between text-slate-500 text-sm">
          <span>Ticket Subtotal</span>
          <span>${amount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-slate-500 text-sm">
          <span>Service Fee (10%)</span>
          <span>${(amount * 0.1).toFixed(2)}</span>
        </div>
        <div className="pt-3 border-t border-slate-200 flex justify-between font-bold text-slate-800">
          <span>Total Payable</span>
          <span>${(amount * 1.1).toFixed(2)}</span>
        </div>
      </div>

      <Button className="w-full py-4 text-lg" disabled={isProcessing} onClick={handlePay}>
        {isProcessing ? "Processing..." : `Pay $${(amount * 1.1).toFixed(2)}`}
      </Button>
    </Card>
  );
};

const SuccessTicketView = ({ booking, event }: { booking: Booking, event: Event }) => {
  return (
    <div className="max-w-md mx-auto">
      <Card className="overflow-hidden relative">
        <div className="bg-cyan-500 h-24 p-6 text-white flex items-center justify-between">
          <div>
            <h4 className="font-bold text-lg">E-TICKET</h4>
            <p className="text-cyan-100 text-xs">EventMaster Verified</p>
          </div>
          <Calendar size={24} className="opacity-50" />
        </div>
        
        <div className="p-8 space-y-6 relative">
          {/* Mock Tear Line */}
          <div className="absolute top-0 left-0 w-full flex justify-between px-2 -translate-y-1/2">
             <div className="w-4 h-4 bg-slate-50 rounded-full border border-slate-100"></div>
             <div className="w-4 h-4 bg-slate-50 rounded-full border border-slate-100"></div>
          </div>

          <div className="flex items-center gap-4">
             <img src={event.imageUrl} className="w-16 h-16 rounded-xl object-cover" alt="" />
             <div>
                <h3 className="font-bold text-slate-800 leading-tight">{event.title}</h3>
                <p className="text-slate-400 text-xs">{event.venue}</p>
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl">
             <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold">Date & Time</p>
                <p className="text-xs font-bold text-slate-700">{new Date(event.date).toLocaleDateString()}</p>
             </div>
             <div>
                <p className="text-[10px] text-slate-400 uppercase font-bold">Seats</p>
                <p className="text-xs font-bold text-slate-700">{booking.seatNumbers.join(', ')}</p>
             </div>
          </div>

          <div className="flex flex-col items-center gap-4 pt-4 border-t border-dashed border-slate-200">
             <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm">
                <QrCode size={120} className="text-slate-800" />
             </div>
             <p className="text-xs text-slate-400 font-mono">{booking.id.toUpperCase()}</p>
          </div>
        </div>
      </Card>
      
      <div className="mt-8 text-center">
        <Link to="/user">
          <Button variant="secondary" className="px-8">Back to Explore</Button>
        </Link>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [events, setEvents] = useState<Event[]>(INITIAL_EVENTS);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);

  // Persistence simulation
  useEffect(() => {
    const savedUser = localStorage.getItem('em_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const login = (email: string, role: UserRole) => {
    const newUser = { 
      id: role === UserRole.ADMIN ? 'admin-1' : 'user-1', 
      name: email.split('@')[0], 
      email, 
      role 
    };
    setUser(newUser);
    localStorage.setItem('em_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('em_user');
  };

  // --- Router Handlers ---

  const AddEventForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
      title: '', date: '', venue: '', category: 'Technology', 
      price: 0, capacity: 50, description: '', visibility: 'Public' as 'Public' | 'Private'
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const newEvent: Event = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
        imageUrl: `https://picsum.photos/seed/${formData.title}/800/400`,
        createdBy: user?.id || 'admin'
      };
      setEvents([...events, newEvent]);
      navigate('/admin/events');
    };

    return (
      <AppLayout title="Create New Event">
        <Card className="max-w-3xl mx-auto p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Event Title</label>
                <input 
                  type="text" required value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  placeholder="Enter event title"
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Date & Time</label>
                <input 
                  type="datetime-local" required value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Venue</label>
                <input 
                  type="text" required value={formData.venue}
                  onChange={e => setFormData({...formData, venue: e.target.value})}
                  placeholder="Where is it happening?"
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Category</label>
                <select 
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  <option>Technology</option>
                  <option>Music</option>
                  <option>Food</option>
                  <option>Art</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Price ($)</label>
                <input 
                  type="number" value={formData.price}
                  onChange={e => setFormData({...formData, price: Number(e.target.value)})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Capacity</label>
                <input 
                  type="number" value={formData.capacity}
                  onChange={e => setFormData({...formData, capacity: Number(e.target.value)})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Description</label>
              <textarea 
                rows={4} value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                placeholder="Tell attendees what to expect..."
                className="w-full px-4 py-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="secondary" onClick={() => navigate('/admin/events')}>Cancel</Button>
              <Button type="submit" className="px-8">Create Event</Button>
            </div>
          </form>
        </Card>
      </AppLayout>
    );
  };

  const AdminDashboard = () => (
    <AppLayout title="Admin Overview">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Total Events', val: events.length, icon: Calendar, color: 'bg-blue-500' },
          { label: 'Total Bookings', val: bookings.length, icon: BookOpen, color: 'bg-cyan-500' },
          { label: 'Total Revenue', val: `$${bookings.reduce((a,b)=>a+b.totalAmount,0)}`, icon: CreditCard, color: 'bg-emerald-500' },
          { label: 'Pending Reviews', val: reviews.filter(r=>!r.approved).length, icon: Star, color: 'bg-amber-500' },
        ].map((stat, i) => (
          <Card key={i} className="p-6 flex items-center gap-4">
            <div className={`${stat.color} p-3 rounded-2xl text-white shadow-lg shadow-blue-100`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-400 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-800">{stat.val}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-800">Recent Events</h3>
            <Link to="/admin/events/new"><Button variant="primary" className="text-sm"><PlusCircle size={16} /> Add Event</Button></Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 text-slate-400 text-xs uppercase text-left">
                <tr>
                  <th className="px-6 py-4">Event</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {events.slice(0, 5).map(e => (
                  <tr key={e.id} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4 font-bold text-slate-700">{e.title}</td>
                    <td className="px-6 py-4 text-slate-500">{new Date(e.date).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-slate-700 font-medium">${e.price}</td>
                    <td className="px-6 py-4">
                      <span className="bg-cyan-100 text-cyan-600 px-2 py-1 rounded-full text-[10px] font-bold">ACTIVE</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-bold text-slate-800">Review Moderation</h3>
          </div>
          <div className="p-6 space-y-4">
            {reviews.map(rev => (
              <div key={rev.id} className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-slate-700 text-sm">{rev.userName}</span>
                  <div className="flex text-amber-400"><Star size={12} fill="currentColor" /></div>
                </div>
                <p className="text-xs text-slate-500 mb-3 line-clamp-2 italic">"{rev.comment}"</p>
                <div className="flex gap-2">
                  <Button variant="primary" className="flex-1 py-1 text-[10px]">Approve</Button>
                  <Button variant="secondary" className="flex-1 py-1 text-[10px]">Discard</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppLayout>
  );

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <Router>
        <Routes>
          <Route path="/" element={user ? <Navigate to={user.role === UserRole.ADMIN ? "/admin" : "/user"} /> : <LoginView />} />
          <Route path="/login" element={<LoginView />} />
          
          {/* User Routes */}
          <Route path="/user" element={
            user?.role === UserRole.USER ? (
              <AppLayout title="Explore Events">
                <UserExploreView events={events} />
              </AppLayout>
            ) : <Navigate to="/" />
          } />
          
          <Route path="/event/:id" element={
            <AppLayout title="Event Details">
               {/* Details Logic - Wrapped for simplicity */}
               <EventDetailWrapper events={events} setBookings={setBookings} bookings={bookings} />
            </AppLayout>
          } />

          <Route path="/user/bookings" element={
            <AppLayout title="My Bookings">
              <div className="max-w-4xl mx-auto space-y-4">
                {bookings.length === 0 ? (
                  <Card className="p-12 text-center text-slate-400">
                     <BookOpen size={48} className="mx-auto mb-4 opacity-20" />
                     <p>You haven't booked any events yet.</p>
                     <Link to="/user" className="text-cyan-600 font-bold mt-2 block">Browse Events</Link>
                  </Card>
                ) : (
                  bookings.map(b => {
                    const event = events.find(e => e.id === b.eventId);
                    return (
                      <Card key={b.id} className="flex flex-col md:flex-row items-center p-6 gap-6">
                        <img src={event?.imageUrl} className="w-full md:w-32 h-24 object-cover rounded-xl" alt="" />
                        <div className="flex-1 text-center md:text-left">
                          <h4 className="font-bold text-slate-800">{event?.title}</h4>
                          <p className="text-slate-500 text-sm">{new Date(event?.date || '').toLocaleString()}</p>
                          <p className="text-cyan-600 font-bold mt-2">Seats: {b.seatNumbers.join(', ')}</p>
                        </div>
                        <div className="flex flex-col gap-2 w-full md:w-auto">
                           <Button className="px-6 py-2">View Ticket</Button>
                           <Button variant="secondary" className="px-6 py-2">Review</Button>
                        </div>
                      </Card>
                    );
                  })
                )}
              </div>
            </AppLayout>
          } />

          <Route path="/user/notifications" element={
            <AppLayout title="Event Reminders">
              <div className="max-w-2xl mx-auto space-y-4">
                 {notifications.map(n => (
                   <Card key={n.id} className="p-6 flex items-start gap-4">
                      <div className="p-3 bg-cyan-100 text-cyan-600 rounded-xl">
                         <Bell size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="text-slate-800 font-medium mb-1">{n.message}</p>
                        <p className="text-xs text-slate-400">{new Date(n.sentTime).toLocaleDateString()}</p>
                      </div>
                      {!n.isRead && <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>}
                   </Card>
                 ))}
              </div>
            </AppLayout>
          } />

          {/* Admin Routes */}
          <Route path="/admin" element={user?.role === UserRole.ADMIN ? <AdminDashboard /> : <Navigate to="/" />} />
          <Route path="/admin/events" element={
            user?.role === UserRole.ADMIN ? (
              <AppLayout title="Manage Events">
                <div className="flex justify-end mb-6">
                  <Link to="/admin/events/new"><Button><PlusCircle size={20} /> New Event</Button></Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {events.map(e => (
                    <Card key={e.id} className="p-6">
                      <h4 className="font-bold text-slate-800 text-lg mb-2">{e.title}</h4>
                      <p className="text-slate-500 text-sm mb-4 line-clamp-2">{e.description}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                        <span className="text-xs text-slate-400">{e.visibility}</span>
                        <div className="flex gap-2">
                           <Button variant="secondary" className="p-2 h-9 w-9"><Settings size={16}/></Button>
                           <Button variant="danger" className="p-2 h-9 w-9"><X size={16}/></Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </AppLayout>
            ) : <Navigate to="/" />
          } />
          <Route path="/admin/events/new" element={user?.role === UserRole.ADMIN ? <AddEventForm /> : <Navigate to="/" />} />
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthContext.Provider>
  );
}

// Sub-component wrapper for ID handling in Event Detail view
const EventDetailWrapper = ({ events, setBookings, bookings }: any) => {
  const navigate = useNavigate();
  const pathParts = window.location.hash.split('/');
  const id = pathParts[pathParts.length - 1];
  const event = events.find((e: any) => e.id === id);
  const [step, setStep] = useState<'details' | 'seats' | 'payment' | 'success'>('details');
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [lastBooking, setLastBooking] = useState<any>(null);

  if (!event) return <div className="p-12 text-center text-slate-400">Event not found.</div>;

  if (step === 'success' && lastBooking) {
    return <SuccessTicketView event={event} booking={lastBooking} />;
  }

  if (step === 'payment') {
    return <PaymentView amount={selectedSeats.length * event.price} onPay={() => {
      const newBooking = {
        id: Math.random().toString(36).substr(2, 9),
        eventId: event.id,
        userId: 'user-1',
        seatNumbers: selectedSeats,
        totalAmount: selectedSeats.length * event.price * 1.1,
        paymentStatus: 'Paid',
        qrCodeUrl: 'MOCK_QR',
        bookingDate: new Date().toISOString()
      };
      setBookings([...bookings, newBooking]);
      setLastBooking(newBooking);
      setStep('success');
    }} />;
  }

  if (step === 'seats') {
    return <SeatSelectionView event={event} onConfirm={(seats) => {
      setSelectedSeats(seats);
      setStep('payment');
    }} />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="relative h-64 md:h-96 rounded-3xl overflow-hidden">
        <img src={event.imageUrl} className="w-full h-full object-cover" alt="" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
           <div className="text-white">
              <span className="bg-cyan-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-3 inline-block">
                {event.category}
              </span>
              <h2 className="text-3xl md:text-5xl font-bold">{event.title}</h2>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-8">
             <h3 className="text-xl font-bold text-slate-800 mb-4">About the Event</h3>
             <p className="text-slate-600 leading-relaxed mb-6">{event.description}</p>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                   <div className="p-2 bg-slate-100 rounded-lg text-slate-500"><Calendar size={18} /></div>
                   <div>
                      <p className="text-xs text-slate-400 font-bold uppercase">Date & Time</p>
                      <p className="text-sm font-semibold text-slate-700">{new Date(event.date).toLocaleDateString()} @ {new Date(event.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                   </div>
                </div>
                <div className="flex items-start gap-3">
                   <div className="p-2 bg-slate-100 rounded-lg text-slate-500"><Calendar size={18} /></div>
                   <div>
                      <p className="text-xs text-slate-400 font-bold uppercase">Venue</p>
                      <p className="text-sm font-semibold text-slate-700">{event.venue}</p>
                   </div>
                </div>
             </div>
          </Card>

          <Card className="p-8">
             <h3 className="text-xl font-bold text-slate-800 mb-6">Reviews & Ratings</h3>
             <div className="flex items-center gap-4 mb-8">
                <div className="text-4xl font-bold text-slate-800">4.8</div>
                <div>
                   <div className="flex text-amber-400"><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /><Star fill="currentColor" size={16} /></div>
                   <p className="text-slate-400 text-xs mt-1">Based on 124 reviews</p>
                </div>
             </div>
             <div className="space-y-6">
                {INITIAL_REVIEWS.map(r => (
                  <div key={r.id} className="flex gap-4">
                     <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${r.id}`} className="w-10 h-10 rounded-full bg-slate-100" alt="" />
                     <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                           <h5 className="font-bold text-slate-700 text-sm">{r.userName}</h5>
                           <span className="text-slate-400 text-xs">{r.date}</span>
                        </div>
                        <p className="text-slate-600 text-sm">{r.comment}</p>
                     </div>
                  </div>
                ))}
             </div>
          </Card>
        </div>

        <div className="space-y-6">
           <Card className="p-8 sticky top-24">
              <div className="text-center mb-6">
                 <p className="text-slate-400 text-xs uppercase font-bold mb-1">Ticket Price</p>
                 <p className="text-4xl font-bold text-slate-800">${event.price.toFixed(2)}</p>
              </div>
              <div className="space-y-4 mb-8">
                 <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-2 rounded-lg text-xs font-medium">
                    <CheckCircle size={14} />
                    <span>Instant Confirmation</span>
                 </div>
                 <div className="flex items-center gap-2 text-blue-600 bg-blue-50 px-3 py-2 rounded-lg text-xs font-medium">
                    <QrCode size={14} />
                    <span>Digital Ticket Entry</span>
                 </div>
              </div>
              <Button className="w-full py-4" onClick={() => setStep('seats')}>Book Now</Button>
              <p className="text-center text-slate-400 text-xs mt-4">100% Secure Checkout</p>
           </Card>
        </div>
      </div>
    </div>
  );
};
