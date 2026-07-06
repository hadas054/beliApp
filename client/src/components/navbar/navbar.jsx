import logo from "../../assets/images/logo.png";
import {
  FiSearch,
  FiUser,
  FiHeart,
  FiShoppingBag,
  FiMenu,
} from "react-icons/fi";

function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-pink-100">
      <div className="bg-[#F8EEF0] overflow-hidden py-2">
        <div className="marquee text-[#B08A4E] text-xs tracking-[0.25em]">
          <span className="px-8">
            ✨ FREE SHIPPING WORLDWIDE ✦ NEW COLLECTION AVAILABLE ✦ HANDCRAFTED JEWELRY ✦ LIFETIME WARRANTY ✦ 30 DAYS RETURNS ✦
          </span>

          <span className="px-8">
            ✨ FREE SHIPPING WORLDWIDE ✦ NEW COLLECTION AVAILABLE ✦ HANDCRAFTED JEWELRY ✦ LIFETIME WARRANTY ✦ 30 DAYS RETURNS ✦
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto h-28 px-6 grid grid-cols-3 items-center">
        <div className="flex justify-start">
          <button className="lg:hidden text-2xl text-[#2C2C2C]">
            <FiMenu />
          </button>

          <nav className="hidden lg:flex gap-8 text-sm tracking-[0.18em] text-[#2C2C2C]">
            <a className="hover:text-[#B08A4E] transition" href="#">
              HOME
            </a>
            <a className="hover:text-[#B08A4E] transition" href="#">
              SHOP
            </a>
            <a className="hover:text-[#B08A4E] transition" href="#">
              COLLECTIONS
            </a>
            <a className="hover:text-[#B08A4E] transition" href="#">
              ABOUT
            </a>
            <a className="hover:text-[#B08A4E] transition" href="#">
              CONTACT
            </a>
          </nav>
        </div>

        <div className="flex justify-center">
          <img
            src={logo}
            alt="Beli Horovitz Fine Jewelry"
            className="h-28 object-contain transition duration-300 hover:scale-105"
          />
        </div>

        <div className="flex justify-end items-center gap-5 text-xl text-[#2C2C2C]">
          <FiSearch className="hover:text-[#B08A4E] transition cursor-pointer" />
          <FiUser className="hidden sm:block hover:text-[#B08A4E] transition cursor-pointer" />
          <FiHeart className="hidden sm:block hover:text-[#B08A4E] transition cursor-pointer" />
          <FiShoppingBag className="hover:text-[#B08A4E] transition cursor-pointer" />
        </div>
      </div>
    </header>
  );
}

export default Navbar;