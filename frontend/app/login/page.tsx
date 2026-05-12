"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginUser } from "@/services/auth.service";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation"
import { useState } from "react";

const LoginPage = () => {
    const router = useRouter();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    };

    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError('');

            const response = await loginUser(formData);

            localStorage.setItem(
                'token',
                response.data.token
            )
            document.cookie = `token=${response.data.token}; path=/`;

            router.push('/dashboard');
        } catch (error: any) {
            setError(
                error.response?.data?.message || 'Login failed'
            );
        } finally {
            setLoading(false);
        }
    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-200/80">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border-2">
                <h1 className="text-3xl font-bold text-center mb-6">
                    Login
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >
                    <Input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <Input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    {
                        error && (
                            <p className="text-red-500 text-sm">
                                {error}
                            </p>
                        )
                    }
                    <Button
                        type="submit"
                        disabled={loading}
                        className="cursor-pointer"
                    >
                        {loading ? (
                            <div className="flex items-center justify-center gap-2">
                                <Loader2 className="w-5 h-5 animate-spin" />
                                <span>Loading...</span>
                            </div>
                        ) : (
                            'Login'
                        )}
                    </Button>
                    <p className="text-sm">Don't have an account <span className="text-blue-500 underline underline-offset-4 cursor-pointer" onClick={() => router.push('/register')}>Register Now</span></p>
                </form>
            </div>
        </div>
    )
}

export default LoginPage
