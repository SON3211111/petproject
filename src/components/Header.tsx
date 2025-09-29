import logo from "../assets/img/logo.png";

const Header = () => {
  return (
    <header className="w-full flex items-center justify-between px-6 py-4 bg-white shadow-sm fixed top-0 left-0 z-50">
      {/* 로고 */}
       <a href="#hero" className="flex items-center gap-2">
        <img src={logo} alt="로고" className="w-10 h-10 object-contain" />
        <h1 className="text-xl font-bold text-gray-800">월월컹컹으르르컹컹</h1>
      </a>

      {/* 메뉴 (선택) */}
      <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
        <a href="#hero" className="hover:text-blue-500 transition">홈</a>
        <a href="#services" className="hover:text-blue-500 transition">서비스</a>
        <a href="#contact" className="hover:text-blue-500 transition">소개</a>
        <a href="#contact" className="hover:text-blue-500 transition">공지사항</a>
        <a href="#contact" className="hover:text-blue-500 transition">문의</a>
      </nav>
    </header>
  );
};

export default Header;
