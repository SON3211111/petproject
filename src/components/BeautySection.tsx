import { motion } from "framer-motion";
import beautyImg from "../assets/img/beauty.png";

const BeautySection = () => {
    return (
        <section id="beauty" className="w-full bg-white py-24 px-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
                <motion.div
                    className="w-full"
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                >
                    <img
                        src={beautyImg}
                        alt="미용 서비스"
                        className="rounded-3xl w-full h-[360px] object-cover"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                        히히 고양이 귀여워
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-6">
                        단순한 스타일링이 아닌,
                        우리 아이의 매력을 더욱 살리는 케어 서비스를 제공합니다.
                        털 관리, 발톱 정리, 귀 청소까지 한 번에!
                    </p>
                    <a href="#beauty" className="inline-flex items-center gap-2 text-brown-50 font-semibold  hover:translate-x-1 transition-all duration-300">
                        씻겨줘
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default BeautySection;
