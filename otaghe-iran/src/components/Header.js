import myLogo from "../data/images/otagh-logo.png";

const Header = () => {
  return (
    <header className="bg-white shadow-md p-4 gap-10 flex justify-center items-center border-b">
      <img class="w-[190px] h-[65px]" src={myLogo} alt="otagh-logo" />
      <nav className="flex overflow-x-auto scrollbar-hide gap-6 text-md font-semibold text-[#333333]-700">
        <a href="#">اخبار</a>
        <a href="#">رویداد</a>
        <a href="#">ورزشی</a>
        <a href="#">اجتماعی</a>
        <a href="#">اقتصادی</a>
        <a href="#">فرهنگی و هنری</a>
        <a href="#">علمی پزشکی</a>
        <a href="#">فیلم و صوت</a>
        <a href="#" className="text-red-500">
          ● live
        </a>
      </nav>
    </header>
  );
};

export default Header;
