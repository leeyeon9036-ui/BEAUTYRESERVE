import AdminLogin from '../AdminLogin';

export default function AdminLoginExample() {
  return <AdminLogin onLogin={(user, pass) => console.log('Login:', user, pass)} />;
}
