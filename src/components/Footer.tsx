export function Footer() {
  return (
    <footer id="footer" className="bg-[#111111] border-t border-white/10 py-16 md:py-20">
      <div className="max-w-[1240px] mx-auto px-6 md:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
        {/* Location */}
        <div className="lg:col-span-5">
          <h3 className="text-xs uppercase tracking-[0.2em] text-[#f5f2eb] mb-5 font-medium">
            Location
          </h3>
          <div className="grid grid-cols-2 gap-6 text-xs text-[#a09c94] leading-relaxed">
            <div>
              <p>3346 Roosevelt Blvd</p>
              <p>1223 Roosevelt, NY</p>
            </div>
            <div>
              <p>4100 Madison Ave</p>
              <p>1223 Roosevelt, NY</p>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="lg:col-span-4">
          <h3 className="text-xs uppercase tracking-[0.2em] text-[#f5f2eb] mb-5 font-medium">
            Working Hours
          </h3>
          <div className="text-xs text-[#a09c94] space-y-2 leading-relaxed">
            <div className="flex justify-between max-w-[240px]">
              <span>Monday - Thursday</span>
              <span>10 am - 9 pm</span>
            </div>
            <div className="flex justify-between max-w-[240px]">
              <span>Friday</span>
              <span>4 pm - 11 pm</span>
            </div>
            <div className="flex justify-between max-w-[240px]">
              <span>Saturday - Sunday</span>
              <span>10 am - 11 pm</span>
            </div>
          </div>
        </div>

        {/* Brand */}
        <div className="lg:col-span-3 lg:text-right">
          <a href="#home" className="font-script text-4xl text-[#f5f2eb] block mb-2">
            Steakhouse
          </a>
          <a
            href="mailto:info@kitchen.com"
            className="text-xs text-[#a09c94] hover:text-[#c8a97e] transition-colors"
          >
            info@kitchen.com
          </a>
        </div>
      </div>
    </footer>
  );
}
