import { motion } from "framer-motion";
import logo from "../assets/img/logo.png";

const HeroSection = () => {
  return (
    <section className="w-full bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* 로고 + 텍스트 그룹 */}
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* 로고 이미지 */}
          <motion.img
            src={logo}
            alt="귀여운 강아지"
            className="w-[320px] h-auto mx-auto rounded-3xl mb-6"
            animate={{
              x: [0, 10, -10, 0],
              rotate: [0, 2, -2, 0],
            }}
            transition={{
              x: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            }}
          />

          {/* 타이틀 */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-4">
            으르르르월월월월
          </h1>
        </motion.div>

        {/* 설명 텍스트 */}
        <motion.p
          className="text-base md:text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto mt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          멍멍멍클크릌르클르르웡루어루어ㅜ러우렁쿨엌크크엌어ㅓㅋㅇ엌ㅇ커엌엌ㅇㅋㅋㅇ런어라ㅓㅁㄴ앎ㄴㅇ렁커ㅓㅇㅋㅋ어멍멍멍...
        </motion.p>
      </div>
    </section>
  );
};

export default HeroSection;
