"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-100 via-white to-indigo-100 p-4">
      <h1 className="text-4xl font-bold text-indigo-600 mb-6">ยินดีต้อนรับสู่เว็บไซต์ของเรา</h1>
      <p className="text-gray-700 mb-6 text-center max-w-xl">
        นี่คือหน้า Home แบบง่าย ๆ ใช้ Next.js + TailwindCSS
      </p>
      
      <div className="flex gap-4">
        <Link
          href="/login"
          className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-lg transition"
        >
          เข้าสู่ระบบ
        </Link>
        <Link
          href="/register"
          className="bg-white border border-indigo-600 hover:bg-indigo-50 text-indigo-600 py-3 px-6 rounded-lg transition"
        >
          สมัครสมาชิก
        </Link>
      </div>
    </div>
  );
}
