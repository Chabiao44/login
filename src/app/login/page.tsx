"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginForm) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const user = users.find(
      (u: any) => u.email === data.email && u.password === data.password
    );

    if (user) {
      alert(`เข้าสู่ระบบสำเร็จ! สวัสดี ${user.name}`);
    } else {
      alert("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    }
  };

    return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-indigo-100 to-white p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">Login</h1>
        
        <form className="space-y-4">
          <input
            type="email"
            placeholder="อีเมล"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          />
          <input
            type="password"
            placeholder="รหัสผ่าน"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg transition"
          >
            เข้าสู่ระบบ
          </button>
        </form>
        
        <p className="text-center text-gray-500 mt-4">
          ยังไม่มีบัญชี?{" "}
          <Link href="/register" className="text-indigo-600 hover:underline">
            สมัครบัญชีใหม่
          </Link>
        </p>
        <p className="mt-2 text-center text-sm">
         ลืมรหัสผ่าน? <a href="/forgot-password" className="text-blue-600 hover:underline">คลิกที่นี่</a>
        </p>

      </div>
    </div>
    
  );
}
