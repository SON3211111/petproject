import { motion } from "framer-motion";
import shopImg from "../assets/img/shops.png"; // 캐릭터 일러스트 이미지

const PetshopSection = () => {
    return (
        <section id="petshop" className="w-full bg-white py-24 px-6 border-t border-gray-100">
            <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">

                {/* 텍스트 설명 */}
                <motion.div
                    className="text-center md:text-left"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once:false, amount: 0.3 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                        반려동물 용품샵
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8">
                        간식, 장난감, 패션까지! <br />
                        우리 아이를 위한 모든 용품을 한 곳에서 편하게 쇼핑하세요.
                    </p>
                    <a href="#petshop" className="inline-flex items-center gap-2 text-brown-50 font-semibold  hover:translate-x-1 transition-all duration-300">
                        쇼핑할뤠이
                    </a>
                </motion.div>

                {/* 캐릭터 이미지 */}
                <motion.img
                    src={shopImg}
                    alt="펫샵 캐릭터"
                    className="w-[260px] md:w-[340px] h-auto object-contain"
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once:false, amount: 0.3 }}
                />
            </div>
        </section>
    );
};

export default PetshopSection;
