import Image from "next/image";
import { Btn } from "./ui";
import { CONSULT } from "../../lib/os/site";
import { IMG } from "../../lib/os/images";
import "../../scale-band.css";

/** The closing band (Matt 12-18, after owner.com): rounded accent block, the
 *  headline and two buttons on the left, the real call list screen breaking
 *  out over the top edge on the right. */
export function ScaleBand({ title = "The easiest way to scale your business." }: { title?: string }) {
  return (
    <section className="w-close" aria-labelledby="close-h">
      <div className="os-wrap">
        <div className="w-close-band">
          <div className="w-close-copy">
            <h2 id="close-h" className="os-h2">{title}</h2>
            <div className="w-close-btns">
              <Btn href={CONSULT.href}>{CONSULT.label}</Btn>
              <Btn href="/how-it-works" variant="ghost" arrow={false}>See how it works</Btn>
            </div>
          </div>
          <figure className="w-close-shot">
            <Image src={IMG.shotCall.src} alt={IMG.shotCall.alt} width={IMG.shotCall.w} height={IMG.shotCall.h} sizes="(max-width: 900px) 90vw, 560px" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
