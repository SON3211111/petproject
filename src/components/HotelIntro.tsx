import { useRef, useEffect, useState } from "react";

function HotelIntro() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={`section slide-section${visible ? " visible" : ""}`}>
      <h2 className="text-2xl font-bold">호텔 소개</h2>
      <p className="mt-2">저희 호텔은 반려동물을 위한 다양한 시설들이 구비되어 있습니다</p>
      <p className="mt-2">지친 반려동물이 걱정되셨다면, 잘 찾아오셨습니다!</p>
      <p className="mt-2">편히 쉬고 있는 반려동물을 보며 함께 힐링하시길 바라겠습니다.</p>
    </section>
  );
}
export default HotelIntro;