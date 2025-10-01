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
      
      
      <div className="flex w-[750px] bg-white shadow-xl rounded-xl overflow-hidden transform hover:shadow-2xl transition duration-300"> 
        
        
        <div className="w-1/2 bg-gradient-to-b from-blue-200 to-white text-gray-800 flex flex-col items-center justify-center p-12 border-r border-gray-200">
          
          
          <h1 className="text-xl font-bold mb-4 text-center tracking-wider text-gray-900">
            WELCOME TO THE LIBRARY 
          </h1>

          <p className="text-center text-sm leading-6 text-gray-700 px-2">
            การอ่านคือการเดินทางของจิตใจ 
            <br /> 
            หนังสือเปรียบเสมือนสะพานที่พาเราเดินทางไปในโลกของผู้อื่น 
            <br />
            โดยไม่ต้องก้าวขาออกจากที่นั่งของเราเลย
          </p>
          
          
          <div className="mt-6 w-1/3 h-px bg-blue-400"></div>

        </div>
        
        <div className="w-1/2 p-10 flex flex-col justify-center">
          
          
          <h2 className="text-2xl font-normal mb-8 text-gray-800 border-b border-gray-300 pb-2">
            สร้างบัญชีใหม่
          </h2>
          
          
          <form className="flex flex-col gap-5"> 
            
            
            <input
              type="text" 
              placeholder="ชื่อผู้ใช้"
              className="p-3 bg-white border-b border-gray-400 shadow-inner shadow-gray-50/50 rounded-none focus:outline-none focus:border-blue-800 focus:ring-0 transition placeholder-gray-500"
            />
            <input
              type="email"
              placeholder="อีเมล"
              className="p-3 bg-white border-b border-gray-400 shadow-inner shadow-gray-50/50 rounded-none focus:outline-none focus:border-blue-800 focus:ring-0 transition placeholder-gray-500"
            />
            <input
              type="password" 
              placeholder="รหัสผ่าน"
              className="p-3 bg-white border-b border-gray-400 shadow-inner shadow-gray-50/50 rounded-none focus:outline-none focus:border-blue-800 focus:ring-0 transition placeholder-gray-500"
            />

            
            <button
              type="submit"
              className="mt-6 bg-blue-800 text-white py-3 rounded-lg hover:bg-blue-900 transition shadow-lg hover:shadow-xl font-semibold tracking-wider transform hover:scale-[1.01]"
            >
              สร้างบัญชีใหม่
            </button>
            
            
            <div className="mt-2 text-center text-sm text-gray-600">
              มีบัญชีอยู่แล้วใช่ไหม? 
              <Link 
                href="/login" 
                className="text-blue-800 hover:text-blue-900 font-medium ml-1 hover:underline transition"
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