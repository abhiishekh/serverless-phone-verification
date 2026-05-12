"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { registerUser } from "@/services/auth.service";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation"
import { useState } from "react";
import { email } from "zod";

const RegisterPage = () => {
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: '',
        email: "",
        password: '',
        countryCode: '+91',
        phoneNumber: '',
    })

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (
        e: React.FormEvent
    ) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError('');

            const fullPhoneNumber = `${formData.countryCode}${formData.phoneNumber}`;

            await registerUser({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                phoneNumber: fullPhoneNumber,
            });

            router.push("/login");
        } catch (error: any) {
            setError(
                error.response?.data?.message || 'Registration failed'
            );
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
                <h1 className="text-3xl font-bold text-center mb-6">
                    Register

                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    <Input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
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

                    <div className="flex gap-2">
                        <select
                            name="countryCode"
                            value={formData.countryCode}
                            onChange={handleChange}
                            className="border rounded-lg px-3"
                        >
                            <option value="+91">+91</option>
                            <option value="+1">+1</option>
                            <option value="+44">+44</option>
                        </select>

                        <Input
                            type="tel"
                            name="phoneNumber"
                            placeholder="Phone Number"
                            value={formData.phoneNumber}
                            onChange={(e) => {
                                const value = e.target.value.replace(
                                    /\\D/g,
                                    ''
                                );

                                setFormData({
                                    ...formData,
                                    phoneNumber: value,
                                });
                            }}
                            required
                        />
                    </div>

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
                            'Register'
                        )}
                    </Button>
                    <p className="text-sm">Already have an account <span className="text-blue-500 underline underline-offset-4 cursor-pointer" onClick={() => router.push('/login')}>Login</span></p>
                </form>
            </div>
        </div>
    )
}

export default RegisterPage
