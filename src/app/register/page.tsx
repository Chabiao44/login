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


    // เอาโค้ดด้านล่างนี้ไปแทนที่ return เดิมนะกลม
    // |
    // v

    return (
 <div className="flex items-center justify-center min-h-screen bg-gray-50"> 
      
      {/* **Card หลัก: มิติที่นุ่มนวล** */}
      <div className="flex w-[750px] bg-white shadow-xl rounded-xl overflow-hidden transform hover:shadow-2xl transition duration-300"> 
        
        {/* ---------------------------------- */}
        {/* **ซ้าย: Welcome - ปรับขนาดฟอนต์ให้สมมาตรและอ่านง่าย** */}
        <div className="w-1/2 bg-slate-50 text-gray-700 flex flex-col items-center justify-center p-12 border-r border-gray-100">
          
          
          <h1 className="text-xl font-bold mb-4 text-center tracking-wider text-gray-800">
            WELCOME TO THE LIBRARY 
          </h1>

          
          <p className="text-center text-sm leading-6 text-gray-600 px-2">
            การอ่านคือการเดินทางของจิตใจ 
            <br /> 
            หนังสือเปรียบเสมือนสะพานที่พาเราเดินทางไปในโลกของผู้อื่น 
            <br />
            โดยไม่ต้องก้าวขาออกจากที่นั่งของเราเลย
          </p>
          
          
          <div className="mt-6 w-1/3 h-px bg-slate-200"></div>

        </div>
        {/* ---------------------------------- */}

        
        <div className="w-1/2 p-10 flex flex-col justify-center">
          
          
          <h2 className="text-2xl font-normal mb-8 text-gray-700 border-b pb-2">
            สร้างบัญชีใหม่
          </h2>
          
          
          <form className="flex flex-col gap-5"> 
            
            {/* Input Fields: สไตล์เส้นขีดด้านล่าง (border-b) */}
            <input
              type="text" // ควรเป็น type="text" หรือ "name" ถ้ามี
              placeholder="ชื่อผู้ใช้"
              className="p-3 bg-white border-b border-gray-300 rounded-none focus:outline-none focus:border-slate-500 focus:ring-0 transition placeholder-gray-500"
            />
            <input
              type="email"
              placeholder="อีเมล"
              className="p-3 bg-white border-b border-gray-300 rounded-none focus:outline-none focus:border-slate-500 focus:ring-0 transition placeholder-gray-500"
            />
            <input
              type="password" // ควรเป็น type="password"
              placeholder="รหัสผ่าน"
              className="p-3 bg-white border-b border-gray-300 rounded-none focus:outline-none focus:border-slate-500 focus:ring-0 transition placeholder-gray-500"
            />

            
            <button
              type="submit"
              className="mt-6 bg-slate-600 text-white py-3 rounded-lg hover:bg-slate-700 transition shadow-lg hover:shadow-xl font-semibold tracking-wider transform hover:scale-[1.01]"
            >
              สร้างบัญชีใหม่
            </button>
            
            
            <div className="mt-2 text-center text-sm text-gray-500">
              มีบัญชีอยู่แล้วใช่ไหม? 
              <Link 
                href="/login" 
                className="text-slate-500 hover:text-slate-700 font-medium ml-1 hover:underline transition"
              >
                เข้าสู่ระบบ
              </Link>
            </div>
            
          </form>
        </div>
      </div>
    </div>
  );
}