import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle } from 'lucide-react';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

const WHATSAPP_NUMBER = '8801748834165';

function buildOrderMessage(items: CartItem[], total: number): string {
  const parts: string[] = [];
  parts.push('*New Order - Anime Fashion Corner*');
  parts.push('');
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    parts.push('Item ' + (i + 1) + ': ' + item.name);
    parts.push('Price: ' + item.price + ' BDT');
    parts.push('Qty: ' + item.quantity);
    parts.push('Subtotal: ' + (item.price * item.quantity) + ' BDT');
    parts.push('');
  }
  parts.push('Total: ' + total + ' BDT');
  parts.push('');
  parts.push('Please confirm my order. Thank you!');
  return parts.join(String.fromCharCode(10));
}

export default function Cart({ isOpen, onClose, items, onUpdateQuantity, onRemove }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (items.length === 0) return;
    const msg = buildOrderMessage(items, total);
    const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]" onClick={onClose} />
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring' as const, stiffness: 300, damping: 30 }} className="fixed right-0 top-0 h-full w-full max-w-md bg-[#0a0a0f] border-l border-[#2a2a3e] z-[80] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-[#2a2a3e]">
              <div className="flex items-center gap-3">
                <ShoppingBag size={22} className="text-[#ff2d95]" />
                <h3 className="font-[Orbitron] text-lg font-bold text-white">Your Cart</h3>
                <span className="px-2 py-0.5 bg-[#ff2d95]/20 text-[#ff2d95] text-xs font-bold rounded-full font-[Rajdhani]">{items.length}</span>
              </div>
              <motion.button whileHover={{ scale: 1.1, rotate: 90 }} whileTap={{ scale: 0.9 }} onClick={onClose} className="w-10 h-10 rounded-full bg-[#1a1a2e] flex items-center justify-center text-gray-400 hover:text-white transition-colors"><X size={18} /></motion.button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center justify-center h-full text-center">
                  <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity }}><ShoppingBag size={64} className="text-[#2a2a3e] mb-4" /></motion.div>
                  <p className="font-[Orbitron] text-lg text-gray-500 mb-2">Cart is empty</p>
                  <p className="text-gray-600 font-[Rajdhani]">Add some anime drip!</p>
                </motion.div>
              ) : (
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div key={item.id} layout initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50, height: 0 }} className="flex gap-4 p-4 rounded-xl bg-[#12121a] border border-[#2a2a3e]">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#0a0a0f] flex-shrink-0"><img src={item.image} alt={item.name} className="w-full h-full object-cover" /></div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-[Space_Grotesk] font-semibold text-white text-sm truncate">{item.name}</h4>
                        <p className="font-[Orbitron] text-[#ff2d95] font-bold mt-1">{item.price} BDT</p>
                        <div className="flex items-center gap-2 mt-2">
                          <motion.button whileTap={{ scale: 0.8 }} onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))} className="w-7 h-7 rounded-md bg-[#1a1a2e] border border-[#2a2a3e] flex items-center justify-center text-gray-400 hover:text-white"><Minus size={12} /></motion.button>
                          <span className="font-[Orbitron] text-sm text-white w-6 text-center">{item.quantity}</span>
                          <motion.button whileTap={{ scale: 0.8 }} onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 rounded-md bg-[#1a1a2e] border border-[#2a2a3e] flex items-center justify-center text-gray-400 hover:text-white"><Plus size={12} /></motion.button>
                          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.8 }} onClick={() => onRemove(item.id)} className="ml-auto w-7 h-7 rounded-md flex items-center justify-center text-gray-500 hover:text-red-400 transition-colors"><Trash2 size={14} /></motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
            {items.length > 0 && (
              <div className="p-6 border-t border-[#2a2a3e] space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-[Rajdhani] text-gray-400 text-lg">Total</span>
                  <span className="font-[Orbitron] text-2xl font-bold bg-gradient-to-r from-[#ff2d95] to-[#b829dd] bg-clip-text text-transparent">{total} BDT</span>
                </div>
                <motion.button whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(37,211,102,0.4)' }} whileTap={{ scale: 0.98 }} onClick={handleCheckout} className="w-full flex items-center justify-center gap-3 py-4 bg-[#25D366] text-white font-[Rajdhani] font-bold text-lg rounded-xl hover:bg-[#20bd5a] transition-colors">
                  <MessageCircle size={22} /> Order via WhatsApp
                </motion.button>
                <p className="text-center text-gray-500 text-xs font-[Rajdhani]">Your order details will be sent to our WhatsApp for confirmation</p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
