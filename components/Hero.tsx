import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <div className="flex flex-col relative lg:flex-row items-center justify-center gap-4 lg:gap-8 align-middle p-4 lg:p-8 w-full h-[100vh]" style={{ backgroundImage: 'url(/hero-bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>

      <div className="absolute inset-0 bg-black/70"></div>

      <div className="z-1 sm:max-w-2xs md:max-w-3xl lg:max-w-4xl text-center lg:text-left">
        <h1 className="font-extrabold text-2xl md-text-[5rem]  text-purple-500 text-center md:text-3xl lg:text-5xl pb-5">Walk Into Your WAEC Exam Hall Aready Knowing You"ll Pass</h1>

        <p className="text-md text-white/80 mt-4 text-center lg:text-xl">
          Practice with real past objective and theory questions in a realistic CBT environment. Get instant corrections, AI-powered theory grading and see the exact topics you need to fix before exam day
        </p>

        <div className="flex flex-col lg:flex-row gap-4 mt-6 md:h-auto md:justify-center">
          <Link href="/" className="mt-6 px-2 py-3 bg-white/60 w-auto rounded-lg hover:bg-black/70 hover:text-white/80 transition ease-in-out duration-300">
            Start Practicing Now
          </Link>

          <Link href="/" className="px-2 py-3 hover:bg-black/70 lg:mt-6 w-auto rounded-lg bg-purple-500 text-white/80 hover:text-green-300 transition ease-in-out duration-300"> Browse Subject</Link>
        </div>

      </div>
    </div>
  )
}
