import AuthCard from '../../components/auth/AuthCard';
import AdminLoginForm from '../../components/admin/AdminLoginForm';

function AdminLogin() {
  return (
    <AuthCard
      title="Admin Portal"
      subtitle="Restricted access. Authorized personnel only."
    >
      <AdminLoginForm />
    </AuthCard>
  );
}

export default AdminLogin;
