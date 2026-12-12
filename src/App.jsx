import React, { useState } from 'react';
import { 
  Refrigerator, PlusCircle, ChefHat, Users, Bell, Trash2, CheckCircle, 
  ScanBarcode, Camera, Edit3, AlertTriangle, Sparkles, DollarSign, 
  Settings, Info, Share2, Type, Clock, ShoppingBag, ArrowRight
} from 'lucide-react';

// ข้อมูลจำลองเริ่มต้น (อ้างอิงจากประเภทอาหารที่คนซื้อและทิ้งบ่อยที่สุดในผลสำรวจ)
const INITIAL_ITEMS = [
  { id: 1, name: 'ผักคะน้าสด', category: 'ผักและผลไม้', daysLeft: 1, price: 35, storageTip: 'ห่อด้วยกระดาษทิชชู่ซับน้ำแล้วใส่ถุงซิปล็อก แช่ช่องผักอุณหภูมิ 4°C' },
  { id: 2, name: 'อกไก่สด (500g)', category: 'เนื้อสัตว์', daysLeft: 2, price: 65, storageTip: 'เก็บในช่องแช่เย็นจัด (Chiller) หากยังไม่ทำอาหารใน 2 วัน ควรแบ่งใส่ช่องฟรีซ' },
  { id: 3, name: 'นมสดพาสเจอร์ไรส์', category: 'นม/เครื่องดื่ม', daysLeft: 3, price: 48, storageTip: 'เก็บไว้ชั้นในสุดของตู้เย็น (เลี่ยงฝาตู้) เปิดแล้วควรดื่มให้หมดภายใน 3-5 วัน' },
  { id: 4, name: 'ข้าวผัดกุ้งกล่อง', category: 'อาหารปรุงสำเร็จ', daysLeft: 1, price: 55, storageTip: 'เก็บในช่องธรรมดาได้ไม่เกิน 2 วัน ควรอุ่นให้ร้อนทั่วถึงก่อนรับประทาน' },
  { id: 5, name: 'แอปเปิลฟูจิ (4 ลูก)', category: 'ผักและผลไม้', daysLeft: 7, price: 80, storageTip: 'แช่ในช่องผัก แยกออกจากผักใบเขียวเพราะแอปเปิลปล่อยแก๊สเอทิลีนทำให้ผักเหี่ยวเร็ว' },
];

// ฐานข้อมูลไอคอนของสดสำหรับกดเพิ่มใน 1 คลิก (1-Tap Fresh Food)
const QUICK_FRESH_ITEMS = [
  { name: 'ผักใบเขียว', category: 'ผักและผลไม้', defaultDays: 4, price: 30, emoji: '🥬', tip: 'ล้างให้สะอาด สะเด็ดน้ำให้แห้ง ห่อกระดาษทิชชู่ก่อนแช่ตู้เย็น' },
  { name: 'เนื้อหมู/ไก่สด', category: 'เนื้อสัตว์', defaultDays: 3, price: 70, emoji: '🥩', tip: 'เก็บในช่อง Chiller ได้ 2-3 วัน หรือช่องฟรีซได้นาน 1-3 เดือน' },
  { name: 'ไข่ไก่', category: 'เนื้อสัตว์', defaultDays: 14, price: 60, emoji: '🥚', tip: 'เก็บในตู้เย็นโดยเอาด้านป้านขึ้นบน จะช่วยรักษาความสดได้นานขึ้น' },
  { name: 'ผลไม้สด', category: 'ผักและผลไม้', defaultDays: 5, price: 50, emoji: '🍎', tip: 'ยังไม่ควรล้างจนกว่าจะนำมารับประทาน เพื่อป้องกันความชื้นและเชื้อรา' },
  { name: 'นม/โยเกิร์ต', category: 'นม/เครื่องดื่ม', defaultDays: 7, price: 45, emoji: '🥛', tip: 'ปิดฝาให้สนิทและเก็บในส่วนที่เย็นสม่ำเสมอของตู้เย็น' },
  { name: 'อาหารกล่อง/กับข้าว', category: 'อาหารปรุงสำเร็จ', defaultDays: 2, price: 50, emoji: '🍱', tip: 'รอให้หายร้อนก่อนปิดฝาแช่ตู้เย็น และควรทานให้หมดภายใน 1-2 วัน' },
];

// สูตรอาหารแนะนำจากวัตถุดิบใกล้หมดอายุ
const RECIPE_DATABASE = [
  {
    id: 1,
    title: 'อกไก่ผัดคะน้าน้ำมันหอย',
    requiredIngredients: ['ผักคะน้าสด', 'อกไก่สด (500g)'],
    time: '15 นาที',
    calories: '320 kcal',
    steps: [
      'หั่นอกไก่เป็นชิ้นพอดีคำ หมักกับซอสหอยนางรมและพริกไทย 5 นาที',
      'ล้างคะน้า หั่นก้านและใบเตรียมไว้',
      'ตั้งกระทะผัดกระเทียมให้หอม ใส่อกไก่ลงผัดจนเกือบสุก',
      'ใส่คะน้า ปรุงรสด้วยซีอิ๊วขาว น้ำตาลเล็กน้อย ผัดไฟแรงอย่างรวดเร็วแล้วตักเสิร์ฟ'
    ]
  },
  {
    id: 2,
    title: 'ไข่ข้นอกไก่คลีน (ลดหวานมันเค็ม)',
    requiredIngredients: ['อกไก่สด (500g)', 'นมสดพาสเจอร์ไรส์'],
    time: '10 นาที',
    calories: '290 kcal',
    steps: [
      'รวนอกไก่สับกับน้ำเปล่าเล็กน้อยจนสุก ปรุงรสด้วยเกลือชมพูเล็กน้อย',
      'ตีไข่ไก่ผสมกับนมสด 2 ช้อนโต๊ะ เพื่อให้เนื้อไข่นุ่มฟู',
      'เทไข่ลงกระทะเทฟลอนไฟอ่อน คนเบาๆ พอไข่เริ่มข้นให้ใส่อกไก่รวนลงไป พับครึ่งพร้อมเสิร์ฟ'
    ]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('fridge'); // fridge | add | recipes | family
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');
  const [savedMoney, setSavedMoney] = useState(420); // ยอดเงินที่ประหยัดได้สะสม
  const [isLargeText, setIsLargeText] = useState(false); // โหมดตัวอักษรใหญ่สำหรับผู้สูงอายุ
  const [selectedTipItem, setSelectedTipItem] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // State สำหรับฟอร์มกรอกเอง
  const [customName, setCustomName] = useState('');
  const [customCategory, setCustomCategory] = useState('ผักและผลไม้');
  const [customDays, setCustomDays] = useState(5);
  const [customPrice, setCustomPrice] = useState(40);

  // State สำหรับตั้งค่าการแจ้งเตือนและครอบครัว
  const [notifyDays, setNotifyDays] = useState(4);
  const [familyMembers, setFamilyMembers] = useState(['คุณ (ผู้ดูแลครัว)', 'คุณแม่', 'น้องสาว']);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // เรียงลำดับตามวันหมดอายุใกล้สุดก่อน (FEFO)
  const sortedItems = [...items].sort((a, b) => a.daysLeft - b.daysLeft);
  const filteredItems = selectedCategory === 'ทั้งหมด' 
    ? sortedItems 
    : sortedItems.filter(item => item.category === selectedCategory);

  // รายการด่วนสำหรับ Widget หน้าจอหลัก (เหลือ 1-3 วัน)
  const urgentItems = sortedItems.filter(item => item.daysLeft <= 3);

  // กดกินหมดแล้ว (เพิ่มยอดเงินประหยัด)
  const handleConsume = (id) => {
    const target = items.find(i => i.id === id);
    if (target) {
      setSavedMoney(prev => prev + target.price);
      setItems(prev => prev.filter(i => i.id !== id));
      showToast(`เยี่ยมมาก! ทาน "${target.name}" ทันเวลา ประหยัดไป ${target.price} บาท`);
    }
  };

  // กดทิ้ง (หมดอายุ)
  const handleWaste = (id) => {
    const target = items.find(i => i.id === id);
    if (target) {
      setItems(prev => prev.filter(i => i.id !== id));
      showToast(`นำ "${target.name}" ออกจากรายการแล้ว`);
    }
  };

  // เพิ่มของสดแบบ 1-Tap
  const handleQuickAdd = (freshItem) => {
    const newItem = {
      id: Date.now(),
      name: freshItem.name,
      category: freshItem.category,
      daysLeft: freshItem.defaultDays,
      price: freshItem.price,
      storageTip: freshItem.tip
    };
    setItems(prev => [...prev, newItem]);
    showToast(`เพิ่ม "${freshItem.name}" เข้าตู้เย็นแล้ว (เตือนใน ${freshItem.defaultDays} วัน)`);
    setActiveTab('fridge');
  };

  // จำลองการสแกนบาร์โค้ด / ใบเสร็จ
  const handleSimulateScan = (type) => {
    if (type === 'barcode') {
      const scanned = {
        id: Date.now(),
        name: 'โยเกิร์ตธรรมชาติ (สแกนบาร์โค้ด)',
        category: 'นม/เครื่องดื่ม',
        daysLeft: 10,
        price: 25,
        storageTip: 'แช่เย็นอุณหภูมิ 2-6°C ห้ามแช่แข็ง'
      };
      setItems(prev => [...prev, scanned]);
      showToast('สแกนสำเร็จ! เพิ่ม "โยเกิร์ตธรรมชาติ" เรียบร้อย');
    } else {
      const receiptItems = [
        { id: Date.now() + 1, name: 'แครอท (จากใบเสร็จ)', category: 'ผักและผลไม้', daysLeft: 10, price: 28, storageTip: 'ตัดยอดใบออกแล้วแช่ช่องผัก' },
        { id: Date.now() + 2, name: 'ไส้กรอกไก่รมควัน (จากใบเสร็จ)', category: 'อาหารปรุงสำเร็จ', daysLeft: 7, price: 59, storageTip: 'หากเปิดซองแล้วควรเก็บในกล่องสุญญากาศและทานใน 3 วัน' }
      ];
      setItems(prev => [...prev, ...receiptItems]);
      showToast('อ่านใบเสร็จสำเร็จ! นำเข้า 2 รายการอัตโนมัติ');
    }
    setActiveTab('fridge');
  };

  // เพิ่มรายการแบบกรอกเอง
  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customName.trim()) return;
    const newItem = {
      id: Date.now(),
      name: customName,
      category: customCategory,
      daysLeft: Number(customDays),
      price: Number(customPrice),
      storageTip: 'ตรวจสอบฉลากบรรจุภัณฑ์และเก็บในอุณหภูมิที่เหมาะสม'
    };
    setItems(prev => [...prev, newItem]);
    setCustomName('');
    showToast(`บันทึก "${newItem.name}" เรียบร้อยแล้ว`);
    setActiveTab('fridge');
  };

  // กำหนดสีตามความเร่งด่วน
  const getUrgencyBadge = (days) => {
    if (days <= 1) return { bg: 'bg-red-100 border-red-300', text: 'text-red-700', badge: 'bg-red-600 text-white', label: `หมดอายุพรุ่งนี้! (${days} วัน)` };
    if (days <= 3) return { bg: 'bg-amber-50 border-amber-300', text: 'text-amber-800', badge: 'bg-amber-500 text-white', label: `รีบทานใน ${days} วัน` };
    return { bg: 'bg-emerald-50/60 border-emerald-200', text: 'text-emerald-800', badge: 'bg-emerald-600 text-white', label: `เหลืออีก ${days} วัน` };
  };

  // Class ปรับขนาดตัวอักษรตามโหมดผู้สูงอายุ
  const textBase = isLargeText ? 'text-lg' : 'text-sm';
  const textTitle = isLargeText ? 'text-2xl' : 'text-lg';
  const textSub = isLargeText ? 'text-base' : 'text-xs';

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center font-sans">
      {/* กรอบจำลองหน้าจอมือถือ */}
      <div className="w-full max-w-md bg-white min-h-screen shadow-xl flex flex-col relative pb-24">
        
        {/* Header ด้านบน */}
        <header className="bg-emerald-600 text-white p-4 sticky top-0 z-20 shadow-md">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Refrigerator className="w-7 h-7" />
              <div>
                <h1 className="font-bold text-xl leading-tight">ตู้เย็นรู้ใจ</h1>
                <p className="text-emerald-100 text-xs">Smart Kitchen Assistant</p>
              </div>
            </div>
            {/* ปุ่มสลับขนาดตัวอักษรสำหรับผู้สูงอายุ */}
            <button 
              onClick={() => setIsLargeText(!isLargeText)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                isLargeText ? 'bg-amber-400 text-slate-900' : 'bg-emerald-700 text-white hover:bg-emerald-800'
              }`}
            >
              <Type className="w-4 h-4" />
              {isLargeText ? 'ตัวอักษร: ใหญ่' : 'ตัวอักษรใหญ่'}
            </button>
          </div>
        </header>

        {/* แถบแจ้งเตือน Toast */}
        {toastMessage && (
          <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-slate-800 text-white px-4 py-2.5 rounded-full shadow-lg text-sm flex items-center gap-2 w-11/12 max-w-sm justify-center">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* เนื้อหาหลักแต่ละแท็บ */}
        <main className="flex-1 p-4 space-y-5 overflow-y-auto">
          
          {/* ================= แท็บ 1: ตู้เย็นของฉัน ================= */}
          {activeTab === 'fridge' && (
            <>
              {/* จำลอง Home Screen Widget */}
              <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-2xl p-4 shadow-md">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4" /> Widget หน้าจอหลัก: ต้องรีบทานด่วน
                  </span>
                  <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full">{urgentItems.length} รายการ</span>
                </div>
                {urgentItems.length > 0 ? (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {urgentItems.map(item => (
                      <div key={item.id} className="bg-white/10 rounded-xl p-2.5 min-w-[130px] shrink-0 border border-white/10">
                        <p className="font-semibold text-sm truncate">{item.name}</p>
                        <p className="text-amber-300 text-xs mt-0.5">เหลือ {item.daysLeft} วัน</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-300">ยอดเยี่ยม! ไม่มีอาหารใกล้หมดอายุใน 3 วันนี้</p>
                )}
              </div>

              {/* ตัวกรองหมวดหมู่ */}
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {['ทั้งหมด', 'ผักและผลไม้', 'เนื้อสัตว์', 'นม/เครื่องดื่ม', 'อาหารปรุงสำเร็จ'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 rounded-full font-medium whitespace-nowrap transition ${textSub} ${
                      selectedCategory === cat 
                        ? 'bg-emerald-600 text-white shadow-sm' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* รายการวัตถุดิบในตู้เย็น */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h2 className={`font-bold text-slate-800 ${textTitle}`}>รายการในตู้เย็น ({filteredItems.length})</h2>
                  <span className={`text-slate-500 ${textSub}`}>เรียงตามวันหมดอายุ</span>
                </div>

                {filteredItems.map(item => {
                  const style = getUrgencyBadge(item.daysLeft);
                  return (
                    <div key={item.id} className={`border rounded-2xl p-3.5 transition ${style.bg}`}>
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className={`font-bold text-slate-900 ${textBase}`}>{item.name}</h3>
                            <span className={`px-2.5 py-0.5 rounded-full font-bold ${textSub} ${style.badge}`}>
                              {style.label}
                            </span>
                          </div>
                          <p className={`text-slate-500 mt-1 ${textSub}`}>หมวด: {item.category} • มูลค่า {item.price} ฿</p>
                        </div>
                        <button 
                          onClick={() => setSelectedTipItem(item)}
                          className="text-slate-500 hover:text-emerald-700 p-1.5 bg-white rounded-full shadow-sm"
                          title="ดูวิธีเก็บรักษา"
                        >
                          <Info className="w-5 h-5" />
                        </button>
                      </div>

                      {/* ปุ่มจัดการด่วน */}
                      <div className="flex gap-2 mt-3 pt-2.5 border-t border-black/5">
                        <button 
                          onClick={() => handleConsume(item.id)}
                          className={`flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-3 rounded-xl font-semibold flex items-center justify-center gap-1.5 transition ${textSub}`}
                        >
                          <CheckCircle className="w-4 h-4" /> กินหมดแล้ว
                        </button>
                        <button 
                          onClick={() => handleWaste(item.id)}
                          className={`bg-white hover:bg-red-50 text-slate-600 hover:text-red-600 border border-slate-200 py-2 px-3 rounded-xl font-medium flex items-center justify-center gap-1 transition ${textSub}`}
                        >
                          <Trash2 className="w-4 h-4" /> ทิ้ง
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* ================= แท็บ 2: เพิ่มรายการ ================= */}
          {activeTab === 'add' && (
            <div className="space-y-6">
              <div>
                <h2 className={`font-bold text-slate-800 mb-1 ${textTitle}`}>1. กดเลือกของสด (1-Tap)</h2>
                <p className={`text-slate-500 mb-3 ${textSub}`}>แตะที่รูปภาพ ระบบจะประเมินวันหมดอายุให้อัตโนมัติ</p>
                <div className="grid grid-cols-2 gap-3">
                  {QUICK_FRESH_ITEMS.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuickAdd(item)}
                      className="bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 rounded-2xl p-3.5 text-left transition flex items-center gap-3 active:scale-95"
                    >
                      <span className="text-3xl">{item.emoji}</span>
                      <div>
                        <p className={`font-bold text-slate-800 ${textBase}`}>{item.name}</p>
                        <p className={`text-emerald-600 font-medium ${textSub}`}>+{item.defaultDays} วัน</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <hr className="border-slate-200" />

              <div>
                <h2 className={`font-bold text-slate-800 mb-3 ${textTitle}`}>2. สแกนอัตโนมัติ (ไม่ต้องพิมพ์)</h2>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => handleSimulateScan('barcode')}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl p-4 flex flex-col items-center justify-center gap-2 shadow-sm transition active:scale-95"
                  >
                    <ScanBarcode className="w-8 h-8" />
                    <span className={`font-semibold text-center ${textSub}`}>สแกนบาร์โค้ดสินค้า</span>
                  </button>
                  <button 
                    onClick={() => handleSimulateScan('receipt')}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl p-4 flex flex-col items-center justify-center gap-2 shadow-sm transition active:scale-95"
                  >
                    <Camera className="w-8 h-8" />
                    <span className={`font-semibold text-center ${textSub}`}>ถ่ายรูปใบเสร็จ (OCR)</span>
                  </button>
                </div>
              </div>

              <hr className="border-slate-200" />

              <div>
                <h2 className={`font-bold text-slate-800 mb-3 ${textTitle}`}>3. กรอกข้อมูลแบบย่อ</h2>
                <form onSubmit={handleCustomSubmit} className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div>
                    <label className={`block font-semibold text-slate-700 mb-1 ${textSub}`}>ชื่ออาหาร / วัตถุดิบ</label>
                    <input 
                      type="text" 
                      required
                      placeholder="เช่น หมูสับ, นมเปรี้ยว, แกงเขียวหวาน"
                      value={customName}
                      onChange={e => setCustomName(e.target.value)}
                      className={`w-full p-3 rounded-xl border border-slate-300 bg-white ${textBase}`}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={`block font-semibold text-slate-700 mb-1 ${textSub}`}>หมวดหมู่</label>
                      <select 
                        value={customCategory}
                        onChange={e => setCustomCategory(e.target.value)}
                        className={`w-full p-3 rounded-xl border border-slate-300 bg-white ${textBase}`}
                      >
                        <option>ผักและผลไม้</option>
                        <option>เนื้อสัตว์</option>
                        <option>นม/เครื่องดื่ม</option>
                        <option>อาหารปรุงสำเร็จ</option>
                      </select>
                    </div>
                    <div>
                      <label className={`block font-semibold text-slate-700 mb-1 ${textSub}`}>ราคาโดยประมาณ (บาท)</label>
                      <input 
                        type="number" 
                        value={customPrice}
                        onChange={e => setCustomPrice(e.target.value)}
                        className={`w-full p-3 rounded-xl border border-slate-300 bg-white ${textBase}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block font-semibold text-slate-700 mb-1 ${textSub}`}>เก็บได้อีกกี่วัน (กดปุ่มลัด)</label>
                    <div className="flex gap-2">
                      {[2, 4, 7, 14, 30].map(d => (
                        <button
                          type="button"
                          key={d}
                          onClick={() => setCustomDays(d)}
                          className={`flex-1 py-2 rounded-xl font-bold border transition ${textSub} ${
                            customDays === d ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-300'
                          }`}
                        >
                          +{d} วัน
                        </button>
                      ))}
                    </div>
                  </div>

                  <button type="submit" className={`w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl shadow-md mt-2 ${textBase}`}>
                    + บันทึกเข้าตู้เย็น
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* ================= แท็บ 3: คิดเมนู & เคล็ดลับ ================= */}
          {activeTab === 'recipes' && (
            <div className="space-y-5">
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
                <h2 className={`font-bold text-amber-900 flex items-center gap-2 ${textTitle}`}>
                  <Sparkles className="w-5 h-5 text-amber-600" /> เมนูเคลียร์ตู้เย็นวันนี้
                </h2>
                <p className={`text-amber-800 mt-1 ${textSub}`}>
                  จับคู่จากวัตถุดิบใกล้หมดอายุของคุณ เพื่อลดการทิ้งอาหารและไม่ต้องคิดเมนูเอง
                </p>
              </div>

              {RECIPE_DATABASE.map(recipe => (
                <div key={recipe.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3">
                  <div className="flex justify-between items-start">
                    <h3 className={`font-bold text-slate-900 ${textTitle}`}>{recipe.title}</h3>
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full">
                      {recipe.calories}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-slate-500 text-xs">
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {recipe.time}</span>
                    <span>วัตถุดิบหลัก: {recipe.requiredIngredients.join(', ')}</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl space-y-1.5">
                    <p className={`font-bold text-slate-700 ${textSub}`}>วิธีทำแบบย่อ:</p>
                    <ol className={`list-decimal list-inside space-y-1 text-slate-600 ${textSub}`}>
                      {recipe.steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ================= แท็บ 4: ครอบครัว & สถิติ ================= */}
          {activeTab === 'family' && (
            <div className="space-y-5">
              {/* สรุปความคุ้มค่า */}
              <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-2xl p-5 shadow-md">
                <p className="text-emerald-100 text-sm font-medium">เงินที่คุณประหยัดได้จากการไม่ทิ้งอาหาร</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl font-extrabold">{savedMoney}</span>
                  <span className="text-lg">บาท</span>
                </div>
                <p className="text-xs text-emerald-100 mt-2">
                  *คำนวณจากรายการอาหารที่คุณกด "กินหมดแล้ว" ก่อนวันหมดอายุ
                </p>
              </div>

              {/* ระบบแชร์ในครอบครัว */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className={`font-bold text-slate-800 flex items-center gap-2 ${textBase}`}>
                    <Users className="w-5 h-5 text-emerald-600" /> สมาชิกในครัว (ซิงค์ข้อมูลร่วมกัน)
                  </h3>
                  <button 
                    onClick={() => showToast('คัดลอกลิงก์เชิญคนในครอบครัวแล้ว!')}
                    className="text-xs bg-emerald-50 text-emerald-700 font-bold px-3 py-1.5 rounded-full flex items-center gap-1 hover:bg-emerald-100"
                  >
                    <Share2 className="w-3.5 h-3.5" /> เชิญเพิ่ม
                  </button>
                </div>
                <div className="divide-y divide-slate-100">
                  {familyMembers.map((member, idx) => (
                    <div key={idx} className={`py-2.5 flex items-center justify-between ${textSub}`}>
                      <span className="font-medium text-slate-700">{member}</span>
                      <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">ออนไลน์</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ตั้งค่าการแจ้งเตือน */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
                <h3 className={`font-bold text-slate-800 flex items-center gap-2 ${textBase}`}>
                  <Bell className="w-5 h-5 text-amber-500" /> ตั้งค่าการแจ้งเตือนล่วงหน้า
                </h3>
                <p className={`text-slate-500 ${textSub}`}>แจ้งเตือนก่อนอาหารหมดอายุ (2 รอบ: ล่วงหน้าและวันสุดท้าย)</p>
                <div className="flex gap-2">
                  {[2, 4, 5].map(day => (
                    <button
                      key={day}
                      onClick={() => {
                        setNotifyDays(day);
                        showToast(`ตั้งค่าแจ้งเตือนล่วงหน้า ${day} วันแล้ว`);
                      }}
                      className={`flex-1 py-2 rounded-xl font-bold border ${textSub} ${
                        notifyDays === day ? 'bg-amber-500 text-white border-amber-500' : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      ล่วงหน้า {day} วัน
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>

        {/* Modal แสดงวิธีเก็บรักษา */}
        {selectedTipItem && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-sm w-full p-5 space-y-4 shadow-2xl">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-lg text-slate-900">วิธีเก็บรักษา: {selectedTipItem.name}</h3>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl text-emerald-900 text-sm leading-relaxed">
                {selectedTipItem.storageTip}
              </div>
              <button 
                onClick={() => setSelectedTipItem(null)}
                className="w-full bg-slate-800 text-white font-bold py-2.5 rounded-xl"
              >
                เข้าใจแล้ว
              </button>
            </div>
          </div>
        )}

        {/* แถบเมนูนำทางด้านล่าง (Bottom Navigation Bar) */}
        <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-slate-200 flex justify-around py-2 px-1 z-30 shadow-lg">
          <button 
            onClick={() => setActiveTab('fridge')}
            className={`flex flex-col items-center p-2 rounded-xl flex-1 transition ${activeTab === 'fridge' ? 'text-emerald-600 font-bold' : 'text-slate-400'}`}
          >
            <Refrigerator className="w-6 h-6" />
            <span className="text-xs mt-1">ตู้เย็นของฉัน</span>
          </button>

          <button 
            onClick={() => setActiveTab('add')}
            className={`flex flex-col items-center p-2 rounded-xl flex-1 transition ${activeTab === 'add' ? 'text-emerald-600 font-bold' : 'text-slate-400'}`}
          >
            <PlusCircle className="w-6 h-6" />
            <span className="text-xs mt-1">เพิ่มของ</span>
          </button>

          <button 
            onClick={() => setActiveTab('recipes')}
            className={`flex flex-col items-center p-2 rounded-xl flex-1 transition ${activeTab === 'recipes' ? 'text-emerald-600 font-bold' : 'text-slate-400'}`}
          >
            <ChefHat className="w-6 h-6" />
            <span className="text-xs mt-1">คิดเมนู</span>
          </button>

          <button 
            onClick={() => setActiveTab('family')}
            className={`flex flex-col items-center p-2 rounded-xl flex-1 transition ${activeTab === 'family' ? 'text-emerald-600 font-bold' : 'text-slate-400'}`}
          >
            <Users className="w-6 h-6" />
            <span className="text-xs mt-1">ครอบครัว/สถิติ</span>
          </button>
        </nav>

      </div>
    </div>
  );
}