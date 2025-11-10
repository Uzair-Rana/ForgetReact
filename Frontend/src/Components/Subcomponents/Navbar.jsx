export default function Navbar() {
    return (
        <div className="relative w-[469px] h-6 mx-auto mt-[85px]">
            {/* Home */}
            <div className="absolute left-0 top-0 text-white text-lg font-medium font-['DM_Sans'] leading-6 opacity-30">
                Home
            </div>

            {/* Features */}
            <div className="absolute left-[94px] top-0 text-white text-lg font-medium font-['DM_Sans'] leading-6">
                Features
            </div>

            {/* Pricing */}
            <div className="absolute left-[212px] top-0 text-white text-lg font-medium font-['DM_Sans'] leading-6">
                Pricing
            </div>

            {/* Blog */}
            <div className="absolute left-[313px] top-0 text-white text-lg font-medium font-['DM_Sans'] leading-6">
                Blog
            </div>

            {/* Behance Icon */}
            <div className="absolute left-[392px] top-[3.2px] text-white text-lg font-normal font-['FontAwesome']">
                
            </div>

            {/* Another Icon (e.g., Twitter) */}
            <div className="absolute left-[448px] top-[3.2px] text-white text-lg font-normal font-['FontAwesome']">
                
            </div>
        </div>
    );
}
