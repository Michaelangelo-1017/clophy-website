import Link from "next/link";
import { TickRing } from "@/components/shared/TickRing";

export function Hero() {
  return (
    <header className="cell hero">
      <h1>
        Host. Founder.
        <br />
        <span>Community Builder.</span>
      </h1>
      <div className="dialwrap">
        <Link className="dial" href="/podcast">
          <TickRing
            count={80}
            radius={100}
            minor={7}
            major={14}
            minorColor="#CFCFD5"
            majorColor="#C8952E"
          />
          <div>
            Listen to the <em>Podcast</em>
          </div>
        </Link>
      </div>
      <p className="lead">
        I&apos;m a podcast host, community manager and SaaS founder. I help
        ambitious people stay focused and disciplined, and I&apos;m building the
        tools to make it easier.
      </p>
    </header>
  );
}
