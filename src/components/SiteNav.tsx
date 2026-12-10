import { ShaderFill } from "@figma/expressive-components";
import {
  setup as setupCodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355,
  render as renderCodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355,
  manifest as manifestCodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355,
} from "../lib/custom-effects/CodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355";

const imgImage1 = "/assets/64e17918d0e4fd6c.png";

const ACTIVE =
  "bg-[#eee7fb] flex items-center justify-center px-[16px] py-[11px] rounded-[100px] font-bold leading-[20px] text-[#5c32a6] text-[15px] whitespace-nowrap";
const INACTIVE =
  "flex items-center justify-center px-[16px] py-[11px] rounded-[100px] font-medium leading-[20px] text-[#534b60] hover:text-[#20182d] text-[15px] whitespace-nowrap transition-colors";

type Props = {
  /** Which nav pill is highlighted. */
  active?: "home" | "flex";
  /** "" when rendered on the home page (in-page anchors); "/" on other pages. */
  base?: "" | "/";
};

/** Site-wide navigation, shared by the home page and the project pages. */
export default function SiteNav({ active = "home", base = "" }: Props) {
  return (
    <header
    className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-sm border-b border-[#e2dbee]"
    data-node-id="2:19"
    data-name="Navigation"
  >
    <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-[80px] py-[15px]">
      <div
        className="flex items-center gap-[14px] shrink-0"
        data-node-id="7:93"
        data-name="Personal brand"
      >
        <div className="relative h-[35px] w-[29px] shrink-0" data-node-id="7:90">
          <img
            alt="Indrajeet Kumar"
            className="size-full object-cover pointer-events-none"
            src={imgImage1}
          />
        </div>
        <p
          className="font-bold leading-[24px] text-[#20182d] text-[17px] tracking-[-0.35px] whitespace-nowrap"
          data-node-id="16:2"
        >
          Indrajeet Kumar
        </p>
      </div>

      <nav
        className="hidden md:flex items-center gap-[8px]"
        data-node-id="2:16"
        data-name="Project navigation"
      >
        <a
          href={`${base}${base ? "" : "#top"}`}
          className={active === "home" ? ACTIVE : INACTIVE}
          data-node-id="2:5"
        >
          Home
        </a>
        <a
          href="/flex/"
          className={active === "flex" ? ACTIVE : INACTIVE}
          data-node-id="7:94"
        >
          Flex
        </a>
        <a
          href={`${base}#local-grocer`}
          className={INACTIVE}
          data-node-id="7:96"
        >
          Local Grocer
        </a>
        <a
          href={`${base}#first-show`}
          className={INACTIVE}
          data-node-id="7:98"
        >
          First Show
        </a>
        <a
          href={`${base}#healthease`}
          className={INACTIVE}
          data-node-id="7:100"
        >
          HealthEase
        </a>
      </nav>

      <a
        href={`${base}#contact`}
        className="relative flex items-center justify-center px-[25px] py-[11px] rounded-[100px] shrink-0 overflow-hidden"
        data-node-id="2:22"
        data-name="Contact"
      >
        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[100px]">
          <div className="absolute bg-[#5c32a6] inset-0 rounded-[100px]" />
          <ShaderFill
            className="absolute opacity-20 rounded-[100px]"
            shader={{
              setup: setupCodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355,
              render: renderCodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355,
              params: {
                p02: { x: 0, y: 67, color: { r: 0.4000000059604645, g: 0.5, b: 0.699999988079071, a: 1 } },
                p01: { x: 0, y: 33, color: { r: 0.699999988079071, g: 0.30000001192092896, b: 0.6000000238418579, a: 1 } },
                p21: { x: 67, y: 33, color: { r: 0.8999999761581421, g: 0.699999988079071, b: 0.44999998807907104, a: 1 } },
                p30: { x: 100, y: 0, color: { r: 1, g: 0.8199999928474426, b: 0.4000000059604645, a: 1 } },
                p20: { x: 67, y: 0, color: { r: 1, g: 0.8199999928474426, b: 0.41999998688697815, a: 1 } },
                p03: { x: 0, y: 100, color: { r: 0.019999999552965164, g: 0.8399999737739563, b: 0.6299999952316284, a: 1 } },
                tessellation: 128,
                p33: { x: 100, y: 100, color: { r: 0.07000000029802322, g: 0.5400000214576721, b: 0.699999988079071, a: 1 } },
                p00: { x: 0, y: 0, color: { r: 1, g: 0.41999998688697815, b: 0.41999998688697815, a: 1 } },
                p23: { x: 67, y: 100, color: { r: 0.10000000149011612, g: 0.6000000238418579, b: 0.699999988079071, a: 1 } },
                p12: { x: 33, y: 67, color: { r: 0.3499999940395355, g: 0.6499999761581421, b: 0.6499999761581421, a: 1 } },
                p22: { x: 67, y: 67, color: { r: 0.20000000298023224, g: 0.6499999761581421, b: 0.550000011920929, a: 1 } },
                p32: { x: 100, y: 67, color: { r: 0.10000000149011612, g: 0.550000011920929, b: 0.699999988079071, a: 1 } },
                p13: { x: 33, y: 100, color: { r: 0.10000000149011612, g: 0.699999988079071, b: 0.6499999761581421, a: 1 } },
                p10: { x: 33, y: 0, color: { r: 1, g: 0.6399999856948853, b: 0.41999998688697815, a: 1 } },
                p11: { x: 33, y: 33, color: { r: 0.800000011920929, g: 0.550000011920929, b: 0.5, a: 1 } },
                p31: { x: 100, y: 33, color: { r: 0.5, g: 0.699999988079071, b: 0.3499999940395355, a: 1 } },
              },
              manifest: manifestCodeComponentId_3f03519cd6fb9dd0902b984c6179893f45bedc85_8355,
            }}
          />
        </div>
        <p className="relative z-10 font-bold leading-[20px] text-[15px] text-white whitespace-nowrap">
          Contact
        </p>
      </a>
    </div>
  </header>
  );
}
