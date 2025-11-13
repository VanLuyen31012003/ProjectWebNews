import Image from "next/image";
import React from "react";

type Article = {
  id: number;
  title: string;
  excerpt: string;
  time: string;
  image: string;
};

const articles: Article[] = [
  {
    id: 1,
    title: "'Người mua hàng tin vào người nổi tiếng hơn tem kiểm định'",
    excerpt:
      "Theo Phó trưởng đoàn đại biểu Tây Ninh, người mua hàng tin vào người nổi tiếng hơn tem kiểm định nên cần kiểm soát chặt việc livestream của nhóm này.",
    time: "33' trước",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=60&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Vỡ mộng với giấc mơ vừa đi làm vừa du lịch châu Âu",
    excerpt:
      "Nữ du khách Anh Charlotte Grainger chuyển đến Bồ Đào Nha sống thử như một dân du mục số, nhưng thực tế khiến cô vỡ mộng.",
    time: "33' trước",
    image:
      "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?w=800&q=60&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Anh rơi ra gầm tàu khi trèo xuống thang rút hành lý",
    excerpt:
      "Một hành khách gặp sự cố khi cố trèo xuống khu vực chứa hành lý và bị ngã xuống ray, may mắn không nguy hiểm đến tính mạng.",
    time: "1h trước",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=60&auto=format&fit=crop",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-900 font-sans">
      {/* Header / Hero */}
      <header className="bg-gradient-to-r from-orange-600 to-orange-400 text-white">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">HỆ TIỆN ÍCH CHUẨN QUỐC TẾ</h1>
              <p className="mt-2 text-sm opacity-90">
                Nuôi dưỡng năng lượng sống tích cực
              </p>
            </div>
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1503264116251-35a269479413?w=600&q=60&auto=format&fit=crop"
                alt="banner"
                className="h-24 w-48 object-cover rounded-md"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Articles column (2/3) */}
          <section className="md:col-span-2">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold">Mới nhất</h2>
            </div>

            <div className="space-y-6">
              {articles.map((a) => (
                <article
                  key={a.id}
                  className="flex gap-4 rounded border border-gray-200 bg-white p-4 shadow-sm"
                >
                  <img
                    src={a.image}
                    alt={a.title}
                    className="h-28 w-40 flex-none rounded object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full bg-pink-500" />
                        <time className="text-sm text-gray-500">{a.time}</time>
                      </div>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-gray-900 hover:underline">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 flex-1">
                      {a.excerpt}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Sidebar */}
          <aside>
            <div className="space-y-6">
              <div className="rounded border border-gray-200 bg-white p-4 shadow-sm">
                <Image
                  src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=60&auto=format&fit=crop"
                  alt="ad"
                  width={299}
                  height={200}
                  className="w-full rounded object-cover"
                />
                <div className="mt-3">
                  <h4 className="text-sm font-semibold">
                    SỐNG ĐẦY MỖI BÌNH MINH
                  </h4>
                  <p className="mt-1 text-xs text-gray-600">
                    Giao điểm năng lượng giữa khu đô thị biểu tượng
                  </p>
                </div>
              </div>

              <div className="rounded border border-gray-200 bg-white p-4 shadow-sm">
                <h4 className="mb-3 text-sm font-semibold">Tin nổi bật</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>- Giá xăng tăng nhẹ</li>
                  <li>- Tuyển sinh đại học: Lưu ý thay đổi</li>
                  <li>- Công nghệ: AI và tương lai</li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
