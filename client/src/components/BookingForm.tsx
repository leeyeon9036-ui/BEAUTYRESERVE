import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Clock, User, Phone, School, Mail, MapPin, DollarSign, Users } from "lucide-react";

const TIME_SLOTS = Array.from({ length: 23 }, (_, i) => {
  const hour = Math.floor(9 + i / 2);
  const minute = i % 2 === 0 ? "00" : "30";
  return `${hour.toString().padStart(2, "0")}:${minute}`;
});

const SEONGBUK_DONGS = [
  "돈암1동", "돈암2동", "안암동", "보문동", "정릉1동", "정릉2동", "정릉3동", "정릉4동",
  "길음1동", "길음2동", "종암동", "월곡1동", "월곡2동", "장위1동", "장위2동", "장위3동", "석관동"
];

const PRICE_RANGES = [
  "1만원 이하", "1만원 - 2만원", "2만원 - 3만원", "3만원 - 5만원", "5만원 이상"
];

const GENDER_OPTIONS = ["남성", "여성", "무관"];
const AGE_RANGES = ["20대", "30대", "40대", "50대 이상", "무관"];

export default function BookingForm() {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    name: "",
    phone: "",
    school: "",
    studentId: "",
    email: "",
    location: "",
    priceRange: "",
    stylistGender: "",
    stylistAge: "",
    desiredStyle: "",
    additionalRequests: "",
    photo: null as File | null,
  });

  const [photoPreview, setPhotoPreview] = useState<string>("");

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, photo: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const submitFormData = new FormData();
    submitFormData.append("date", formData.date);
    submitFormData.append("time", formData.time);
    submitFormData.append("name", formData.name);
    submitFormData.append("phone", formData.phone);
    submitFormData.append("school", formData.school);
    submitFormData.append("studentId", formData.studentId);
    submitFormData.append("email", formData.email);
    submitFormData.append("location", formData.location);
    submitFormData.append("priceRange", formData.priceRange);
    if (formData.stylistGender) submitFormData.append("stylistGender", formData.stylistGender);
    if (formData.stylistAge) submitFormData.append("stylistAge", formData.stylistAge);
    if (formData.desiredStyle) submitFormData.append("desiredStyle", formData.desiredStyle);
    if (formData.additionalRequests) submitFormData.append("additionalRequests", formData.additionalRequests);
    if (formData.photo) submitFormData.append("photo", formData.photo);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        body: submitFormData,
      });

      if (!response.ok) {
        throw new Error("Failed to submit booking");
      }

      const result = await response.json();
      alert("예약 신청이 완료되었습니다!");
      
      // Reset form
      setFormData({
        date: "",
        time: "",
        name: "",
        phone: "",
        school: "",
        studentId: "",
        email: "",
        location: "",
        priceRange: "",
        stylistGender: "",
        stylistAge: "",
        desiredStyle: "",
        additionalRequests: "",
        photo: null,
      });
      setPhotoPreview("");
    } catch (error) {
      console.error("Error submitting booking:", error);
      alert("예약 신청 중 오류가 발생했습니다. 다시 시도해주세요.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-6xl mx-auto px-4 py-12" id="booking-form">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">예약 신청하기</h2>
        <p className="text-muted-foreground">아래 정보를 입력하시면 맞춤 미용실을 추천해드립니다</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              예약 정보
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                예약 날짜 *
              </Label>
              <Input
                id="date"
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                data-testid="input-date"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="time" className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                시간대 *
              </Label>
              <Select value={formData.time} onValueChange={(value) => setFormData({ ...formData, time: value })} required>
                <SelectTrigger id="time" data-testid="select-time">
                  <SelectValue placeholder="시간을 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  {TIME_SLOTS.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {slot}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">이름 *</Label>
              <Input
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="홍길동"
                data-testid="input-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                전화번호 *
              </Label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="010-0000-0000"
                data-testid="input-phone"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="school" className="flex items-center gap-2">
                <School className="w-4 h-4" />
                학교 *
              </Label>
              <Input
                id="school"
                required
                value={formData.school}
                onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                placeholder="OO대학교"
                data-testid="input-school"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="studentId">학번 *</Label>
              <Input
                id="studentId"
                required
                value={formData.studentId}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                placeholder="20241234"
                data-testid="input-student-id"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                이메일 *
              </Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="example@email.com"
                data-testid="input-email"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              요구사항
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="location">위치 *</Label>
              <Select value={formData.location} onValueChange={(value) => setFormData({ ...formData, location: value })} required>
                <SelectTrigger id="location" data-testid="select-location">
                  <SelectValue placeholder="성북구 동을 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  {SEONGBUK_DONGS.map((dong) => (
                    <SelectItem key={dong} value={dong}>
                      {dong}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="priceRange" className="flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                가격 *
              </Label>
              <Select value={formData.priceRange} onValueChange={(value) => setFormData({ ...formData, priceRange: value })} required>
                <SelectTrigger id="priceRange" data-testid="select-price">
                  <SelectValue placeholder="희망 가격대를 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  {PRICE_RANGES.map((range) => (
                    <SelectItem key={range} value={range}>
                      {range}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="stylistGender" className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                미용사 성별
              </Label>
              <Select value={formData.stylistGender} onValueChange={(value) => setFormData({ ...formData, stylistGender: value })}>
                <SelectTrigger id="stylistGender" data-testid="select-gender">
                  <SelectValue placeholder="성별 선택" />
                </SelectTrigger>
                <SelectContent>
                  {GENDER_OPTIONS.map((gender) => (
                    <SelectItem key={gender} value={gender}>
                      {gender}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="stylistAge">미용사 연령대</Label>
              <Select value={formData.stylistAge} onValueChange={(value) => setFormData({ ...formData, stylistAge: value })}>
                <SelectTrigger id="stylistAge" data-testid="select-age">
                  <SelectValue placeholder="연령대 선택" />
                </SelectTrigger>
                <SelectContent>
                  {AGE_RANGES.map((age) => (
                    <SelectItem key={age} value={age}>
                      {age}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="desiredStyle">원하는 스타일</Label>
              <Input
                id="desiredStyle"
                value={formData.desiredStyle}
                onChange={(e) => setFormData({ ...formData, desiredStyle: e.target.value })}
                placeholder="예: 단발, 레이어드컷, 파마 등"
                data-testid="input-style"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="additionalRequests">기타 요청사항</Label>
              <Textarea
                id="additionalRequests"
                value={formData.additionalRequests}
                onChange={(e) => setFormData({ ...formData, additionalRequests: e.target.value })}
                placeholder="추가로 요청하실 사항이 있으시면 작성해주세요"
                rows={3}
                data-testid="textarea-requests"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="photo">사진 업로드</Label>
              <Input
                id="photo"
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                data-testid="input-photo"
              />
              {photoPreview && (
                <div className="mt-2">
                  <img src={photoPreview} alt="Preview" className="w-32 h-32 object-cover rounded-md" />
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="text-center">
        <Button type="submit" size="lg" className="px-12 py-6 text-lg" data-testid="button-submit">
          예약 신청하기
        </Button>
      </div>
    </form>
  );
}
