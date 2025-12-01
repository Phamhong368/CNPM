import React, { useState } from 'react';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    function validate() {
        if (!username.trim()) return 'Vui lòng nhập tên tài khoản.';
        if (!password) return 'Vui lòng nhập mật khẩu.';
        if (password.length < 4) return 'Mật khẩu phải có ít nhất 4 ký tự.';
        return '';
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        const v = validate();
        if (v) {
            setError(v);
            return;
        }
        setLoading(true);
        try {
            // MOCK: simulate API call
            await new Promise((r) => setTimeout(r, 900));
            // For demo: accept username 'admin' and password '1234'
            if (username === 'admin' && password === '1234') {
                // success
                alert(`Đăng nhập thành công!\nusername=${username}\nremember=${remember}`);
            } else {
                setError('Tên tài khoản hoặc mật khẩu không chính xác.');
            }
        } catch (err) {
            setError('Lỗi kết nối. Vui lòng thử lại.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
            <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-md ring-1 ring-slate-200">
                <h1 className="text-2xl font-semibold mb-2 text-center">Đăng nhập</h1>
                <p className="text-sm text-slate-500 mb-6 text-center">Đăng nhập để tiếp tục vào ứng dụng.</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="username">Tài khoản</label>
                        <input
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                            placeholder="Nhập tên tài khoản"
                            autoComplete="username"
                            aria-label="username"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="password">Mật khẩu</label>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                                placeholder="Nhập mật khẩu"
                                autoComplete="current-password"
                                aria-label="password"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword((s) => !s)}
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-slate-500 hover:text-slate-700"
                                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                            >
                                {showPassword ? 'Ẩn' : 'Hiện'}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <label className="inline-flex items-center text-sm">
                            <input
                                type="checkbox"
                                checked={remember}
                                onChange={(e) => setRemember(e.target.checked)}
                                className="h-4 w-4 rounded text-indigo-600 border-slate-300"
                            />
                            <span className="ml-2 text-slate-700">Ghi nhớ đăng nhập</span>
                        </label>
                        <a href="#" className="text-sm text-indigo-600 hover:underline">Quên mật khẩu?</a>
                    </div>

                    {error && <div className="text-sm text-red-600">{error}</div>}

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-60"
                        >
                            {loading ? 'Đang xử lý...' : 'Đăng nhập'}
                        </button>
                    </div>
                </form>

                <div className="mt-6 text-center text-sm text-slate-500">
                    Chưa có tài khoản? <a href="#" className="text-indigo-600 hover:underline">Đăng ký</a>
                </div>

                <div className="mt-6">
                    <div className="relative my-4">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200" />
                        </div>
                        <div className="relative flex justify-center text-xs">
                            <span className="bg-white px-2 text-slate-400">Hoặc đăng nhập bằng</span>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button className="flex-1 py-2 rounded-lg border border-slate-200 hover:bg-slate-50">Google</button>
                        <button className="flex-1 py-2 rounded-lg border border-slate-200 hover:bg-slate-50">Facebook</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
