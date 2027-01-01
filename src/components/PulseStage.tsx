import { Check, Fingerprint } from "lucide-react";

/** A tap on the device at the door, and the web app the manager sees (real screen, demo data). */
export default function PulseStage() {
  return (
    <div
      className="relative mx-auto mt-12 h-[430px] w-[min(1180px,92%)] text-left md:mt-16 md:h-[560px]"
    >
      {/* Web app */}
      <div data-rise="zoom" className="absolute inset-x-0 top-0 h-full overflow-hidden rounded-t-[16px] shadow-[0_30px_80px_rgba(120,60,30,0.25)] md:left-[24%] md:rounded-t-[22px]">
        <img
          src="/attendance/dashboard.jpg"
          width={2000}
          height={1632}
          alt="STRATA-Pulse web app: 48 people, 45 present, 3 late and 1 absent, with the last seven days and today’s status"
          className="w-[620px] max-w-none md:w-full md:min-w-[760px]"
        />
      </div>

      {/* Device at the door */}
      <div aria-hidden="true" data-rise="zoom" data-delay="200" className="absolute bottom-[-70px] left-1/2 w-[214px] -translate-x-1/2 rounded-[40px] bg-linear-to-br from-[#4a4b50] via-[#1b1c1f] to-[#0c0c0e] p-[3px] shadow-[0_40px_70px_rgba(60,25,10,0.45)] md:bottom-[-40px] md:left-0 md:w-[310px] md:translate-x-0 md:rounded-[56px]">
        <div className="rounded-[37px] bg-[#0a0a0c] p-3 text-center text-white md:rounded-[53px] md:p-4">
          <div className="rounded-[27px] bg-linear-to-b from-[#1f4f86] via-[#c56b5d] to-[#ffb27a] px-3 pt-6 pb-5 md:rounded-[38px] md:pt-9 md:pb-8">
            <div className="text-[52px] leading-none font-semibold tracking-[-0.05em] tabular-nums md:text-[80px]">08:21</div>
            <div data-rise data-delay="1250" className="mt-1.5 text-[15px] md:text-[19px]">Good morning, Maria</div>
            <div data-rise="pop" data-delay="1150" className="mx-auto mt-4 grid size-11 place-items-center rounded-full bg-white text-[#1b7f78] md:mt-7 md:size-16">
              <Check strokeWidth={3} className="size-6 md:size-9" />
            </div>
          </div>
          <div className="tap mx-auto my-4 grid size-20 place-items-center rounded-full bg-[#141518] text-[#7fe9e0] shadow-[0_0_34px_rgba(80,220,210,0.45)] ring-2 ring-[#3fc9c0] md:my-6 md:size-28">
            <Fingerprint strokeWidth={1.4} className="size-12 md:size-[72px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
