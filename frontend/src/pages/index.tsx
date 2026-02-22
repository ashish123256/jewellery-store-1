import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import useAuth from "@/pages/hooks/auth";
import Link from "next/link";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {

  const {register } = useAuth()
  // use register

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    
    register(name, email, password);
  } 



//follow the above logic and create a registration form with name, email and password fields and a submit button. On submit, call the handleSubmit function.



  return (
    <div className=" flex items-center justify-center h-screen flex-col gap-4">
     
      <h1 className="text-4xl font-bold">Welcome to Billing System</h1>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input type="text" name="name" placeholder="Name" className="border p-2 rounded" required />
        <input type="email" name="email" placeholder="Email" className="border p-2 rounded" required />
        <input type="password" name="password" placeholder="Password" className="border p-2 rounded" required />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">Register</button>
      </form> 

        <p className="mt-4"> <Link href="/login">Login</Link></p>

      
    </div>
  );
}
