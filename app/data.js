// RumahDompet seed data: the Santoso family, Jakarta, November 2026.
// All figures are real Indonesian household numbers in rupiah (IDR).
// This file only holds the starting data; user changes live in localStorage.
var RD_SEED = {
  family: {
    name: "The Santoso Family",
    members: "Budi, Sari & two kids",
    city: "Jakarta, Indonesia",
    openingBalance: 8450000,
    month: "November 2026",
    monthKey: "2026-11"
  },
  categories: [
    { id: "groceries",     name: "Groceries",     budget: 3500000, color: "#2e7d5b", icon: "🛒" },
    { id: "housing",       name: "Housing",       budget: 2500000, color: "#5b6b7a", icon: "🏠" },
    { id: "school",        name: "Kids' School",  budget: 2000000, color: "#6b5ca5", icon: "🎒" },
    { id: "transport",     name: "Transport",     budget: 1500000, color: "#d97706", icon: "🛵" },
    { id: "utilities",     name: "Utilities",     budget: 1200000, color: "#3b7ea1", icon: "💡" },
    { id: "dining",        name: "Dining Out",    budget: 800000,  color: "#c05621", icon: "🍜" },
    { id: "household",     name: "Household",     budget: 700000,  color: "#7d8c5c", icon: "🧺" },
    { id: "health",        name: "Health",        budget: 600000,  color: "#c0392b", icon: "💊" },
    { id: "entertainment", name: "Entertainment", budget: 500000,  color: "#8e44ad", icon: "🎬" },
    { id: "other",         name: "Other",         budget: 1000000, color: "#94a3b8", icon: "📦" },
    { id: "savings",       name: "Savings",       budget: 3500000, color: "#1e4d3b", icon: "💰" },
    { id: "income",        name: "Income",        budget: 0,       color: "#15803d", icon: "💵" }
  ],
  // income is positive, spending is negative; savings transfers are negative
  // with category "savings" (money set aside, not spent).
  transactions: [
    { id: 1,  date: "2026-11-01", desc: "Salary — PT Maju Bersama (Budi)",        cat: "income",        amount: 12000000 },
    { id: 2,  date: "2026-11-01", desc: "Sewa rumah — November",                    cat: "housing",       amount: -2500000 },
    { id: 3,  date: "2026-11-01", desc: "SPP Sekolah Anak (Budi Jr & Ani)",         cat: "school",        amount: -1850000 },
    { id: 4,  date: "2026-11-02", desc: "Pasar Minggu — weekly groceries",           cat: "groceries",     amount: -685000 },
    { id: 5,  date: "2026-11-02", desc: "PLN token listrik",                        cat: "utilities",     amount: -350000 },
    { id: 6,  date: "2026-11-03", desc: "Bensin Pertamina",                          cat: "transport",     amount: -200000 },
    { id: 7,  date: "2026-11-04", desc: "GoFood — Ayam Geprek",                      cat: "dining",        amount: -95000 },
    { id: 8,  date: "2026-11-05", desc: "Freelance design — Sari",                   cat: "income",        amount: 2800000 },
    { id: 9,  date: "2026-11-05", desc: "Indomaret — sabun & kebutuhan rumah",       cat: "household",     amount: -210000 },
    { id: 10, date: "2026-11-05", desc: "Pulsa & paket data Telkomsel",              cat: "utilities",     amount: -150000 },
    { id: 11, date: "2026-11-06", desc: "Ojek online — ke kantor",                   cat: "transport",     amount: -45000 },
    { id: 12, date: "2026-11-07", desc: "Pasar Minggu — weekly groceries",           cat: "groceries",     amount: -520000 },
    { id: 13, date: "2026-11-08", desc: "Iuran RT & kebersihan",                     cat: "household",     amount: -75000 },
    { id: 14, date: "2026-11-08", desc: "Service motor — bengkel langganan",         cat: "transport",     amount: -450000 },
    { id: 15, date: "2026-11-09", desc: "Tol JORR — pulang kampung",                 cat: "transport",     amount: -120000 },
    { id: 16, date: "2026-11-10", desc: "Internet IndiHome",                         cat: "utilities",     amount: -345000 },
    { id: 17, date: "2026-11-11", desc: "Apotek — obat batuk Ani",                    cat: "health",        amount: -180000 },
    { id: 18, date: "2026-11-12", desc: "Warung online — penjualan minggu 2",        cat: "income",        amount: 1150000 },
    { id: 19, date: "2026-11-12", desc: "GoFood — Bakso Pak Kumis",                   cat: "dining",        amount: -120000 },
    { id: 20, date: "2026-11-13", desc: "Pasar Minggu — weekly groceries",           cat: "groceries",     amount: -610000 },
    { id: 21, date: "2026-11-14", desc: "Bensin Pertamina",                          cat: "transport",     amount: -200000 },
    { id: 22, date: "2026-11-14", desc: "Arisan keluarga",                           cat: "other",         amount: -500000 },
    { id: 23, date: "2026-11-15", desc: "Nonton bioskop — keluarga",                 cat: "entertainment", amount: -240000 },
    { id: 24, date: "2026-11-16", desc: "Les piano Ani",                             cat: "school",        amount: -400000 },
    { id: 25, date: "2026-11-17", desc: "PDAM — air bulan November",                 cat: "utilities",     amount: -185000 },
    { id: 26, date: "2026-11-18", desc: "KFC — makan malam keluarga",                cat: "dining",        amount: -285000 },
    { id: 27, date: "2026-11-19", desc: "Freelance design — Sari",                   cat: "income",        amount: 1700000 },
    { id: 28, date: "2026-11-19", desc: "Indomaret — kebutuhan dapur",               cat: "household",     amount: -175000 },
    { id: 29, date: "2026-11-20", desc: "Pasar Minggu — weekly groceries",           cat: "groceries",     amount: -640000 },
    { id: 30, date: "2026-11-21", desc: "Ojek online — antar Ani les",               cat: "transport",     amount: -60000 },
    { id: 31, date: "2026-11-22", desc: "Warung Padang — makan siang",               cat: "dining",        amount: -150000 },
    { id: 32, date: "2026-11-23", desc: "Klinik gigi — Budi",                        cat: "health",        amount: -350000 },
    { id: 33, date: "2026-11-24", desc: "Bensin Pertamina",                          cat: "transport",     amount: -200000 },
    { id: 34, date: "2026-11-25", desc: "Langganan streaming film",                  cat: "entertainment", amount: -65000 },
    { id: 35, date: "2026-11-25", desc: "Warung online — penjualan minggu 4",        cat: "income",        amount: 850000 },
    { id: 36, date: "2026-11-26", desc: "Pizza Hut — makan malam keluarga",          cat: "dining",        amount: -310000 },
    { id: 37, date: "2026-11-26", desc: "Kado ulang tahun Ibu",                      cat: "other",         amount: -350000 },
    { id: 38, date: "2026-11-27", desc: "Pasar Minggu — weekly groceries",           cat: "groceries",     amount: -590000 },
    { id: 39, date: "2026-11-27", desc: "Transfer ke Dana Darurat",                  cat: "savings",       amount: -1500000 },
    { id: 40, date: "2026-11-28", desc: "Bubur Ayam Mang Ojo — sarapan",             cat: "dining",        amount: -35000 }
  ],
  goals: [
    { id: 1, name: "Emergency Fund",   note: "6 months of expenses, for peace of mind", target: 25000000, saved: 14200000, color: "#1e4d3b" },
    { id: 2, name: "Umrah Fund",       note: "Budi & Sari, planned for 2028",           target: 60000000, saved: 18500000, color: "#2e7d5b" },
    { id: 3, name: "New Motorcycle",   note: "Replace the old Vario, cash not credit",  target: 22000000, saved: 9750000,  color: "#d97706" },
    { id: 4, name: "Kids' Education",  note: "University fund for Budi Jr & Ani",       target: 40000000, saved: 6400000,  color: "#6b5ca5" }
  ],
  // Monthly income vs spending (spending excludes savings transfers) for the chart.
  history: [
    { month: "Jun", income: 17800000, spent: 13900000 },
    { month: "Jul", income: 18200000, spent: 14600000 },
    { month: "Aug", income: 17500000, spent: 12800000 },
    { month: "Sep", income: 18900000, spent: 14100000 },
    { month: "Oct", income: 18100000, spent: 13500000 },
    { month: "Nov", income: 18500000, spent: 13240000 }
  ]
};
