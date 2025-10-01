function Header() {
  return (
    <header className="hotel-header">
      <div className="header-inner">
        <div className="logo">🐾 Pethotel</div>
        <nav className="hotel-nav">
          <span className="menu-item">로비</span>
          <span className="menu-item">소개</span>
          <span className="menu-item">예약</span>
          <span className="menu-item">갤러리</span>
          <span className="menu-item">커뮤니티</span>
        </nav>
      </div>
    </header>
  );
}

export default Header;