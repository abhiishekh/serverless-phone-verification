
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import OtpInput from "@/components/ui/otp-input";
import { api } from "@/lib/axios";
import { sendOtp, verifyOtp } from "@/services/verification.service";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const Dashboard = () => {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);

    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState('');
    const [sendingOtp, setSendingOtp] = useState(false);
    const [verifyingOtp, setVerifyingOtp] = useState(false);
    const [isFetchingProfile, setIsFetchingProfile] =
        useState(true);
    const [message, setMessage] = useState('');
    const [timer, setTimer] = useState(0);
    const [countryCode, setCountryCode] = useState('+91');

    useEffect(() => {
        fetchProfile();
    }, []);

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [timer]);

    const fetchProfile = async () => {
        try {
            setIsFetchingProfile(true);
            const response = await api.get(
                '/user/profile'
            );

            setUser(response.data.data)
        } catch (error) {
            router.push('/login')
        } finally {
            setIsFetchingProfile(false);
        }
    };
    const handleSendOtp = async () => {
        try {
            setSendingOtp(true);
            setMessage('');
            const fullPhoneNumber = `${countryCode}${phoneNumber}`

            const response = await sendOtp({
                phoneNumber: fullPhoneNumber
            });

            if (response) {
                toast.success('OTP sent successfully');
            }

            setMessage(response.data.message)
            setTimer(120);
        } catch (error: any) {
            setMessage(
                error.response?.data?.message || 'Failed to send OTP'
            );
        } finally {
            setSendingOtp(false);
        }
    };

    const handleVerifyOtp = async () => {
        try {
            setVerifyingOtp(true);
            setMessage('');

            const fullPhoneNumber = `${countryCode}${phoneNumber}`;
            const response = await verifyOtp({
                phoneNumber: fullPhoneNumber,
                code: otp
            });

            setMessage(response.data.message);

            fetchProfile();

        } catch (error: any) {
            toast.error('Verification failed')
            setMessage(
                error.response?.data?.message || 'Verification failed'
            );
        } finally {
            setVerifyingOtp(false);
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;

        return `${mins
            .toString()
            .padStart(2, '0')}: ${secs
                .toString()
                .padStart(2, '0')}
        `;
    };

    if (isFetchingProfile) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin" />
            </div>
        );
    }
    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold">
                        Dashboard
                    </h1>

                    <Button
                        onClick={() => {
                            localStorage.removeItem('token');
                            document.cookie = `token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;`;
                            router.push('/login')
                        }}
                        disabled={isFetchingProfile}
                        className="cursor-pointer"
                    >
                        Logout
                    </Button>
                </div>
                {
                    user && (
                        <div className="mb-6 space-y-6">
                            <p>
                                <strong>Name:</strong> {user.name}
                            </p>
                            <p>
                                <strong>Email:</strong> {user.email}
                            </p>
                            <p>
                                <strong>Status:</strong> {''}
                                {user.isPhoneVerified ? (
                                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium"> Verified</span>
                                ) : (
                                    <span className="text-yellow-600 font-semibold">
                                        Not Verified
                                    </span>
                                )}
                            </p>
                        </div>
                    )
                }

                {!user?.isPhoneVerified && (
                    <div className="space-y-4">
                        <div className="flex gap-2">
                            <select
                                value={countryCode}
                                onChange={(e) =>
                                    setCountryCode(e.target.value)
                                }
                                className="border rounded-lg px-3"
                            >
                                <option value="+91">+91</option>
                                <option value="+1">+1</option>
                            </select>

                            <Input
                                type="tel"
                                placeholder="Phone Number"
                                value={phoneNumber}
                                onChange={(e) => {
                                    const value =
                                        e.target.value.replace(/\\D/g, '');

                                    setPhoneNumber(value);
                                }}
                            />
                        </div>
                        <Button
                            onClick={handleSendOtp}
                            disabled={sendingOtp || timer > 0}
                            className="w-full cursor-pointer"
                        >
                            {sendingOtp ? (
                                <div className="flex items-center gap-2">
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Sending OTP...</span>
                                </div>
                            ) : timer > 0 ? (
                                `Resend OTP in ${formatTime(timer)}`
                            ) : (
                                'Send OTP'
                            )}
                        </Button>
                        <OtpInput
                            otp={otp}
                            setOtp={setOtp}
                        />

                        <Button
                            onClick={handleVerifyOtp}
                            disabled={verifyingOtp}
                            className="w-full cursor-pointer"
                        >
                            {verifyingOtp ? (
                                <div className="flex items-center gap-2">
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Verifying...</span>
                                </div>
                            ) : (
                                'Verify OTP'
                            )}
                        </Button>
                    </div>
                )}
                {
                    message && (
                        <p className="mt-4 text-center font-medium">
                            {message}
                        </p>
                    )
                }

            </div>

        </div>
    )
}

export default Dashboard
