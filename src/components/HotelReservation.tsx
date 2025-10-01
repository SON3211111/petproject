import { useRef, useEffect, useState } from "react";

function HotelReservation() {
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
      <h2 className="text-2xl font-bold">예약 페이지</h2>
      <p className="mt-2">호텔 예약은 여기서</p>
    </section>
  );
}
export default HotelReservation;