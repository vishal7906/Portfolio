import { animIn } from "../../utils/anims";
import Iridescence from "../Slimy";
import { motion } from "framer-motion";

import { splitText } from "../../utils/helpers";

export default function Hero({ end }: { end: boolean }) {
  return (
    <div>
      <div className="flex justify-center">
        <div className="max-h-[70vh] text-[12vw] lg:text-[8vw] max-w-[1360px] md:max-h-[90vh] relative overflow-hidden rounded-4xl">
          {end ? (
            <div
              style={{
                fontSize: "clamp(3rem, 11vw, 8.5rem)",
              }}
              className="absolute z-10 pointer-events-none top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 font-bold"
            >
              {/* text-[12vw] lg:text-[8vw] */}
              <div className="text-[rgb(40,37,37)] [&>div]:leading-[90%]">
                <div
                  style={{
                    fontSize: "clamp(1.5rem, -1.6563rem + 8.5vw, 3.125rem)",
                  }}
                  className="overflow-hidden flex items-center flex-nowrap 
                 mb-2 md:mb-5"
                >
                  {/* text-[6vw] sm:text-[4vw] lg:text-[3vw] */}

                  <motion.div
                    className=" flex font-extrabold"
                    variants={animIn}
                    initial="hide"
                    animate="show"
                    transition={{
                      staggerChildren: 0.05,
                      delayChildren: 0.1,
                    }}
                  >
                    {splitText("VISHAL ", {
                      visualDuration: 0.5,
                      ease: "easeInOut",
                    })}
                  </motion.div>
                  <motion.div
                    className=" flex"
                    variants={animIn}
                    initial="hide"
                    animate="show"
                    transition={{
                      staggerChildren: 0.05,
                      delayChildren: 0.1,
                    }}
                  >
                    {splitText("SANWAL", {
                      visualDuration: 0.5,
                      ease: "easeInOut",
                    })}
                  </motion.div>
                </div>
                <div className="overflow-hidden">
                  <motion.div
                    className=" flex"
                    variants={animIn}
                    initial="hide"
                    animate="show"
                    transition={{
                      staggerChildren: 0.05,
                      delayChildren: 0.1,
                    }}
                  >
                    {splitText("< SOFTWARE", {
                      visualDuration: 0.5,
                      ease: "easeInOut",
                    })}
                  </motion.div>
                </div>

                <div className="overflow-hidden">
                  <motion.div
                    className=" flex"
                    variants={animIn}
                    initial="hide"
                    animate="show"
                    transition={{
                      staggerChildren: 0.05,
                      delayChildren: 0.1,
                      stiffness: 100,
                      staggerDirection: -1,
                    }}
                  >
                    {splitText("DEVELOPER />", {
                      visualDuration: 0.5,
                      ease: "easeInOut",
                    })}
                  </motion.div>
                </div>
              </div>

              {/* A solid fill (no blending with the shader) so it stays
                  readable over every colour it passes through. */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.9 }}
                className="pointer-events-auto mt-6 flex flex-wrap gap-3 text-sm font-semibold uppercase tracking-wider md:mt-10 md:text-base"
              >
                <a
                  href="#projects"
                  className="flex h-11 items-center gap-2 rounded-full bg-[rgb(28,26,26)] px-5 text-white shadow-[0_8px_24px_-10px_rgba(0,0,0,0.5)] transition-[transform,background-color] duration-200 hover:bg-black active:scale-[0.97] md:h-13 md:px-7"
                >
                  {/* Nohemi's capitals sit high in their line; this centres them on the arrow. */}
                  <span className="translate-y-[0.1em]">See my work</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </motion.div>
            </div>
          ) : (
            <></>
          )}
          <div className="w-[95vw] h-[80vh] max-w-[1440px]">
            <Iridescence
              color={[1, 1, 1]}
              mouseReact={false}
              amplitude={0.1}
              speed={1.0}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
