import React, { useState } from 'react';
import {
    signInWithPopup,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

const Login = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleGoogleSignIn = async () => {
        try {
            await signInWithPopup(auth, googleProvider);
        } catch (err) {
            setError("Failed to sign in with Google: " + err.message);
        }
    };

    const handleEmailAuth = async (e) => {
        e.preventDefault();
        setError('');

        try {
            if (isSignUp) {
                await createUserWithEmailAndPassword(auth, email, password);
            } else {
                await signInWithEmailAndPassword(auth, email, password);
            }
        } catch (err) {
            setError("Authentication failed: " + err.message);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <div className="logo-icon large"><i className="fa-solid fa-check"></i></div>
                    <h1>Taskly</h1>
                    <p>Login to manage your tasks</p>
                </div>

                {error && <div className="error-message">{error}</div>}

                <button className="btn-google" onClick={handleGoogleSignIn}>
                    <i className="fa-brands fa-google"></i> Continue with Google
                </button>

                <div className="divider"><span>OR</span></div>

                <form onSubmit={handleEmailAuth} className="login-form">
                    <div className="form-group">
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-submit">
                        {isSignUp ? 'Sign Up' : 'Sign In'}
                    </button>
                </form>

                <div className="toggle-auth">
                    <p>
                        {isSignUp ? "Already have an account?" : "Don't have an account?"}
                        <span onClick={() => setIsSignUp(!isSignUp)}>
                            {isSignUp ? ' Sign In' : ' Sign Up'}
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
