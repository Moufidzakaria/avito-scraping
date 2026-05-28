import { useState } from "react";

interface Vehicle {
  id?: string;
  title: string;
  price: string;
  image?: string;   // الحقل لي جاي من السكرابير فيه image ماشي images
  images?: string[]; 
  link?: string;    // الحقل لي جاي من السكرابير فيه link ماشي url
  url?: string;
}

export default function App() {
  const [datasetId, setDatasetId] = useState<string>("");
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetchData = async () => {
    if (!datasetId.trim()) {
      alert("المرجو إدخال الـ Dataset ID أولاً!");
      return;
    }

    setLoading(true);
    setError(null);
    setVehicles([]);

    try {
      const response = await fetch(`http://localhost:5000/api/vehicles?datasetId=${datasetId.trim()}`);
      
      if (!response.ok) {
        throw new Error(`خطأ من السيرفر: ${response.status}`);
      }
      
      const result = await response.json();

      if (result.success) {
        setVehicles(result.data);
      } else {
        throw new Error(result.message || "فشل جلب البيانات.");
      }
    } catch (err: any) {
      setError(err.message || "حدث خطأ غير متوقع");
    } finally {
      setLoading(false);
    }
  };

  // دالة ذكية لتنظيف وتصفية النصوص ديال Avito
  const cleanVehicleData = (vehicle: Vehicle) => {
    // 1. تنظيف الصورة (سواء كانت فـ image أو images)
    let imgUrl = "https://via.placeholder.com/300x200?text=No+Img";
    if (vehicle.image) {
      imgUrl = vehicle.image;
    } else if (vehicle.images && vehicle.images[0]) {
      imgUrl = vehicle.images[0];
    }

    // 2. تنظيف العنوان وحذف الـ الـ Icons والخرابيق لي كيجيبها السكرابير
    let rawTitle = vehicle.title || "بدون عنوان";
    let cleanTitle = rawTitle;
    
    if (cleanTitle.includes("Location Icon")) {
      cleanTitle = cleanTitle.split("Location Icon").pop() || cleanTitle;
    }
    cleanTitle = cleanTitle
      .replace(/ShopBadge Icon|ClockOutline Icon|VerifiedShopBadge Icon|Vérifié|Iconil y a \d+ minutes|Icon/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    // 3. تنظيف وتصفية الثمن
    let rawPrice = vehicle.price || "غير محدد";
    let cleanPrice = rawPrice;

    if (cleanPrice.includes("Demander le prix")) {
      cleanPrice = "طلب الثمن 📞";
    } else {
      // كيعزل الثمن مع الـ DH فقط ويحيد أي زيادة بحال الدفع الشهري أو السهم
      const match = cleanPrice.match(/\d+[\s\d]*\s*DH/i);
      if (match) {
        cleanPrice = match[0];
      }
    }

    // 4. تحديد الرابط الصحيح للإعلان
    const targetLink = vehicle.link || vehicle.url || "#";

    return { imgUrl, cleanTitle, cleanPrice, targetLink };
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-sky-400 mb-2">🚗 Avito Responsive Dashboard</h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">إدارة وتصفية بيانات الـ Leads القادمة من Apify. ادخل الـ Dataset ID لجلب الداتا ف البلاصة.</p>
        </header>

        {/* خانة التحكم (Responsive Flex) */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-xl mb-10">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="ادخل الـ Dataset ID هنا... (مثال: e7RzX8...)"
              value={datasetId}
              onChange={(e) => setDatasetId(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg border border-slate-700 bg-slate-800 text-white text-lg placeholder:text-slate-500 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
            />
            <button
              onClick={handleFetchData}
              disabled={loading}
              className="px-6 py-3 bg-sky-500 hover:bg-sky-600 text-sky-950 font-bold rounded-lg text-lg transition duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {loading ? (
                <>
                  <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-sky-950"></span>
                  جاري الجلب...
                </>
              ) : (
                "جلب البيانات 🚀"
              )}
            </button>
          </div>
        </div>

        {/* رسالة الخطأ */}
        {error && (
          <div className="bg-red-950/40 text-red-300 p-4 rounded-lg border border-red-900 shadow-inner mb-8 flex items-center gap-3">
             <span className="text-red-500 text-2xl font-bold">⚠️</span>
             <div>
                <strong className="font-bold">خطأ غير متوقع:</strong>
                <p>{error}</p>
             </div>
          </div>
        )}

        {/* عداد الإحصائيات (Card Style) */}
        {vehicles.length > 0 && (
          <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 shadow-xl mb-6 flex items-center gap-4 max-w-xs">
            <div className="p-3 rounded-lg bg-emerald-950/40 text-emerald-400 text-xl">
                🚗
            </div>
            <div>
              <p className="text-sm text-slate-400">عدد السيارات الإجمالي</p>
              <p className="text-3xl font-extrabold text-emerald-400">{vehicles.length}</p>
            </div>
          </div>
        )}

        {/* جدول عرض البيانات (Responsive Table with Cards on Mobile) */}
        {vehicles.length > 0 && (
          <>
            {/* عرض على شكل جدول ف الـ شاشات الـ كـبـيـرة (PC) */}
            <div className="hidden lg:block overflow-x-auto bg-slate-900 rounded-xl border border-slate-800 shadow-xl">
              <table className="w-full border-collapse text-left text-slate-200">
                <thead className="bg-slate-950 border-b border-slate-800">
                  <tr>
                    <th className="p-5 text-sky-400 font-bold tracking-wide">الصورة</th>
                    <th className="p-5 text-sky-400 font-bold tracking-wide">العنوان</th>
                    <th className="p-5 text-sky-400 font-bold tracking-wide">الثمن</th>
                    <th className="p-5 text-sky-400 font-bold tracking-wide">الرابط</th>
                  </tr>
                </thead>
                <tbody>
                  {vehicles.map((vehicle, index) => {
                    const { imgUrl, cleanTitle, cleanPrice, targetLink } = cleanVehicleData(vehicle);
                    return (
                      <tr key={index} className="border-b border-slate-800 hover:bg-slate-800/30 transition">
                        <td className="p-5">
                          <img src={imgUrl} alt="car" width="100" height="75" className="rounded-lg object-cover shadow-lg min-w-[100px] h-[75px]" />
                        </td>
                        <td className="p-5">
                          <strong className="text-lg text-slate-200 block max-w-md truncate" title={cleanTitle}>
                            {cleanTitle}
                          </strong>
                        </td>
                        <td className="p-5">
                          <span className={`text-xl font-extrabold ${cleanPrice.includes('📞') ? 'text-amber-400' : 'text-emerald-400'}`}>
                            {cleanPrice}
                          </span>
                        </td>
                        <td className="p-5">
                          <a href={targetLink} target="_blank" rel="noreferrer" className="text-sky-400 hover:text-sky-300 font-medium text-lg flex items-center gap-1">
                            🔍 فتح الإعلان
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* عرض على شكل كـروت ف الـ شاشات الـ صـغـيـرة (Mobile) */}
            <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6">
              {vehicles.map((vehicle, index) => {
                const { imgUrl, cleanTitle, cleanPrice, targetLink } = cleanVehicleData(vehicle);
                return (
                  <div key={index} className="bg-slate-900 p-5 rounded-xl border border-slate-800 shadow-lg flex flex-col gap-4">
                    <img src={imgUrl} alt="car" className="w-full h-48 rounded-lg object-cover shadow-lg" />
                    <div className="flex flex-col flex-1 justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-1 line-clamp-2" title={cleanTitle}>{cleanTitle}</h3>
                          <p className={`text-2xl font-extrabold mb-3 ${cleanPrice.includes('📞') ? 'text-amber-400' : 'text-emerald-400'}`}>{cleanPrice}</p>
                        </div>
                        <a href={targetLink} target="_blank" rel="noreferrer" className="block text-center w-full px-5 py-3 bg-slate-800 hover:bg-slate-700 text-sky-400 font-medium rounded-lg text-lg transition">
                            🔍 فتح الإعلان ف Avito
                        </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}