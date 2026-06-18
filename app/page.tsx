"use client"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#E8E0D0] flex justify-center p-12">

      <div className="w-[1100px]">

        {/* จอ */}
        <div className="relative bg-[#1A1A1A] rounded-t-[20px] p-5 shadow-2xl w-full h-[560px] overflow-visible">
          
          {/* เนื้อหา */}
          <div className="bg-[#FDFAF4] w-full rounded-lg">

            <nav className="flex items-center justify-between px-8 py-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#28C840]" />
                <span className="text-lg font-extrabold">
                  Venisst<span className="text-[#5C6B3A]">.</span>dev
                </span>
              </div>
              <div className="flex gap-6">
                {["Work", "About", "Resume", "Contact"].map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`}
                    className="text-sm font-semibold text-[#A89070] hover:text-[#2C2010]">
                    {item}
                  </a>
                ))}
              </div>
              <button className="text-sm font-bold px-5 py-2 rounded-full bg-[#3D2E1E] text-white hover:bg-[#2C2010]">
                Hire me ✦
              </button>
            </nav>

            <div className="p-8">content here</div>
            <div className="p-8">content here</div>
            <div className="p-8">content here</div>
            <div className="p-8">content here</div>
            <div className="p-8">content here</div>

            <div className="p-8">content here</div>
            <div className="p-8">content here</div>
            

            <footer className="p-8 bg-[#3D2E1E]">
              <p className="text-[#A89070]">Footer section</p>
            </footer>

          </div>
        </div>

        {/* ส่วนล่าง monitor */}
        <div className="bg-[#d3cdcdce] rounded-b-[20px] p-13 shadow-2xl w-full" />

      

      </div>
    </div>
  )
}