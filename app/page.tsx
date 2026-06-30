import type { ComponentType, SVGProps } from "react";
import Image from "next/image";
import {
  BarChart3,
  Mail,
  ShieldCheck,
  Sparkles,
  Ticket,
  Users,
} from "lucide-react";

import { CountdownTimer } from "@/components/countdown-timer";
import { NotifyForm } from "@/components/notify-form";
import {
  InstagramIcon,
  LinkedinIcon,
  XIcon,
} from "@/components/brand-icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const features: { icon: Icon; label: string }[] = [
  { icon: Users, label: "Customer Management" },
  { icon: Ticket, label: "Smart Ticket System" },
  { icon: BarChart3, label: "Real-time Analytics" },
  { icon: ShieldCheck, label: "Secure & Reliable" },
];

const socials: { icon: Icon; label: string; href: string }[] = [
  { icon: LinkedinIcon, label: "LinkedIn", href: "#" },
  { icon: XIcon, label: "X", href: "#" },
  { icon: InstagramIcon, label: "Instagram", href: "#" },
  { icon: Mail, label: "Email", href: "#" },
];

export default function Page() {
  const targetDate = Date.now() + 14 * 24 * 60 * 60 * 1000;

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505] px-5 py-10 text-white">

      {/* Red Glow */}
      <div className="absolute -top-40 -left-40 h-[450px] w-[450px] rounded-full bg-red-500/10 blur-[140px]" />
      <div className="absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-red-500/10 blur-[140px]" />

      {/* Main Card */}

      <section className="relative z-10 w-full max-w-4xl rounded-[32px] border border-white/10 bg-white/[0.04] px-8 py-8 backdrop-blur-xl shadow-[0_0_80px_rgba(255,0,80,0.08)] sm:px-14">

        <div className="flex flex-col items-center text-center">

          {/* Logo */}

          <Image
  src="/niv-logo.png"
  alt="NIV BRM"
  fill={false}
  width={95}
  height={40}
  priority
  className="h-10 w-auto"
 />

          {/* Badge */}

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1.5">

            <Sparkles className="h-4 w-4 text-red-400" />

            <span className="text-sm font-medium text-gray-300">
              NIV Support & BRM Club
            </span>

          </div>

          {/* Heading */}

          <h1 className="mt-6 text-4xl font-bold leading-none tracking-tight sm:text-6xl lg:text-7xl">

            <span>COMING </span>

            <span className="bg-gradient-to-r from-red-400 via-red-500 to-pink-500 bg-clip-text text-transparent">

              SOON

            </span>

          </h1>

          {/* Description */}

          <p className="mt-6 max-w-xl text-base leading-7 text-gray-400">
  We're crafting a next-generation BRM & Business Relationship Management
  platform to help businesses manage customer relationships, automate support,
  and drive meaningful growth—all from a single intelligent workspace.
</p>

<p className="mt-5 text-base font-medium text-red-400">
  Launching Soon • Be the first to experience it.
</p>

          {/* Countdown */}

          <div className="mt-10 w-full max-w-xl">

            <CountdownTimer targetDate={targetDate} />

          </div>

          {/* Notify */}

          <div className="mt-10 w-full max-w-2xl">

            <NotifyForm />

          </div>

          {/* Features */}

          {/* <div className="mt-12 grid w-full grid-cols-2 gap-4 md:grid-cols-4">

            {features.map(({ icon: Icon, label }) => (

              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:border-red-500/40 hover:bg-red-500/10"
              >

                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">

                  <Icon className="h-5 w-5 text-red-400" />

                </div>

                <p className="text-sm font-medium">{label}</p>

              </div>

            ))}

          </div> */}

          {/* Footer */}

          {/* <div className="mt-12 border-t border-white/10 pt-8">

            <p className="text-sm text-gray-500">

              © 2026 NIV Support & BRM Club

            </p>

            <div className="mt-5 flex justify-center gap-4">

              {socials.map(({ icon: Icon, label, href }) => (

                <a
  key={label}
  href={href}
  aria-label={label}
  title={label}
  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all hover:border-red-500 hover:bg-red-500/20"
>
  <Icon className="h-4 w-4" />
</a>

              ))}

            </div>

          </div> */}

        </div>

      </section>

    </main>
  );
}