import { useState } from "react";
import {
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaInfoCircle,
  FaTimes,
  FaSnapchatGhost,
} from "react-icons/fa";
import profileImg from "../assets/alok.JPG.jpeg";

const ProfileCard = () => {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {/* Main Card */}
      <div className="relative max-w-sm w-full bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Image */}
        <div className="relative">
          <img
            src={profileImg}
            alt="profile"
            className="w-full h-72 object-cover"
          />

          {/* Info Button */}
          <button
            onClick={() => setShowInfo(true)}
            className="absolute top-4 right-4 bg-black/70 text-white p-2 rounded-full"
          >
            <FaInfoCircle />
          </button>
        </div>

        {/* Name */}
        <div className="p-4 text-center">
          <h2 className="text-xl font-semibold">Alok Tanwar</h2>

          {/* Social Icons */}
          <div className="flex justify-center gap-6 mt-4 text-2xl">
            <a
              href="https://www.instagram.com/x1_alok_18?igsh=MXJudmg0NG0yZXVpNA=="
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-500 hover:scale-110 transition"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.snapchat.com/add/aloktanwar25340?share_id=R_3VdWUIGag&locale=en-GB"
              target="_blank"
              rel="noopener noreferrer"
              className=" #FFF30B hover:scale-110 transition"
            >
              <FaSnapchatGhost style={{ color: "#FFFC00" }}/>
            </a>

            <a
              href="https://www.facebook.com/share/1FPSGJGXa1/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:scale-110 transition"
            >
              <FaFacebook />
            </a>
          </div>
        </div>
      </div>

      {/* Info Card */}
      {showInfo && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white max-w-sm w-full rounded-2xl p-5 relative">
            {/* Close Button */}
            <button
              onClick={() => setShowInfo(false)}
              className="absolute top-3 right-3 text-gray-600 text-xl"
            >
              <FaTimes />
            </button>

            <h3 className="text-lg font-semibold mb-3">Profile Information</h3>

            <div className="text-sm text-gray-700 space-y-2">
              <p>📧aloktanwar18@gmail.com </p>
              <p>📞+91 9131004645</p>
              <p>🏠 Sanawad, Madhya Pradesh</p>
              <p>🍾🎂 On My Birth (12/09/2008)
                {/* 🔗{" "}
                <a
                  href="https://example.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  example.com
                </a> */}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileCard;