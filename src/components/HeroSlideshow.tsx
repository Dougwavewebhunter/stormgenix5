import { useEffect, useState } from "react";
import hero from "@/assets/hero-furniture.jpg";
import catSchool from "@/assets/cat-school.jpg";
import catOffice from "@/assets/cat-office.jpg";
import catChurch from "@/assets/cat-church.jpg";
import catBoardroom from "@/assets/cat-boardroom.jpg";
import catIndustrial from "@/assets/cat-industrial.jpg";

const slides = [hero, catOffice, catSchool, catBoardroom, catChurch, catIndustrial];

export function HeroSlideshow() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 4500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {slides.map((src, idx) => (
        <img
          key={src}
          src={src}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1800ms] ease-out ${
            idx === i ? "opacity-50 scale-105" : "opacity-0 scale-100"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background" />
      <div className="absolute inset-0 grid-bg opacity-40" />
    </div>
  );
}
