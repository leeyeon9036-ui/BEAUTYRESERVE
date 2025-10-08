import { useState } from "react";
import AdminLogin from "@/components/AdminLogin";
import AdminDashboard from "@/components/AdminDashboard";

//todo: remove mock functionality
const mockBookings = [
  {
    id: 1,
    date: "2024-11-15",
    time: "14:00",
    name: "김철수",
    phone: "010-1234-5678",
    school: "서울대학교",
    studentId: "20241001",
    email: "kim@email.com",
    location: "안암동",
    priceRange: "2만원 - 3만원",
    stylistGender: "무관",
    stylistAge: "20대",
    desiredStyle: "레이어드컷",
    additionalRequests: "앞머리 자연스럽게 해주세요"
  },
  {
    id: 2,
    date: "2024-11-16",
    time: "10:30",
    name: "이영희",
    phone: "010-9876-5432",
    school: "고려대학교",
    studentId: "20232345",
    email: "lee@email.com",
    location: "정릉1동",
    priceRange: "1만원 - 2만원",
    stylistGender: "여성",
    stylistAge: "30대",
    desiredStyle: "단발",
    additionalRequests: ""
  }
];

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = (username: string, password: string) => {
    if (username === "admin" && password === "1234") {
      setIsAuthenticated(true);
    } else {
      alert("아이디 또는 비밀번호가 올바르지 않습니다.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return <AdminDashboard bookings={mockBookings} onLogout={handleLogout} />;
}
