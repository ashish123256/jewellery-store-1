import React from 'react'
import useAuth from '@/pages/hooks/auth'
import { useRouter } from 'next/router';

const Login = () => {
    const { login } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;
        const success = await login(email, password);
        if (success) {
            router.push("/dashboard");
        }
    }

    //  follow the above logic and apply in the return
    


  return (
    <div className="flex items-center justify-center h-screen flex-col gap-1" >
      <h1 className="text-4xl font-bold">Login</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input type="email" name="email" placeholder="Email" className="border p-2 rounded" required />
        <input type="password" name="password" placeholder="Password" className="border p-2 rounded" required />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">Login</button>
      </form>
    </div>
  )
}

export default Login
