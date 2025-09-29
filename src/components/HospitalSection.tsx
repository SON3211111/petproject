import { motion } from "framer-motion";
import hospitalImg from "../assets/img/hospital.png"; // 병원 캐릭터 일러스트

const HospitalSection = () => {
  return (
    <section
      id="hospital"
      className="w-full bg-white py-24 px-6 border-t border-gray-100"
    >
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">

        {/* 캐릭터 이미지 */}
        <motion.img
          src={hospitalImg}
          alt="병원 캐릭터"
          className="w-[260px] h-auto object-contain mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once:false, amount: 0.3 }}
        />

        {/* 타이틀 */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-gray-800 mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once:false, amount: 0.3 }}
        >
          콜록콜록 🤧
        </motion.h2>

        {/* 설명 텍스트 */}
        <motion.p
          className="text-base md:text-lg text-gray-600 max-w-md leading-relaxed mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once:false, amount: 0.3 }}
        >
          정기 검진부터 예방접종까지<br />
          믿을 수 있는 우리 아이 전용 동물병원이에요.
        </motion.p>

        {/* 링크 스타일 버튼 */}
        <motion.a
          href="#petshop"
          className="inline-flex items-center gap-2 text-brown-500 font-semibold hover:underline hover:translate-x-1 transition-all duration-300"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once:false, amount: 0.3 }}
        >
          아파아파 
        </motion.a>
      </div>
    </section>
  );
};

export default HospitalSection;
