import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { LogOut, Calendar, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Booking {
  id: number;
  date: string;
  time: string;
  name: string;
  phone: string;
  school: string;
  studentId: string;
  email: string;
  location: string;
  priceRange: string;
  stylistGender: string;
  stylistAge: string;
  desiredStyle: string;
  additionalRequests: string;
}

interface AdminDashboardProps {
  bookings: Booking[];
  onLogout: () => void;
}

export default function AdminDashboard({ bookings, onLogout }: AdminDashboardProps) {
  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">예약 관리 시스템</h1>
          <Button variant="outline" onClick={onLogout} data-testid="button-logout">
            <LogOut className="w-4 h-4 mr-2" />
            로그아웃
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">전체 예약</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-bookings">{bookings.length}</div>
              <p className="text-xs text-muted-foreground">총 예약 건수</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">오늘 예약</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-today-bookings">
                {bookings.filter(b => b.date === new Date().toISOString().split('T')[0]).length}
              </div>
              <p className="text-xs text-muted-foreground">오늘 날짜 예약</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">인기 지역</CardTitle>
              <Badge variant="secondary" className="font-normal">실시간</Badge>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-popular-location">
                {bookings.length > 0 ? bookings[0].location : "-"}
              </div>
              <p className="text-xs text-muted-foreground">가장 많은 예약</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>예약 목록</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>날짜</TableHead>
                    <TableHead>시간</TableHead>
                    <TableHead>이름</TableHead>
                    <TableHead>전화번호</TableHead>
                    <TableHead>학교</TableHead>
                    <TableHead>학번</TableHead>
                    <TableHead>이메일</TableHead>
                    <TableHead>위치</TableHead>
                    <TableHead>가격대</TableHead>
                    <TableHead>미용사 성별</TableHead>
                    <TableHead>미용사 연령</TableHead>
                    <TableHead>원하는 스타일</TableHead>
                    <TableHead>기타</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookings.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={13} className="text-center py-8 text-muted-foreground">
                        아직 예약이 없습니다
                      </TableCell>
                    </TableRow>
                  ) : (
                    bookings.map((booking) => (
                      <TableRow key={booking.id} data-testid={`row-booking-${booking.id}`}>
                        <TableCell className="whitespace-nowrap">{booking.date}</TableCell>
                        <TableCell className="whitespace-nowrap">{booking.time}</TableCell>
                        <TableCell className="whitespace-nowrap">{booking.name}</TableCell>
                        <TableCell className="whitespace-nowrap">{booking.phone}</TableCell>
                        <TableCell className="whitespace-nowrap">{booking.school}</TableCell>
                        <TableCell>{booking.studentId}</TableCell>
                        <TableCell className="whitespace-nowrap">{booking.email}</TableCell>
                        <TableCell className="whitespace-nowrap">{booking.location}</TableCell>
                        <TableCell className="whitespace-nowrap">{booking.priceRange}</TableCell>
                        <TableCell>{booking.stylistGender || "-"}</TableCell>
                        <TableCell>{booking.stylistAge || "-"}</TableCell>
                        <TableCell>{booking.desiredStyle || "-"}</TableCell>
                        <TableCell className="max-w-xs truncate">{booking.additionalRequests || "-"}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
