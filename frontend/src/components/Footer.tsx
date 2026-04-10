export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-[#1a5f5f] to-[#1a4d4d] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-6">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Product Info */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-white mb-4">제품</h3>
            <p className="text-sm text-gray-200">
              <span className="font-medium">AIGO 키즈 챗봇</span>
            </p>
          </div>

          {/* Team Info */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-white mb-4">팀</h3>
            <p className="text-sm text-gray-200">수원왕갈비국밥</p>
          </div>

          {/* Development Team */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-white mb-4">개발</h3>
            <ul className="text-sm text-gray-200 space-y-1">
              <li>황영혜</li>
              <li>변준성</li>
              <li>장지현</li>
              <li>최동훈</li>
            </ul>
          </div>

          {/* Contact & Hosting */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-white mb-4">정보</h3>
            <p className="text-sm text-gray-200">
              <span className="block mb-2">
                <strong>호스팅:</strong> Amazon Web Service
              </span>
              <span className="block">
                <strong>문의:</strong>
                <a
                  href="mailto:gmmicky1026@gmail.com"
                  className="text-blue-300 hover:text-blue-100 transition-colors ml-1"
                >
                  gmmicky1026@gmail.com
                </a>
              </span>
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-400 opacity-30 my-8"></div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-300">
          <p>© 2025 AIGO 키즈 챗봇. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Made with care for kids everywhere</p>
        </div>
      </div>
    </footer>
  )
}
