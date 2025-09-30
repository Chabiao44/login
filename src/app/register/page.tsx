"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "รหัสผ่านไม่ตรงกัน",
  path: ["confirmPassword"],
});

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: RegisterForm) => {
    // อ่าน users เดิมจาก localStorage
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // เพิ่ม user ใหม่
    users.push({ name: data.name, email: data.email, password: data.password });

    // บันทึกกลับไป localStorage
    localStorage.setItem("users", JSON.stringify(users));

    alert("สมัครสมาชิกสำเร็จ!");
  };

    return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-indigo-100 to-white p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">สมัครสมาชิก</h1>
        
        <form className="space-y-4">
          <input
            type="text"
            placeholder="ชื่อผู้ใช้"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500"
          />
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
            สมัครสมาชิก
          </button>
        </form>
        
        <p className="text-center text-gray-500 mt-4">
          มีบัญชีแล้ว?{" "}
          <Link href="/login" className="text-indigo-600 hover:underline">
            เข้าสู่ระบบ
          </Link>
        </p>
      </div>
    </div>
  );
}
