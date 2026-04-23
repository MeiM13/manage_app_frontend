import { useState } from 'react';
import axios from 'axios';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:3000/auth/login', {
                username,
                password,
            });
            console.log(res);
            setMessage(`登录成功！欢迎 ${res.data.user.username}`);
            // 存储 token（模拟）
            localStorage.setItem('token', res.data.access_token);
            // 可以跳转到首页或 dashboard
        } catch (err: any) {
            console.error(err);
            setMessage(err.response?.data?.message || '登录失败');
        }
    };

    return (
        <div style={{ maxWidth: 400, margin: '50px auto' }}>
            <h2>登录</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>邮箱：</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>密码：</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">登录</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
}

export default Login;