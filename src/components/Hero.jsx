import { motion } from "framer-motion";
import HeroCanvas from "./canvas/HeroCanvas";

const ChainScroller = () => {
  return (
    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 flex flex-col items-center gap-2 hidden sm:flex">
      <div className="w-1 h-40 bg-gradient-to-b from-transparent via-[#915EFF] to-transparent opacity-50" />
      <div className="w-4 h-4 rounded-full bg-[#915EFF] shadow-[0_0_20px_#915EFF]" />
      <div className="w-1 h-40 bg-gradient-to-t from-transparent via-[#915EFF] to-transparent opacity-50" />
    </div>
  );
};

const Hero = () => {
  return (
    <section className={`relative w-full h-screen mx-auto`}>
      <ChainScroller />
      
      <div
        className={`absolute inset-0 top-[120px]  max-w-7xl mx-auto px-4 flex flex-row items-start gap-5 z-10 pointer-events-none`}
      >
        <div className='flex flex-col justify-center items-center mt-5'>
          <div className='w-5 h-5 rounded-full bg-[#915EFF]' />
          <div className='w-1 sm:h-80 h-40 violet-gradient' />
        </div>

        <div>
          <h1 className='font-black text-white lg:text-[80px] sm:text-[60px] xs:text-[50px] text-[40px] lg:leading-[98px] mt-2'>
            Hi, I'm <span className='text-[#915EFF]'>Abdul Aziz</span>
          </h1>
          <p className='text-[#dfd9ff] font-medium lg:text-[30px] sm:text-[26px] xs:text-[20px] text-[16px] lg:leading-[40px] mt-2 text-white-100'>
            I develop AI agents, user interfaces <br className='sm:block hidden' />
            and web applications
          </p>
        </div>
      </div>

      <div className="absolute inset-0 w-full h-full">
         <HeroCanvas />
      </div>

      <div className='absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center z-20'>
        <a href='#about'>
          <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2'>
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-3 h-3 rounded-full bg-secondary mb-1'
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
