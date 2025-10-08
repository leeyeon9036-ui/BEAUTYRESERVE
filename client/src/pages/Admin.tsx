import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import AdminLogin from "@/components/AdminLogin";
import AdminDashboard from "@/components/AdminDashboard";
import { queryClient } from "@/lib/queryClient";

interface Booking {
  id: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  school: string;
  studentId: string;
  email: string;
  location: string;
  priceRange: string;
  stylistGender: string | null;
  stylistAge: string | null;
  desiredStyle: string | null;
  additionalRequests: string | null;
  photoUrl: string | null;
  createdAt: string;
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch("/api/admin/check", {
          credentials: "include",
        });
        const data = await response.json();
        setIsAuthenticated(data.isAdmin);
      } catch (error) {
        console.error("Error checking auth:", error);
      } finally {
        setIsChecking(false);
      }
    };
    checkAuth();
  }, []);

  const { data: bookings = [], refetch } = useQuery<Booking[]>({
    queryKey: ["/api/bookings"],
    enabled: isAuthenticated,
    queryFn: async () => {
      const response = await fetch("/api/bookings", {
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Failed to fetch bookings");
      }
      return response.json();
    },
  });

  const loginMutation = useMutation({
    mutationFn: async ({ username, password }: { username: string; password: string }) => {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Login failed");
      }
      return response.json();
    },
    onSuccess: () => {
      setIsAuthenticated(true);
      refetch();
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/admin/logout", {
        method: "POST",
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Logout failed");
      }
      return response.json();
    },
    onSuccess: () => {
      setIsAuthenticated(false);
      queryClient.clear();
    },
  });

  const handleLogin = async (username: string, password: string) => {
    try {
      await loginMutation.mutateAsync({ username, password });
    } catch (error) {
      alert("아이디 또는 비밀번호가 올바르지 않습니다.");
    }
  };

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">로딩 중...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  const formattedBookings = bookings.map((booking, index) => ({
    id: index + 1,
    date: booking.date,
    time: booking.time,
    name: booking.name,
    phone: booking.phone,
    school: booking.school,
    studentId: booking.studentId,
    email: booking.email,
    location: booking.location,
    priceRange: booking.priceRange,
    stylistGender: booking.stylistGender || "",
    stylistAge: booking.stylistAge || "",
    desiredStyle: booking.desiredStyle || "",
    additionalRequests: booking.additionalRequests || "",
  }));

  return <AdminDashboard bookings={formattedBookings} onLogout={handleLogout} />;
}
