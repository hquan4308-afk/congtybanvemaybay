export default function FlightAgencyWebsite() {
  const deals = [
    {
      route: "Hà Nội → Đà Nẵng",
      price: "Từ 899.000đ",
      note: "Phù hợp du lịch ngắn ngày",
    },
    {
      route: "TP.HCM → Phú Quốc",
      price: "Từ 1.299.000đ",
      note: "Hot mùa nghỉ dưỡng",
    },
    {
      route: "Hà Nội → Bangkok",
      price: "Từ 2.890.000đ",
      note: "Bay quốc tế tiết kiệm",
    },
  ];

  const services = [
    "Đặt vé máy bay nội địa & quốc tế",
    "Hỗ trợ đổi ngày bay, hoàn vé",
    "Tư vấn hành lý và thủ tục",
    "Săn vé đoàn, vé công tác, vé gấp",
  ];

  const reasons = [
    "Tư vấn nhanh qua Zalo, Facebook, điện thoại",
    "So sánh nhiều lựa chọn chuyến bay",
    "Hỗ trợ khách trước và sau khi đặt vé",
    "Phù hợp cho gia đình, cá nhân và doanh nghiệp",
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3"><img src="/logo.png" alt="logo" className="w-10 h-10 rounded-xl object-cover"/><h1 className="text-2xl font-bold">Phòng Vé Máy Bay Phi Trường</h1></div>
            <p className="text-sm text-slate-500">Đặt vé nhanh • Giá tốt • Hỗ trợ tận tâm tại 14 Thuỵ Khuê</p>
          </div>
          <div className="hidden md:flex items-center gap-3"><a href="#tu-van" className="px-4 py-2 rounded-2xl bg-slate-900 text-white shadow">Tư vấn ngay</a><a href="https://www.facebook.com/phongvephitruong" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-2xl border shadow-sm">Facebook</a></div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4">
            Website chính thức Phòng Vé Máy Bay Phi Trường
          </div>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Đặt vé máy bay dễ dàng, hỗ trợ khách hàng nhanh chóng
          </h2>
          <p className="mt-5 text-lg text-slate-600 leading-8">
            Đây là bản web mẫu để giới thiệu dịch vụ, nhận yêu cầu đặt vé và tăng uy tín cho Phòng Vé Máy Bay Phi Trường.
            Có thể mở rộng thêm tìm kiếm chuyến bay, thanh toán online và quản lý đơn hàng.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#tu-van" className="px-5 py-3 rounded-2xl bg-slate-900 text-white font-medium shadow">
              Nhận tư vấn ngay
            </a>
            <a href="#uu-dai" className="px-5 py-3 rounded-2xl bg-white border font-medium shadow-sm">
              Xem ưu đãi
            </a>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-6 border">
          <h3 className="text-2xl font-semibold mb-4">Yêu cầu đặt vé</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <input className="border rounded-2xl px-4 py-3" placeholder="Điểm đi" />
            <input className="border rounded-2xl px-4 py-3" placeholder="Điểm đến" />
            <input className="border rounded-2xl px-4 py-3" placeholder="Ngày đi" />
            <input className="border rounded-2xl px-4 py-3" placeholder="Ngày về (nếu có)" />
            <input className="border rounded-2xl px-4 py-3 md:col-span-2" placeholder="Số hành khách" />
            <input className="border rounded-2xl px-4 py-3 md:col-span-2" placeholder="Số điện thoại / Zalo" />
          </div>
          <button className="mt-5 w-full rounded-2xl bg-blue-600 text-white py-3 font-semibold shadow">
            Gửi yêu cầu
          </button>
          <p className="mt-3 text-sm text-slate-500">
            Có thể kết nối form này với Zalo, Google Sheets hoặc email để nhận khách tự động.
          </p>
        </div>
      </section>

      <section id="uu-dai" className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h3 className="text-3xl font-bold">Ưu đãi nổi bật</h3>
            <p className="text-slate-600 mt-2">Có thể cập nhật mỗi ngày để khách thấy giá vé hấp dẫn.</p>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {deals.map((deal) => (
            <div key={deal.route} className="bg-white rounded-3xl p-6 shadow border">
              <p className="text-sm text-slate-500">Chặng bay nổi bật</p>
              <h4 className="text-2xl font-bold mt-2">{deal.route}</h4>
              <p className="text-blue-600 font-semibold mt-3">{deal.price}</p>
              <p className="text-slate-600 mt-2">{deal.note}</p>
              <button className="mt-5 px-4 py-2 rounded-2xl border font-medium">Giữ chỗ ngay</button>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-10 grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow border">
          <h3 className="text-2xl font-bold mb-4">Dịch vụ</h3>
          <div className="space-y-3">
            {services.map((item) => (
              <div key={item} className="rounded-2xl bg-slate-50 border px-4 py-3">{item}</div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow border">
          <h3 className="text-2xl font-bold mb-4">Vì sao nên chọn chúng tôi?</h3>
          <div className="space-y-3">
            {reasons.map((item) => (
              <div key={item} className="rounded-2xl bg-slate-50 border px-4 py-3">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="tu-van" className="max-w-6xl mx-auto px-6 py-10">
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-10 shadow-xl">
          <h3 className="text-3xl font-bold">Sẵn sàng nhận khách từ website</h3>
          <p className="mt-3 text-slate-300 max-w-2xl leading-7">
            Bạn có thể dùng mẫu này làm nền tảng ban đầu cho Phòng Vé Máy Bay Phi Trường, rồi tiếp tục bổ sung màu sắc thương hiệu, Zalo, Facebook và các trang dịch vụ cụ thể.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="px-5 py-3 rounded-2xl bg-white text-slate-900 font-semibold">
              Gắn số điện thoại
            </button>
            <a href="https://www.facebook.com/phongvephitruong" target="_blank" rel="noreferrer" className="px-5 py-3 rounded-2xl border border-white/30 font-semibold inline-block">Facebook Phòng Vé</a>
          </div>
        </div>
      </section>

      <footer className="border-t bg-white mt-10">
        <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-slate-500 flex flex-col md:flex-row gap-2 md:items-center md:justify-between">
          <p>© 2026 Phòng Vé Máy Bay Phi Trường. All rights reserved.</p>
          <p>Hotline: 02439275234 • Địa chỉ: 14 Thuỵ Khuê • Facebook: facebook.com/phongvephitruong</p>
        </div>
      </footer>
    </div>
  );
}
