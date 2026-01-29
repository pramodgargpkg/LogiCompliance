import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  ShieldCheck, 
  Users, 
  FileText, 
  BarChart3, 
  Camera, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Plus, 
  Globe,
  Wallet,
  ArrowRight,
  UserCheck,
  Smartphone,
  Info
} from 'lucide-react';

// --- Multilingual Content Configuration ---
const LANGUAGES = {
  en: {
    welcome: "Welcome to Logistics Care. Please upload your Test Request Form (TRF) and Doctor's Prescription (Rx).",
    upload: "Tap the camera to take a photo of the document.",
    consent: "I hereby consent to the diagnostic tests and share my details for compliance.",
    verify: "Verify with OTP (Digital Signature)",
    incentive: "Compliance Verified! Phlebotomist incentive of ₹50 has been logged.",
    pending: "Document Pending",
    submitted: "Documents Submitted",
    language: "English",
    remind: "Reminder: Your document submission for Order {id} is still pending."
  },
  hi: {
    welcome: "लॉजिस्टिक्स केयर में आपका स्वागत है। कृपया अपना टेस्ट रिक्वेस्ट फॉर्म (TRF) और डॉक्टर का पर्चा (Rx) अपलोड करें।",
    upload: "दस्तावेज़ की फोटो लेने के लिए कैमरे पर टैप करें।",
    consent: "मैं नैदानिक परीक्षणों के लिए अपनी सहमति देता हूं और अनुपालन के लिए अपना विवरण साझा करता हूं।",
    verify: "OTP के साथ सत्यापित करें (डिजिटल हस्ताक्षर)",
    incentive: "अनुपालन सत्यापित! ₹50 का प्रोत्साहन दर्ज किया गया है।",
    pending: "दस्तावेज़ लंबित",
    submitted: "दस्तावेज़ जमा कर दिए गए",
    language: "हिन्दी",
    remind: "अनुस्मारक: ऑर्डर {id} के लिए आपका दस्तावेज़ जमा करना अभी भी लंबित है।"
  },
  bn: {
    welcome: "লজিস্টিকস কেয়ারে স্বাগতম। আপনার টেস্ট রিকোয়েস্ট ফর্ম (TRF) এবং ডাক্তারের প্রেসক্রিপশন (Rx) আপলোড করুন।",
    upload: "নথির ছবি তুলতে ক্যামেরায় ট্যাপ করুন।",
    consent: "আমি ডায়াগনস্টিক পরীক্ষার জন্য সম্মতি দিচ্ছি এবং সম্মতির জন্য আমার বিবরণ শেয়ার করছি।",
    verify: "OTP দিয়ে যাচাই করুন (ডিজিটাল স্বাক্ষর)",
    incentive: "কমপ্লায়েন্স যাচাই করা হয়েছে! ফ্লেবোটোমিস্টের জন্য ৫০ টাকা ইনসেনটিভ রেকর্ড করা হয়েছে।",
    pending: "নথি অমীমাংসিত",
    submitted: "নথি জমা দেওয়া হয়েছে",
    language: "বাংলা",
    remind: "রিমাইন্ডার: অর্ডার {id}-এর জন্য আপনার নথি জমা দেওয়া এখনও বাকি আছে।"
  }
};

const INITIAL_ORDERS = [
  { id: 'ORD-8821', patient: 'Rahul Sharma', flebo: 'Suresh Kumar', status: 'pending', docs: [], language: 'hi', timestamp: '10:30 AM' },
  { id: 'ORD-7712', patient: 'Anjali Das', flebo: 'Modit Roy', status: 'submitted', docs: ['TRF', 'Rx'], language: 'bn', timestamp: '09:15 AM' },
  { id: 'ORD-9022', patient: 'Vikram Singh', flebo: 'Amit P.', status: 'pending', docs: ['Rx'], language: 'en', timestamp: '11:00 AM' },
];

export default function App() {
  const [view, setView] = useState('admin');
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [activeOrder, setActiveOrder] = useState(null);

  const updateOrderStatus = (orderId, updates) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, ...updates } : o));
  };

  const openWhatsApp = (order) => {
    setActiveOrder(order);
    setView('whatsapp');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      {/* Navigation */}
      <nav className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-3 text-indigo-600">
          <div className="bg-indigo-600 p-1.5 rounded-lg">
            <ShieldCheck size={24} className="text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">LogiCompliance <span className="text-slate-400 font-normal">v1.0</span></h1>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => setView('admin')}
            className={`px-4 py-2 rounded-lg transition-all text-sm font-semibold flex items-center gap-2 ${view === 'admin' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <BarChart3 size={18} /> Admin Panel
          </button>
          <button 
            onClick={() => setView('whatsapp')}
            className={`px-4 py-2 rounded-lg transition-all text-sm font-semibold flex items-center gap-2 ${view === 'whatsapp' ? 'bg-white shadow-sm text-green-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <MessageSquare size={18} /> Patient WhatsApp
          </button>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8">
        {view === 'admin' ? (
          <AdminDashboard 
            orders={orders} 
            onViewOrder={openWhatsApp} 
            onNewOrder={() => {
              const newID = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
              setOrders([{
                id: newID,
                patient: 'New Patient',
                flebo: 'Assigning...',
                status: 'pending',
                docs: [],
                language: 'en',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              }, ...orders]);
            }}
          />
        ) : (
          <WhatsAppInterface 
            order={activeOrder || orders[0]} 
            onUpdate={(updates) => updateOrderStatus(activeOrder?.id || orders[0].id, updates)}
          />
        )}
      </main>
    </div>
  );
}

// --- Admin Dashboard Component ---
function AdminDashboard({ orders, onViewOrder, onNewOrder }) {
  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    completed: orders.filter(o => o.status === 'submitted').length,
    incentives: orders.filter(o => o.status === 'submitted').length * 50
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Document Control Dashboard</h2>
          <p className="text-slate-500">Monitoring real-time compliance and flebo incentives</p>
        </div>
        <button 
          onClick={onNewOrder}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all shadow-lg shadow-indigo-200"
        >
          <Plus size={20} /> Create New Order
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<FileText className="text-blue-600" />} label="Total Orders" value={stats.total} color="bg-blue-50" />
        <StatCard icon={<Clock className="text-amber-600" />} label="Pending Docs" value={stats.pending} color="bg-amber-50" />
        <StatCard icon={<CheckCircle2 className="text-emerald-600" />} label="Fully Compliant" value={stats.completed} color="bg-emerald-50" />
        <StatCard icon={<Wallet className="text-indigo-600" />} label="Total Incentives" value={`₹${stats.incentives}`} color="bg-indigo-50" />
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50 border-b">
              <tr>
                <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500 tracking-wider">Order Details</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500 tracking-wider">Phlebotomist</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500 tracking-wider">Compliance</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500 tracking-wider">Incentive</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500 tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900">{order.patient}</div>
                    <div className="text-xs font-mono text-indigo-600 bg-indigo-50 w-fit px-1.5 rounded mt-1">{order.id}</div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-2 text-slate-700">
                      <UserCheck size={14} className="text-slate-400" /> {order.flebo}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-1">
                        {['TRF', 'Rx'].map(doc => (
                          <div 
                            key={doc} 
                            title={doc}
                            className={`w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[9px] font-bold ${order.docs.includes(doc) ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'}`}
                          >
                            {doc}
                          </div>
                        ))}
                      </div>
                      {order.status === 'submitted' ? (
                        <span className="text-[10px] font-bold text-emerald-600 uppercase">Verified</span>
                      ) : (
                        <span className="text-[10px] font-bold text-amber-500 uppercase">Pending</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`text-sm font-bold ${order.status === 'submitted' ? 'text-indigo-600' : 'text-slate-300'}`}>
                      {order.status === 'submitted' ? '₹50' : '₹0'}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => onViewOrder(order)}
                      className="bg-slate-100 group-hover:bg-indigo-600 group-hover:text-white text-slate-600 p-2 rounded-lg transition-all"
                    >
                      <MessageSquare size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
      <div className={`p-3 rounded-xl ${color}`}>{icon}</div>
      <div>
        <p className="text-xs text-slate-500 font-bold uppercase tracking-tight">{label}</p>
        <p className="text-2xl font-black text-slate-900">{value}</p>
      </div>
    </div>
  );
}

// --- WhatsApp Interface Simulation ---
function WhatsAppInterface({ order, onUpdate }) {
  const [lang, setLang] = useState(order.language || 'en');
  const [messages, setMessages] = useState([
    { type: 'bot', text: LANGUAGES[lang].welcome, time: order.timestamp }
  ]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isDone, setIsDone] = useState(order.status === 'submitted');
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Update messages if language changes
  useEffect(() => {
    if (messages.length === 1) {
      setMessages([{ type: 'bot', text: LANGUAGES[lang].welcome, time: order.timestamp }]);
    }
  }, [lang]);

  const addMessage = (text, type = 'user') => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { text, type, time }]);
  };

  const simulateUpload = (docType) => {
    addMessage(`[Photo Captured: ${docType}]`, 'user');
    setTimeout(() => {
      addMessage(`OCR Sync: ${docType} received. Identifying patient ${order.patient}... ✅`, 'bot');
      const newDocs = [...new Set([...order.docs, docType])];
      onUpdate({ docs: newDocs, language: lang });
      
      if (newDocs.length >= 2) {
        setTimeout(() => {
          addMessage(LANGUAGES[lang].consent, 'bot');
          setIsVerifying(true);
        }, 800);
      }
    }, 1000);
  };

  const handleVerify = () => {
    setIsVerifying(false);
    addMessage("OTP: 58291", 'user');
    setTimeout(() => {
      addMessage(LANGUAGES[lang].incentive, 'bot');
      onUpdate({ status: 'submitted' });
      setIsDone(true);
    }, 1000);
  };

  return (
    <div className="max-w-md mx-auto h-[720px] flex flex-col bg-[#efeae2] rounded-[2.5rem] overflow-hidden shadow-2xl border-[12px] border-slate-900 relative">
      {/* WhatsApp Header */}
      <div className="bg-[#075e54] text-white px-4 py-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-[#075e54] font-black shadow-inner">
          {order.patient.charAt(0)}
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-sm flex items-center gap-2">
            Logistics Care 
            <span className="bg-white/20 text-[9px] px-1.5 py-0.5 rounded uppercase">Official</span>
          </h3>
          <p className="text-[10px] opacity-80 mt-0.5 tracking-wide">Ref: {order.id}</p>
        </div>
        <div className="flex items-center gap-2">
          <select 
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="bg-black/20 text-[10px] border-none rounded-lg px-2 py-1 outline-none font-bold"
          >
            {Object.keys(LANGUAGES).map(l => (
              <option key={l} value={l} className="text-black">{LANGUAGES[l].language}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        <div className="flex justify-center mb-6">
          <span className="bg-white/70 text-[10px] px-3 py-1 rounded-full text-slate-500 font-bold shadow-sm uppercase tracking-tighter">
            Messages are end-to-end encrypted
          </span>
        </div>

        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.type === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
            <div className={`max-w-[85%] p-3 rounded-xl text-sm shadow-sm relative ${m.type === 'user' ? 'bg-[#dcf8c6] rounded-tr-none' : 'bg-white rounded-tl-none'}`}>
              <div className="leading-relaxed">{m.text}</div>
              <div className="text-[9px] text-slate-400 text-right mt-1 font-medium">{m.time}</div>
            </div>
          </div>
        ))}
        
        {isVerifying && !isDone && (
          <div className="bg-white p-4 rounded-2xl shadow-xl border-l-4 border-indigo-500 flex flex-col gap-3 animate-pulse">
            <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs">
              <Smartphone size={16} /> 2-Factor Compliance
            </div>
            <p className="text-[11px] text-slate-600 leading-snug">
              An OTP has been sent to your registered mobile. Please enter it to authorize the tests.
            </p>
            <button 
              onClick={handleVerify}
              className="w-full bg-indigo-600 text-white text-xs py-2.5 rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100"
            >
              {LANGUAGES[lang].verify}
            </button>
          </div>
        )}
        
        {isDone && (
          <div className="flex justify-center py-6">
             <div className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-4 py-2 rounded-2xl flex items-center gap-2 border border-emerald-200 shadow-sm uppercase tracking-wider">
               <CheckCircle2 size={16} /> Compliance Complete
             </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* WhatsApp Input (Footer) */}
      <div className="p-4 bg-slate-100/80 backdrop-blur-md flex items-center gap-2">
        <div className="flex-1 bg-white rounded-2xl px-4 py-2.5 text-sm text-slate-400 flex items-center justify-between border border-slate-200 shadow-inner">
          Type a message...
          <div className="flex gap-3 text-slate-400">
            <Camera className="opacity-40 cursor-not-allowed" size={20} />
          </div>
        </div>
        <div className="w-11 h-11 bg-[#128c7e] text-white rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform">
          <Plus size={24} />
        </div>
      </div>

      {/* Interactive Compliance Action Overlay */}
      {!isDone && (
        <div className="absolute bottom-24 left-0 right-0 px-6 flex flex-col gap-2">
           <div className="bg-white/90 backdrop-blur border border-white p-3 rounded-2xl shadow-2xl flex flex-col gap-2">
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
               <Info size={12} /> Compliance Checklist
             </div>
             <div className="flex gap-2">
                <button 
                  disabled={order.docs.includes('TRF')}
                  onClick={() => simulateUpload('TRF')}
                  className={`flex-1 py-3 rounded-xl flex flex-col items-center gap-1 transition-all ${order.docs.includes('TRF') ? 'bg-emerald-50 text-emerald-500 border border-emerald-100' : 'bg-slate-900 text-white hover:bg-black shadow-lg shadow-slate-200'}`}
                >
                  {order.docs.includes('TRF') ? <CheckCircle2 size={16} /> : <Camera size={16} />}
                  <span className="text-[10px] font-bold">Upload TRF</span>
                </button>
                <button 
                  disabled={order.docs.includes('Rx')}
                  onClick={() => simulateUpload('Rx')}
                  className={`flex-1 py-3 rounded-xl flex flex-col items-center gap-1 transition-all ${order.docs.includes('Rx') ? 'bg-emerald-50 text-emerald-500 border border-emerald-100' : 'bg-slate-900 text-white hover:bg-black shadow-lg shadow-slate-200'}`}
                >
                  {order.docs.includes('Rx') ? <CheckCircle2 size={16} /> : <Camera size={16} />}
                  <span className="text-[10px] font-bold">Upload Rx</span>
                </button>
             </div>
           </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 10px; }
      `}} />
    </div>
  );
}
