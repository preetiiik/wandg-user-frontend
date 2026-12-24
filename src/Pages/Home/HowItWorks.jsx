import RegisterUserIcon from '../../assets/Home/register-user-icon.png'
import AddPropertyIcon from '../../assets/Home/add-property-icon.png'
import GetApproveIcon from '../../assets/Home/get-approved-icon.png'
import SoldIcon from '../../assets/Home/sold-icon.png'
import CurveIcon from '../../assets/Home/curve-arrow-icon.png'

const steps = [
    {
        iconSrc: RegisterUserIcon,
        title: "Register User",
    },
    {
        iconSrc: AddPropertyIcon,
        title: "Add Your Property",
    },
    {
        iconSrc: GetApproveIcon,
        title: "Get Approved",
    },
    {
        iconSrc: SoldIcon,
        title: "Get The Customer",
    },
];

const HowItWorks = () => {
    return (
        <section className="py-16 px-4 md:px-10 lg:px-20 bg-white">
            <div className="max-w-7xl mx-auto text-center">

                {/* TITLE */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                    How It Works
                </h2>

                {/* SUBTITLE */}
                <div className="flex items-center justify-center gap-3 mt-2">
                    <div className="w-10 h-[1px] bg-gray-300"></div>
                    <p className="text-gray-500 text-xs sm:text-sm">
                        Easy Steps to Sell Your Property
                    </p>
                    <div className="w-10 h-[1px] bg-gray-300"></div>
                </div>

                {/* STEPS */}
                <div className="mt-12 flex flex-col md:flex-row items-start justify-center md:justify-between gap-12 md:gap-4 relative">
                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center relative w-full md:flex-1 group">

                            {/* ICON BOX */}
                            <div className="relative z-10 bg-white p-1 rounded-full">
                                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 lg:w-44 lg:h-44 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                                    <img
                                        src={step.iconSrc}
                                        alt={step.title}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                            </div>

                            {/* TEXT */}
                            <p className="mt-4 text-gray-800 font-bold text-sm sm:text-base lg:text-lg text-center max-w-[150px] md:max-w-none">
                                {index + 1}. {step.title}
                            </p>

                            {/* CURVE ARROW (Visible only on md and up) */}
                            {index !== steps.length - 1 && (
                                <div className="hidden md:block absolute top-[15%] left-[65%] w-full lg:w-[80%] z-0 pointer-events-none">
                                    <img
                                        src={CurveIcon}
                                        alt="Curve Arrow"
                                        className={`
                                            w-14 lg:w-44 opacity-100
                                            ${index % 2 === 0
                                                ? "rotate-[35deg]"
                                                : "-rotate-[225deg] scale-x-[-1]"
                                            }
                                        `}
                                    />
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* CTA BUTTON */}
                <div className="mt-16">
                    <button className="bg-[#AA2824] text-white px-8 py-3 rounded-full text-sm md:text-lg font-semibold shadow-lg hover:bg-[#8e211e] transition-colors duration-300">
                        Get started today and reach thousands of potential buyers!
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
