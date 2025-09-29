import { motion } from "framer-motion";
import hotelImg from "../assets/img/hotel.png"; // 캐릭터 일러스트 이미지

const HotelSection = () => {
    return (
        <section id="hotel" className="w-full bg-white py-24 px-6 border-t border-gray-100">
            <div className="max-w-4xl mx-auto text-center flex flex-col items-center">

                {/* 이미지 위에 텍스트 쌓기 구조 */}
                <motion.img
                    src={hotelImg}
                    alt="호텔 캐릭터"
                    className="w-[260px] h-auto object-contain mb-8"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once:false, amount: 0.3 }}
                />

                <motion.h2
                    className="text-4xl md:text-5xl font-bold text-gray-800 mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once:false, amount: 0.3 }}
                >
                    집보다 좋은듯?
                </motion.h2>

                <motion.p
                    className="text-base md:text-lg text-gray-600 max-w-md leading-relaxed mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    viewport={{ once:false, amount: 0.3 }}
                >
                    출장이나 여행 중에도 걱정 없어요. <br />
                    쾌적한 숙소와 전문 케어로 편안한 하루를 보낼 수 있어요.
                </motion.p>

                <a href="#hospital" className="inline-flex items-center gap-2 text-brown-50 font-semibold  hover:translate-x-1 transition-all duration-300">
                    한번만 눌러봐
                </a>




            </div>
        </section>
    );
};

export default HotelSection;
