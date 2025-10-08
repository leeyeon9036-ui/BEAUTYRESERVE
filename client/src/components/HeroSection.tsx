import { Button } from "@/components/ui/button";
import { Scissors } from "lucide-react";

interface HeroSectionProps {
  onBookingClick: () => void;
}

export default function HeroSection({ onBookingClick }: HeroSectionProps) {
  return (
    <div className="relative min-h-[500px] md:min-h-[600px] flex items-center justify-center bg-gradient-to-br from-primary via-primary/90 to-accent/80 text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-white/10 rounded-full backdrop-blur-sm">
            <Scissors className="w-12 h-12" />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          성북구 대학생 전용
          <br />
          미용실 예약 서비스
        </h1>
        
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          간편한 예약으로 학생 할인 혜택을 받으세요
          <br />
          검증된 미용실에서 합리적인 가격에 스타일을 완성하세요
        </p>
        
        <Button 
          size="lg" 
          variant="outline"
          className="bg-white/10 border-white/30 text-white backdrop-blur-md hover:bg-white/20 text-lg px-8 py-6"
          onClick={onBookingClick}
          data-testid="button-start-booking"
        >
          지금 예약하기
        </Button>
      </div>
    </div>
  );
}
