import { FaFacebook, FaWhatsapp, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";
import { SiVercel } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-black text-white p-6 flex flex-col items-center gap-4">
      <p>© {new Date().getFullYear()} Khurram Shahzad VIP</p>
      <div className="flex gap-6 text-2xl">
        <a href="https://facebook.com" target="_blank" className="hover:text-blue-400"><FaFacebook /></a>
        <a href="https://tiktok.com/@khurramshazad1214" target="_blank" className="hover:text-pink-500"><FaTiktok /></a>
        <a href="https://wa.me/923455150512" target="_blank" className="hover:text-green-400"><FaWhatsapp /></a>
        <a href="mailto:khurram055150512@gmail.com" className="hover:text-red-400"><FaEnvelope /></a>
        <a href="https://github.com" target="_blank" className="hover:text-gray-400"><FaGithub /></a>
        <a href="https://linkedin.com" target="_blank" className="hover:text-blue-500"><FaLinkedin /></a>
        <a href="https://vercel.com" target="_blank" className="hover:text-white"><SiVercel /></a>
      </div>
    </footer>
  );
}
