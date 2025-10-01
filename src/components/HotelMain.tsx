
import MainPic from "../assets/img/MainPic.png";
import { useRef, useEffect, useState } from "react";

function HotelMain() {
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
    <section ref={ref} className={`section slide-section${visible ? " visible" : ""}`} style={{ padding: 0 }}>
      <div className="main-image-box">
        <img src={MainPic} alt="메인 이미지" />
        <h1 className="main-image-title">애견호텔</h1>
      </div>
    </section>
  );
}
export default HotelMain;