import { useState } from 'react';
import AuthCard from '../../components/auth/AuthCard';
import RoleSelector from '../../components/auth/RoleSelector';
import LoginForm from '../../components/auth/LoginForm';

// ─── Public Login page (Buyer/Seller only) ─────────────────────────────────

function Login() {
  const [role, setRole] = useState('buyer');

  const headings = {
    buyer: 'Welcome Back',
    seller: 'Welcome Back',
  };

  const subtitles = {
    buyer: 'Sign in to your buyer account to start bidding.',
    seller: 'Sign in to your seller account to manage your listings.',
  };

  return (
    <AuthCard
      title={headings[role] || 'Welcome Back'}
      subtitle={subtitles[role] || 'Sign in to your account.'}
    >
      <RoleSelector
        selected={role}
        onChange={setRole}
        allowedRoles={['buyer', 'seller']}
      />

      <LoginForm role={role} />
    </AuthCard>
  );
}

export default Login;
