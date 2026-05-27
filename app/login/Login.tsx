"use client";

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { buildAuthSession, getAuthUser, isAdminUser, storeAuthSession } from '@/app/Utils/auth';
import { buildAuthUrl, getGatewayBaseUrl } from '@/app/Utils/api';

const DEFAULT_LOGIN_EMAIL = process.env.NEXT_PUBLIC_STATIC_LOGIN_EMAIL || '';
const DEFAULT_LOGIN_PASSWORD = process.env.NEXT_PUBLIC_STATIC_LOGIN_PASSWORD || '';

const parseResponseBody = async (response: Response) => {
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
        return response.json();
    }

    const text = await response.text();
    return text ? { message: text } : {};
};

const getErrorMessage = (data: any, fallback: string) => {
    if (typeof data?.detail === 'string' && data.detail.trim() !== '') return data.detail;
    if (typeof data?.message === 'string' && data.message.trim() !== '') return data.message;
    if (typeof data?.error === 'string' && data.error.trim() !== '') return data.error;
    return fallback;
};

export const Login = () => {
    const router = useRouter();
    const [loginData, setLoginData] = useState({ email: DEFAULT_LOGIN_EMAIL, password: DEFAULT_LOGIN_PASSWORD });
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const gatewayBaseUrl = getGatewayBaseUrl();
    const loginEndpoint = buildAuthUrl('login/');

    useEffect(() => {
        const existingUser = getAuthUser();
        if (existingUser) {
            router.replace(isAdminUser(existingUser) ? '/admin/panel' : '/chat');
        }
    }, [router]);

    const loginAgainstBackend = async () => {
        try {
            const response = await fetch(loginEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Authorization': process.env.NEXT_PUBLIC_APIKEY || '',
                },
                credentials: 'include',
                body: JSON.stringify(loginData),
            });

            const data = await parseResponseBody(response);

            if (!response.ok) {
                throw new Error(
                    getErrorMessage(
                        data,
                        response.status === 401 ? 'Invalid email or password.' : `Login failed with status ${response.status}.`
                    )
                );
            }

            return data;
        } catch (requestError) {
            if (requestError instanceof Error) {
                throw requestError;
            }

            throw new Error('Unable to sign in right now.');
        }
    };

    const handleLoginSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError('');
        setIsSubmitting(true);

        try {
            const responseData = await loginAgainstBackend();
            const session = buildAuthSession(responseData, loginData.email);

            if (!session) {
                throw new Error('Login succeeded, but no valid JWT session was returned.');
            }

            const user = storeAuthSession(session);
            toast.success('Welcome back.');
            console.log('Logged in user:', user);
            setTimeout(() => {
            }, 1000);
            router.replace(isAdminUser(user) ? '/admin/panel' : '/chat');
        } catch (loginError) {
            const message = loginError instanceof Error ? loginError.message : 'Unable to sign in.';
            setError(message);
            toast.error(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.2),_transparent_32%),linear-gradient(180deg,_#0f172a_0%,_#111827_45%,_#020617_100%)] px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
            <ToastContainer position="top-right" />
            <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-[0_30px_80px_rgba(15,23,42,0.45)] backdrop-blur md:grid-cols-[1.15fr_0.85fr]">
                <section className="relative flex flex-col justify-between overflow-hidden px-6 py-8 sm:px-10 sm:py-10">
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(56,189,248,0.15),transparent_45%,rgba(16,185,129,0.12))]" />
                    <div className="relative">
                        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
                            Secure Workspace
                        </div>
                        <h1 className="mt-6 max-w-xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                            Sign in with your JWT session, not scattered browser state.
                        </h1>
                        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                            Your session now lives in cookies, API requests read the same token, and protected pages resolve your user id from the JWT payload.
                        </p>
                    </div>

                    <div className="relative mt-10 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/10 bg-slate-950/30 p-4">
                            <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Auth source</p>
                            <p className="mt-2 text-lg font-semibold text-white">Cookie-backed JWT</p>
                            <p className="mt-2 text-sm text-slate-300">Route guards, chat state, and logout all use the same token cookie.</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-slate-950/30 p-4">
                            <p className="text-xs uppercase tracking-[0.18em] text-slate-400">User identity</p>
                            <p className="mt-2 text-lg font-semibold text-white">Decoded from token</p>
                            <p className="mt-2 text-sm text-slate-300">The app derives `uid`, role, and profile claims directly from the stored JWT payload.</p>
                        </div>
                    </div>
                </section>

                <section className="flex items-center bg-slate-950/65 px-6 py-8 sm:px-10">
                    <div className="w-full">
                        <div className="mb-8">
                            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">TantraSYNC</p>
                            <h2 className="mt-3 text-3xl font-semibold text-white">Welcome back</h2>
                            <p className="mt-2 text-sm text-slate-400">
                                Enter your credentials to continue to chat and admin tools.
                            </p>
                        </div>

                        <form className="space-y-5" onSubmit={handleLoginSubmit}>
                            <label className="block">
                                <span className="mb-2 block text-sm font-medium text-slate-200">Email</span>
                                <input
                                    type="email"
                                    name="email"
                                    value={loginData.email}
                                    onChange={(event) => setLoginData({ ...loginData, email: event.target.value })}
                                    autoComplete="email"
                                    className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-base text-white outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
                                    placeholder="you@example.com"
                                    required
                                />
                            </label>

                            <label className="block">
                                <span className="mb-2 block text-sm font-medium text-slate-200">Password</span>
                                <input
                                    type="password"
                                    name="password"
                                    value={loginData.password}
                                    onChange={(event) => setLoginData({ ...loginData, password: event.target.value })}
                                    autoComplete="current-password"
                                    className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-base text-white outline-none transition focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
                                    placeholder="Enter your password"
                                    required
                                />
                            </label>

                            {error && (
                                <div className="rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="inline-flex w-full items-center justify-center rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isSubmitting ? 'Signing you in...' : 'Sign in'}
                            </button>
                        </form>

                        <div className="mt-6 space-y-3 text-sm text-slate-400">
                            <p>
                                {gatewayBaseUrl
                                    ? 'Login is using NEXT_PUBLIC_BACKEND directly and the returned JWT will be stored in cookies.'
                                    : 'Login is using the same-origin /api proxy so the browser never talks to the non-HTTPS backend directly.'}
                            </p>
                            <div className="flex items-center justify-between">
                                <a href="/signup" className="text-cyan-300 transition hover:text-cyan-200">
                                    Create an account
                                </a>
                                <a href="/chat" className="text-slate-500 transition hover:text-slate-300">
                                    Back to chat
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Login;
