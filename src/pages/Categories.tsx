// src/pages/Categories.tsx
import React from "react";
import { useNavigate, Link } from "react-router-dom";

type Category = {
  name: string;
  image: string;
};

type PurchasedCategory = {
  name: string;
  image: string;
  progress: number;
};

const lockedCategories: Category[] = [
  {
    name: "Vocabulary",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDK4DwZwKr9da3Vn-41aK51w3lPb8OiN-h3vINzKhZV4qQVB1BSKqGGYjI9XdOCAvSdLMMXM5jWmroD_rg-1qdeQP_f2J7PGpJdr5yQcdiNLoA_LfXaKNIb7yi-ZJ_l5uE4WHPK3NwwqLnAhQlFgDFzqQ-cb6I_v-9IZ81Gwc4dzPZ2kt6UyiBG5zam34ycScPl-8yBDvQaofsosHeSpsyXiKoGvSK7hTN1K8tEFkP1z_vPtIq4XM14CrJT-SAkb7zyosu6DGk84Fg",
  },
  {
    name: "Grammar",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuATz4zcl7oORm2Rr9PbjBP0noMC9oGYk1vi59r86ScODK2FTXUm84Qo0FrZa35m3RX77XCMA1d_rs44YBghDSEgJmNCNEA0yOWxDcCKrgz6L0zUEszAGmxtsxOxVjip9i8hBM3h782HbIyLXecYK4e8JpQa4XAAUu7DupPO5bMU_IcraiEJpWmp5E14fC1f6sLgUBO8hqTfVE0WjfjpbW2GTByCVJpjyXmq475GCz8AdfrSm5tAXfeQTpM37YaMb5EYnyBg1qPr94c",
  },
  {
    name: "Adjectives",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAQDZM8vSCWPhpz-r8S0--gpL5VEc2xNIrv7uBv8b0SA-hq5cZVDIdI8FW9hhSK5GrSXoTfpq-SVTlnxPfKz96QEbucpxhHZLzoWKbGzpWkPmlE-1ArcloWz1-3rEIuRQsTQaJ0f6a9lBSOXng2xmWHMnQbsWWUn7bXdje8t4sgon27pzKJMBm4vrnSJW4__omc9hn8i-eGC_jxjHLuzHxxO2QLA1OL4QRDBXoCz1xUS5kK1b3y_OE3viV4bbHzbUGjrlUIWDMoP_0",
  },
  {
    name: "Adverbs",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD8xagJWOQZh6anXmhdeEfvxWQVdigu9YaVB0W4nIny8eN2hR9cmK3z5i4GkUKvabq1DfkxZXdpX5NE1mB-rCm3L2TJmiKH-8mGRFac5qsUlyUFbLJAwoQ6xbP-71GbrzCx-dj_aILl_GlF2h3B0qCTNNnyvfEKzqXzSNd1N4jA44zBdYMvMq9bNhG6a_1N1Vlx_w156WIGvJs-t6foquZAqLuPmpHBQbS4lq78bu-_-07aSnwy8zgArwjPyWskMMmf2fc6rrsbKBQ",
  },
];

const purchasedCategories: PurchasedCategory[] = [
  {
    name: "Verbs",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDSo7upgQUek4nSPpTfhgYCSR6AaYeCP1Wm6OjmWXXTW1Jn1lQCoK4qoVQfEPTrJGQ0soqApSUTzQB3QAkteolrnfFRwHMdyzRITDBRloPosH509Z1AOFkxkhjhD62LqgKhmI1wewUw6kpucBI55_zZ7S1DylKMg5cpoGkIYhqlToREd5W2np2sDwdB7bqCYayfA92-z8ZyXdWtvsr6xs3tCfCSEtL7HcS2WwZsAIfOO8iE_7GemHm9H8hxn2eOONo8MiNEvmQrIwI",
    progress: 60,
  },
  {
    name: "Nouns",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDWCoUwID96Uw-M6VwXe1f-rlCac0RqOI5_NSED_fxGSCHf5NT6mTEId4TWApMofcT7dLTEmVLqCF1dI4vxul8kYI8aOg5h1krnzTigsbyno5mwmcbQyM1dU5QkaQ1FR52OVZv9mDdT22pIzQXhNDioOW8qHxojk1QuLDn57npwND6GcVSLpaGVJJGBKSMnltlY4eYRXxR0CADTGfe6Otpfv2IZzqE6IV5kNb9He-3YCxqOG3lBgHYZLin-RefMDJbyipqWtVHtD8o",
    progress: 80,
  },
];

const Categories: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-white text-black font-[Inter]">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-black/10 px-10 py-3 bg-white shadow-sm">
        <div className="flex items-center gap-4 text-black">
          <Link to="/" className="flex items-center gap-4 text-[#181811]">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
              <path
                d="M24 45.8C19.7 45.8 15.5 44.5 11.9 42.1C8.3 39.7 5.5 36.3 3.9 32.3C2.2 28.4 1.8 24 2.6 19.7C3.5 15.5 5.5 11.6 8.6 8.6C11.6 5.5 15.5 3.5 19.7 2.6C24 1.8 28.4 2.2 32.3 3.9C36.3 5.5 39.7 8.3 42.1 11.9C44.5 15.5 45.8 19.7 45.8 24H24V45.8Z"
                fill="currentColor"
              />
            </svg>
            <h2 className="text-lg font-bold">FlashCards</h2>
          </Link>
        </div>
        <nav className="flex gap-8">
          <button
            className="text-sm font-medium text-black hover:text-[#d4a017]"
            onClick={() => navigate("/dashboard")}
          >
            Home
          </button>
          <span className="text-sm font-medium text-[#d4a017]">Categories</span>
          <span className="text-sm font-medium text-black hover:text-[#d4a017]">My Library</span>
          <span className="text-sm font-medium text-black hover:text-[#d4a017]">Profile</span>
        </nav>
      </header>

      {/* Main */}
      <main className="px-10 md:px-40 flex flex-1 justify-center py-5">
        <div className="flex flex-col max-w-[960px] w-full">
          {/* Locked Categories */}
          <h3 className="text-lg font-bold px-4 pb-2 pt-4 text-yellow-600">Locked Categories</h3>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
            {lockedCategories.map((cat) => (
              <div
                key={cat.name}
                onClick={() => navigate("/manual-payment")}
                className="flex gap-3 rounded-lg border border-black/10 bg-black/5 p-4 items-center cursor-pointer hover:bg-[#fff7e6]"
              >
                <div
                  className="bg-center bg-no-repeat bg-cover rounded-lg w-10 h-10 shrink-0"
                  style={{ backgroundImage: `url(${cat.image})` }}
                />
                <h2 className="text-black font-bold">{cat.name}</h2>
              </div>
            ))}
          </div>

          {/* Purchased Categories */}
          <h3 className="text-lg font-bold px-4 pb-2 pt-4 text-yellow-600">Purchased Categories</h3>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(158px,1fr))] gap-3 p-4">
            {purchasedCategories.map((cat) => (
              <div
                key={cat.name}
                onClick={() => cat.name === "Verbs" && navigate("/categories/verbs")}
                className={`flex gap-3 rounded-lg border border-black/10 bg-black/5 p-4 items-center 
                  ${cat.name === "Verbs" ? "cursor-pointer hover:bg-[#fff7e6]" : ""}`}
              >
                <div
                  className="bg-center bg-no-repeat bg-cover rounded-lg w-10 h-10 shrink-0"
                  style={{ backgroundImage: `url(${cat.image})` }}
                />
                <h2 className="text-black font-bold">{cat.name}</h2>
              </div>
            ))}
          </div>

          {/* Progress */}
          {purchasedCategories.map((cat) => (
            <div key={cat.name} className="flex flex-col gap-3 p-4">
              <p className="text-black font-medium">{cat.name}</p>
              <div className="rounded bg-black/10">
                <div className="h-2 rounded bg-[#d4a017]" style={{ width: `${cat.progress}%` }} />
              </div>
              <p className="text-sm text-black">{cat.progress}%</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Categories;
