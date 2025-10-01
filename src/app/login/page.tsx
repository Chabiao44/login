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


     // เอาโค้ดด้านล่างนี้ไปแทนที่ return เดิมนะกลม
    // |
    // v


    return (
<div className="flex items-center justify-center min-h-screen bg-gray-50"> 
      
      
      <div className="flex w-[750px] bg-white shadow-xl rounded-xl overflow-hidden transform hover:shadow-2xl transition duration-300"> 
        
        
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
            เข้าสู่ระบบ
          </h2>
          
          <form className="flex flex-col gap-5">
            
            <input
              type="email"
              placeholder="อีเมล"
              
              className="p-3 bg-white border-b border-gray-300 rounded-none focus:outline-none focus:border-slate-500 focus:ring-0 transition placeholder-gray-500"
            />
            <input
              type="password"
              placeholder="รหัสผ่าน"
              className="p-3 bg-white border-b border-gray-300 rounded-none focus:outline-none focus:border-slate-500 focus:ring-0 transition placeholder-gray-500"
            />

            
            <div className="flex items-center justify-between text-sm text-gray-500 mt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input type="checkbox" className="accent-slate-500 w-4 h-4" /> Remember me
              </label>
              <Link href="/register" className="text-slate-500 hover:text-slate-700 transition text-xs hover:underline">
                สร้างบัญชีใหม่
              </Link>
            </div>

            
            <button
              type="submit"
              
              className="mt-6 bg-slate-600 text-white py-3 rounded-lg hover:bg-slate-700 transition shadow-lg hover:shadow-xl font-semibold tracking-wider transform hover:scale-[1.01]"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}