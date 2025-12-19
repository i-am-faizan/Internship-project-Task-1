import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";

const featureBoxes = [
  {
    icon: "/group-102.png",
    title: "Fully Customizable",
    description:
      "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem",
  },
  {
    icon: "/group.png",
    title: "Fully Customizable",
    description:
      "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem",
  },
  {
    icon: "/group-129.png",
    title: "Fully Customizable",
    description:
      "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem",
  },
  {
    icon: "/group-103.png",
    title: "Fully Customizable",
    description:
      "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem",
  },
  {
    icon: "/group-105.png",
    title: "Fully Customizable",
    description:
      "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem",
  },
  {
    icon: "/group-106.png",
    title: "Fully Customizable",
    description:
      "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem",
  },
];

const companyLogos = [
  { src: "/frame.svg", alt: "Frame", className: "w-[101px] h-[38px]" },
  { src: "/group-96.png", alt: "Group", className: "w-[95px] h-[25px]" },
  { src: "/group-97.png", alt: "Group", className: "w-[105px] h-[21px]" },
  { src: "/group-98.png", alt: "Group", className: "w-[85px] h-[19px]" },
  { src: "/group-99.png", alt: "Group", className: "w-[70px] h-[25px]" },
  { src: "/group-100.png", alt: "Group", className: "w-[70px] h-6" },
];

const decorativeCircles = [
  { top: "top-[2456px]", left: "left-[611px]", src: "/ellipse-9.png" },
  { top: "top-[2709px]", left: "left-[371px]", src: "/ellipse-10.png" },
  { top: "top-[2431px]", left: "left-[279px]", src: "/ellipse-11.png" },
];

const footerSections = [
  {
    title: "Navigation",
    links: [
      { label: "Features", path: "/features#features" },
      { label: "Login", path: "/login" },
      { label: "Signup", path: "/signup" },
      { label: "Dashboard", path: "/dashboard" },
    ],
  },
  {
    title: "Sections",
    links: [
      { label: "Pricing", path: "/features#pricing" },
      { label: "Testimonials", path: "/features#testimonials" },
      { label: "FAQ", path: "/features#faq" },
      { label: "Register", path: "/features#register" },
    ],
  },
  {
    title: "Sections",
    links: [
      { label: "Home", path: "/" },
      { label: "Section One", path: "#" },
      { label: "Section Two", path: "#" },
      { label: "Section Three", path: "#" },
    ],
  },
];

const socialIcons = [
  { src: "/vector-1.svg", alt: "Social Icon 1" },
  { src: "/vector-2.svg", alt: "Social Icon 2" },
  { src: "/elements.png", alt: "Social Icon 3" },
];

export const Homepage = (): JSX.Element => {
  const navigate = useNavigate();

  return (
    <div className="bg-black w-full min-w-[100%] relative">
      <img
        className="absolute top-0 left-[6.688rem] w-[76.688rem] h-[52.938rem]"
        alt="Group"
        src="/group-95.png"
      />

      <img
        className="absolute top-[48.563rem] left-0 w-[100%] h-[29.625rem]"
        alt="Subtract"
        src="/subtract.svg"
      />

      <img
        className="absolute top-[138.938rem] left-[8.125rem] w-[42.375rem] h-[42.375rem]"
        alt="Group"
        src="/group-123.png"
      />

      {decorativeCircles.map((circle, index) => (
        <img
          key={`circle-${index}`}
          className={`absolute ${circle.top} ${circle.left} w-[4.125rem] h-[4.125rem] object-cover`}
          alt="Ellipse"
          src={circle.src}
        />
      ))}

      <div className="absolute top-[-1.875rem] left-[28.188rem] w-[33.625rem] h-[33.625rem] rounded-[16.813rem] [background:radial-gradient(50%_50%_at_50%_50%,rgba(34,34,40,1)_0%,rgba(34,34,40,0)_100%)]" />

      <header className="absolute top-[1.688rem] left-0 w-full flex items-center justify-between px-[10.313rem]">
        <img className="w-[8.25rem] h-[2.125rem]" alt="Logo" src="/group-127.png" />

        <div>
          <nav className="inline-flex mr-[25px] items-center gap-8">
            <span className="[font-family:'Poppins',Helvetica] font-normal text-[#9e9e9e] text-sm tracking-[0] leading-7 whitespace-nowrap">
              Home
            </span>
          </nav>

          <Button onClick={() => navigate("/login")} className="gap-2.5 px-7 py-3 rounded-[5px] bg-[linear-gradient(132deg,rgba(255,152,152,1)_0%,rgba(128,84,255,1)_100%)] hover:opacity-90">
            <span className="[font-family:'Poppins',Helvetica] font-normal text-white text-sm tracking-[0] leading-5 whitespace-nowrap">
              Login
            </span>
          </Button>
        </div>
      </header>

      <section className="absolute top-[10.563rem] left-0 w-full flex flex-col items-center">
        <h1 className="[font-family:'Poppins',Helvetica] font-semibold text-white text-[4rem] text-center tracking-[0] leading-[5rem]">
          Beautiful Landing Page
          <br />
          Design for You
        </h1>

        <p className="mt-[0.563rem] w-[36.063rem] [font-family:'Poppins',Helvetica] font-normal text-[#9e9e9e] text-lg text-center tracking-[0] leading-7">
          A good design is not only aesthetically pleasing, but also functional.
          It should be able to solve the problem
        </p>

        <Button className="mt-[1.375rem] gap-[0.625rem] px-7 py-3 rounded-[0.313rem] bg-[linear-gradient(132deg,rgba(255,152,152,1)_0%,rgba(128,84,255,1)_100%)] hover:opacity-90">
          <span className="[font-family:'Poppins',Helvetica] font-normal text-white text-sm tracking-[0] leading-5 whitespace-nowrap">
            Get Started
          </span>
        </Button>
      </section>

      <div className="absolute top-[18.938rem] left-[76.438rem] w-[6rem] h-[6rem] rounded-[3rem] blur-[0.625rem] [background:radial-gradient(50%_50%_at_43%_-7%,rgba(73,73,85,1)_0%,rgba(20,20,20,1)_100%)]" />

      <div className="absolute top-[4.375rem] left-[41rem] w-[4rem] h-[4rem] rounded-[2rem] blur-[0.625rem] [background:radial-gradient(50%_50%_at_43%_-7%,rgba(73,73,85,1)_0%,rgba(20,20,20,1)_100%)]" />

      <div className="absolute top-[25rem] left-[7.625rem] w-[8.125rem] h-[8.125rem] rounded-[4.063rem] blur-[0.938rem] [background:radial-gradient(50%_50%_at_43%_-7%,rgba(73,73,85,1)_0%,rgba(20,20,20,1)_100%)]" />

      <div className="absolute top-[34.438rem] left-[17.938rem] w-[54.125rem] h-[34.563rem] bg-[#131415] rounded-[1.75rem]" />

      <div className="absolute top-[37.125rem] left-[21.25rem] w-[15.375rem] h-[28.75rem] bg-[#222228] rounded-[1.25rem]" />

      <div className="absolute top-[37.125rem] left-[38.375rem] w-[14.438rem] h-[13.563rem] bg-[#222228] rounded-[1.25rem]" />

      <div className="absolute top-[52.313rem] left-[38.375rem] w-[14.438rem] h-[13.563rem] bg-[#222228] rounded-[1.25rem]" />

      <div className="absolute top-[37.125rem] left-[54.563rem] w-[14.375rem] h-[20.5rem] bg-[#222228] rounded-[1.25rem]" />

      <div className="absolute top-[59.25rem] left-[54.563rem] w-[14.375rem] h-[6.438rem] bg-[#222228] rounded-[1.25rem]" />

      <img
        className="absolute top-[44.063rem] left-[23.063rem] w-[9.125rem] h-5"
        alt="Group"
        src="/group-116.png"
      />

      <img
        className="top-[41.938rem] left-[23.063rem] w-[11.5rem] absolute h-px object-cover"
        alt="Line"
        src="/line-15.svg"
      />

      <img
        className="absolute top-[46.813rem] left-[23.063rem] w-[9.125rem] h-5"
        alt="Group"
        src="/group-117.png"
      />

      <img
        className="absolute top-[49.563rem] left-[23.063rem] w-[9.125rem] h-5"
        alt="Group"
        src="/group-118.png"
      />

      <img
        className="absolute top-[52.313rem] left-[23.063rem] w-[9.125rem] h-5"
        alt="Group"
        src="/group-119.png"
      />

      <img
        className="absolute top-[55.063rem] left-[23.063rem] w-[9.125rem] h-5"
        alt="Group"
        src="/group-120.png"
      />

      <img
        className="absolute top-[59.063rem] left-[25.563rem] w-[6.625rem] h-[5.063rem]"
        alt="Group"
        src="/group-121.png"
      />

      <img
        className="absolute top-[38.688rem] left-[55.813rem] w-[12rem] h-5"
        alt="Group"
        src="/group-112.png"
      />

      <img
        className="absolute top-[41.438rem] left-[55.813rem] w-[12rem] h-[3.375rem]"
        alt="Group"
        src="/group-108.png"
      />

      <img
        className="absolute top-[45.125rem] left-[55.813rem] w-[12rem] h-[3.375rem]"
        alt="Group"
        src="/group-109.png"
      />

      <img
        className="absolute top-[48.813rem] left-[55.813rem] w-[12rem] h-[3.375rem]"
        alt="Group"
        src="/group-110.png"
      />

      <img
        className="absolute top-[52.5rem] left-[55.813rem] w-[12rem] h-[3.375rem]"
        alt="Group"
        src="/group-111.png"
      />

      <div className="absolute top-[45.125rem] left-[54.938rem] w-[13.375rem] h-[11.5rem] -rotate-180 bg-[linear-gradient(180deg,rgba(34,34,40,1)_0%,rgba(34,34,40,0)_100%)]" />

      <img
        className="absolute top-[38.688rem] left-[39.625rem] w-[12rem] h-[9.688rem]"
        alt="Group"
        src="/group-115.png"
      />

      <img
        className="absolute top-[58.125rem] left-[40.25rem] w-[10.75rem] h-[5.813rem]"
        alt="Group"
        src="/group-132.png"
      />

      <img
        className="absolute top-[53.875rem] left-[39.875rem] w-[12rem] h-5"
        alt="Group"
        src="/group-113.png"
      />

      <img
        className="top-[56.188rem] left-[39.875rem] w-[12rem] absolute h-px object-cover"
        alt="Line"
        src="/line-16.svg"
      />

      <section className="absolute top-[77.25rem] left-[10.313rem] w-full max-w-[69.375rem]">
        <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-white text-5xl tracking-[0] leading-[5rem] whitespace-nowrap">
          Feature Boxes
        </h2>

        <p className="mt-[3.063rem] w-[36.063rem] [font-family:'Poppins',Helvetica] font-normal text-[#9e9e9e] text-lg tracking-[0] leading-7">
          A good design is not only aesthetically pleasing, but also functional.
          It should be able to solve the problem
        </p>

        <div className="mt-[6.188rem] grid grid-cols-3 gap-5">
          {featureBoxes.map((feature, index) => (
            <Card
              key={`feature-${index}`}
              className="bg-[#17171b] border-0 rounded-[20px]"
            >
              <CardContent className="pt-[3.125rem] pb-[2.5rem] px-6 flex flex-col items-center">
                <div className="w-[6.5rem] h-[6.5rem] bg-[#222228] rounded-[1.875rem] flex items-center justify-center">
                  <img
                    className="max-w-[6.5rem] max-h-[6.5rem]"
                    alt="Feature icon"
                    src={feature.icon}
                  />
                </div>

                <h3 className="mt-[2.438rem] [font-family:'Poppins',Helvetica] font-semibold text-white text-xl text-center tracking-[0] leading-8 whitespace-nowrap">
                  {feature.title}
                </h3>

                <p className="mt-[0.438rem] w-[18.938rem] [font-family:'Poppins',Helvetica] font-normal text-[#9e9e9e] text-sm text-center tracking-[0] leading-7">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="absolute top-[138.938rem] left-0 w-full">
        <div className="relative flex items-center justify-between px-[8.125rem]">
          <div className="relative z-10">
            <img
              className="w-[678px] h-[678px]"
              alt="Group"
              src="/group-123.png"
            />
          </div>

          <div className="w-[27.688rem]">
            <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-white text-5xl tracking-[0] leading-[4rem]">
              We&#39;re here to guide and help you at all times
            </h2>

            <p className="mt-[3.5rem] w-[24.063rem] [font-family:'Poppins',Helvetica] font-normal text-[#9e9e9e] text-lg tracking-[0] leading-7">
              A good design is not only aesthetically pleasing, but also
              functional. It should be able to solve the problem
            </p>

            <Button className="mt-[3.5rem] gap-[0.625rem] px-7 py-3 rounded-[0.313rem] bg-[linear-gradient(132deg,rgba(255,152,152,1)_0%,rgba(128,84,255,1)_100%)] hover:opacity-90">
              <span className="[font-family:'Poppins',Helvetica] font-normal text-white text-sm tracking-[0] leading-5 whitespace-nowrap">
                Download
              </span>
            </Button>
          </div>
        </div>

        <div className="absolute top-[8.813rem] left-[23.875rem] w-[2rem] h-[2rem] flex rounded-2xl [background:radial-gradient(50%_50%_at_32%_-7%,rgba(255,152,152,0.3)_0%,rgba(128,84,255,0.3)_100%)]">
          <div className="mt-[0.431rem] w-[1.133rem] h-[1.133rem] ml-[0.431rem] rounded-[0.566rem] [background:radial-gradient(50%_50%_at_32%_-7%,rgba(255,152,152,1)_0%,rgba(128,84,255,1)_100%)]" />
        </div>

        <div className="absolute top-[29.5rem] left-[27.313rem] w-[2rem] h-[2rem] flex rounded-2xl [background:radial-gradient(50%_50%_at_32%_-7%,rgba(255,152,152,0.3)_0%,rgba(128,84,255,0.3)_100%)]">
          <div className="mt-[0.431rem] w-[1.133rem] h-[1.133rem] ml-[0.431rem] rounded-[0.566rem] [background:radial-gradient(50%_50%_at_32%_-7%,rgba(255,152,152,1)_0%,rgba(128,84,255,1)_100%)]" />
        </div>

        <div className="absolute top-[23.188rem] left-[8.813rem] w-[2rem] h-[2rem] flex rounded-2xl [background:radial-gradient(50%_50%_at_32%_-7%,rgba(255,152,152,0.3)_0%,rgba(128,84,255,0.3)_100%)]">
          <div className="mt-[0.431rem] w-[1.133rem] h-[1.133rem] ml-[0.431rem] rounded-[0.566rem] [background:radial-gradient(50%_50%_at_32%_-7%,rgba(255,152,152,1)_0%,rgba(128,84,255,1)_100%)]" />
        </div>

        <img
          className="absolute w-[4.51%] h-0 top-[10.063rem] left-[27.25rem]"
          alt="Vector"
          src="/vector.svg"
        />

        <img
          className="absolute w-[2.85%] h-0 top-[-100.438rem] left-[27.625rem]"
          alt="Vector"
          src="/vector.svg"
        />
      </section>

      <section className="absolute top-[184.063rem] left-0 w-[100%] bg-[#17171b] py-[7rem]">
        <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-white text-5xl text-center tracking-[0] leading-[4rem]">
          Companies we Worked
          <br />
          With in SInce 2015
        </h2>

        <div className="mt-[5.375rem] flex items-center justify-center gap-[1.875rem] px-[10.313rem]">
          {companyLogos.map((logo, index) => (
            <div
              key={`company-${index}`}
              className="w-[10rem] h-[5.75rem] bg-black rounded-[0.625rem] flex items-center justify-center"
            >
              <img className={logo.className} alt={logo.alt} src={logo.src} />
            </div>
          ))}
        </div>

        <Card className="mt-[4.625rem] mx-[10.313rem] rounded-[2.5rem] bg-[linear-gradient(175deg,rgba(255,152,152,1)_0%,rgba(128,84,255,1)_100%)] border-0">
          <CardContent className="relative py-[6.188rem] px-[6.063rem]">
            <p className="[font-family:'Poppins',Helvetica] font-normal text-white text-xl text-center tracking-[0] leading-8 whitespace-nowrap">
              Love our Our Tool?
            </p>

            <h3 className="mt-[2.75rem] w-[31.188rem] [font-family:'Poppins',Helvetica] font-semibold text-white text-5xl tracking-[0] leading-[4.063rem]">
              Fell Free to Join our 15 Days Free Trial
            </h3>

            <Button className="mt-[3.188rem] gap-[0.625rem] px-7 py-3 bg-black rounded-[0.313rem] hover:bg-black/90">
              <span className="[font-family:'Poppins',Helvetica] font-normal text-white text-sm tracking-[0] leading-5 whitespace-nowrap">
                Download Template
              </span>
            </Button>

            <img
              className="absolute top-[2.313rem] right-[-0.625rem] w-[34.625rem] h-[23.063rem]"
              alt="Frame"
              src="/frame-1.svg"
            />
          </CardContent>
        </Card>
      </section>

      <section className="absolute top-[3961px] left-0 w-full">
        <div className="relative flex items-start justify-between px-[130px]">
          <div className="relative">
            <img
              className="w-[542px] h-[542px]"
              alt="Group"
              src="/group-133.png"
            />
          </div>

          <div className="w-[503px] pt-0">
            <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-white text-5xl text-center tracking-[0] leading-[80px] whitespace-nowrap">
              Get In Touch
            </h2>

            <p className="mt-[16px] [font-family:'Poppins',Helvetica] font-normal text-[#9e9e9e] text-lg tracking-[0] leading-7">
              A good design is not only aesthetically pleasing, but also
              functional. It should be able to solve the problem
            </p>

            <form className="mt-[54px] flex flex-col gap-[14px]">
              <Input
                type="email"
                placeholder="Your Email"
                className="w-full px-7 py-3 bg-[#18181c] border-0 rounded-[5px] [font-family:'Poppins',Helvetica] font-normal text-[#9e9e9e] text-sm tracking-[0] leading-5"
              />

              <Input
                type="text"
                placeholder="Name"
                className="w-full px-7 py-3 bg-[#18181c] border-0 rounded-[5px] [font-family:'Poppins',Helvetica] font-normal text-[#9e9e9e] text-sm tracking-[0] leading-5"
              />

              <Textarea
                placeholder="Name"
                className="w-full h-[156px] px-7 py-3 bg-[#18181c] border-0 rounded-[5px] [font-family:'Poppins',Helvetica] font-normal text-[#9e9e9e] text-sm tracking-[0] leading-5 resize-none"
              />

              <Button className="mt-[4px] gap-2.5 px-7 py-3 rounded-[5px] bg-[linear-gradient(132deg,rgba(255,152,152,1)_0%,rgba(128,84,255,1)_100%)] hover:opacity-90">
                <span className="[font-family:'Poppins',Helvetica] font-normal text-white text-sm tracking-[0] leading-5 whitespace-nowrap">
                  Get in Touch
                </span>
              </Button>
            </form>
          </div>
        </div>

        <div className="absolute top-[504px] left-[464px] w-24 h-24 rounded-[48px] blur-[10px] [background:radial-gradient(50%_50%_at_43%_-7%,rgba(73,73,85,1)_0%,rgba(20,20,20,1)_100%)]" />

        <div className="absolute top-[-28px] left-[-22px] w-16 h-16 rounded-[32px] blur-[10px] [background:radial-gradient(50%_50%_at_43%_-7%,rgba(73,73,85,1)_0%,rgba(20,20,20,1)_100%)]" />
      </section>

      <footer className="absolute top-[4582px] left-0 w-[1440px] h-[360px]">
        <div className="absolute w-[99vw] h-[268px] top-0 left-0 bg-[#18181c]">
          <div className="absolute top-[50px] left-[165px]">
            <img
              className="w-[56px] h-[45px]"
              alt="Logo"
              src="/group-128.png"
            />

            <p className="mt-[40px] w-[303px] [font-family:'Poppins',Helvetica] font-normal text-[#9e9e9e] text-sm tracking-[0] leading-7">
              A good design is not only aesthetically pleasing, but also
              functional. It should be able to solve the problem
            </p>
          </div>

          {footerSections.map((section, index) => (
            <div
              key={`footer-section-${index}`}
              className={`absolute top-[50px] ${index === 0 ? "left-[809px]" : index === 1 ? "left-[999px]" : "left-[1189px]"}`}
            >
              <h4 className="[font-family:'Poppins',Helvetica] font-semibold text-white text-base text-center tracking-[0] leading-8 whitespace-nowrap">
                Sections
              </h4>

              <nav className="mt-[33px] flex flex-col [font-family:'Poppins',Helvetica] font-normal text-[#9e9e9e] text-sm tracking-[0] leading-[38px]">
                {section.links.map((link, linkIndex) => (
                  <Link
                    key={`link-${linkIndex}`}
                    to={link.path}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="absolute w-full h-[92px] top-[268px] left-0 bg-black">
          <p className="absolute top-[32px] left-[145px] [font-family:'Poppins',Helvetica] font-normal text-[#9e9e9e] text-sm tracking-[0] leading-7 whitespace-nowrap">
            All Rights Reservd Inkyy.com 2022
          </p>

          <div className="absolute top-[26px] right-[165px] flex items-center gap-[14px]">
            {socialIcons.map((icon, index) => (
              <div
                key={`social-${index}`}
                className="w-10 h-10 bg-[#18181c] rounded-2xl flex items-center justify-center"
              >
                <img
                  className="max-w-[16px] max-h-[16px]"
                  alt={icon.alt}
                  src={icon.src}
                />
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};
