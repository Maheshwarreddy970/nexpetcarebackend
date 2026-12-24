import { Block, isBlock } from "@/components/blocks";
import { type RenderProps, sectionKind, sectionOrder, siteLink, visible } from "@/lib/model";
import { cn } from "@/lib/utils";

export default function About({ page, settings, base, links }: RenderProps) {
  function linkFor(value: string) {
    const href = siteLink(base, value || "");
    if (!href || !href.startsWith("/") || href.startsWith("//")) return href;
    const path = href.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
    return links.some((link) => (link.href.replace(/\/+$/, "") || "/") === path) ? href : "";
  }

  return (
    <main id="content" className={"font-[family-name:sans-serif] text-[12px] box-border m-0 bg-[#121110] overflow-x-clip"}>
      {sectionOrder(page).map((id) => {
        if (isBlock(page, id))
          return (
            <Block key={id} id={id} page={page} links={links} base={base} />
          );
        const data = page.sections[id];
        if (!visible(data)) return null;
        const { fields: f, styles: s } = data;
        const kind = sectionKind(page, id);
        switch (kind) {
          case "intro":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} aria-label="About Groomhaus" className={cn("flex relative w-full h-min box-border flex-none flex-col items-center content-center justify-start gap-0 p-[130px_0px_80px] min-[810px]:p-[150px_0px_96px] min-[1200px]:p-[180px_0px_120px] bg-[#f3eee7]", s.section)}>
              <div className="flex relative w-full h-min max-w-340 box-border flex-none flex-col items-start content-start justify-start gap-8 min-[810px]:gap-10 min-[1200px]:gap-16 px-5 py-0 min-[810px]:px-8 min-[810px]:py-0">
                <div className="flex relative w-full h-min box-border flex-none flex-col min-[1200px]:[flex-direction:revert] items-start min-[1200px]:items-end content-start min-[1200px]:content-end justify-start min-[1200px]:justify-between gap-7 min-[810px]:gap-8 min-[1200px]:[gap:revert]">
                  <div className="flex relative w-full min-[1200px]:w-225 h-min box-border flex-none flex-col items-start content-start justify-start gap-5 min-[810px]:max-w-155 min-[1200px]:[max-width:revert]">
                    <div className="contents box-border">
                      <div className="relative box-border flex-none">
                        <div className="flex relative w-min h-min box-border items-center content-center justify-start gap-2">
                          <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.eyebrow}</p>
                          </div>
                          <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["eyebrow-2"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                      <h1 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] min-[810px]:text-[64px] min-[1200px]:text-[80px] leading-[44.88px] min-[810px]:leading-[62.72px] min-[1200px]:leading-[78.4px] tracking-[-1.76px] min-[810px]:tracking-[-2.56px] min-[1200px]:tracking-[-3.2px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f.heading}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-2"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-3"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-4"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]" />
                        <span className="text-[#b8734c] box-border">
                          <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-5"]}</span>
                          {" "}
                          <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-6"]}</span>
                          {" "}
                          <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-7"]}</span>
                        </span>
                      </h1>
                    </div>
                    <div data-fp-reveal="rise" className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full min-[1200px]:w-140 box-border flex-none flex-col justify-start min-[810px]:max-w-140 min-[1200px]:[max-width:revert] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] min-[1200px]:text-[18px] leading-[24px] min-[810px]:leading-[25.5px] min-[1200px]:leading-[27px] box-border m-0", s.body)}>{f.body}</p>
                    </div>
                  </div>
                </div>
                <div className="flex relative w-full h-min box-border flex-none items-end content-end justify-start gap-3 min-[810px]:gap-4 min-[1200px]:gap-5">
                  <div className="contents box-border">
                    <div data-fp-reveal="rise" className="relative w-[1px] h-55 min-[810px]:h-75 min-[1200px]:h-105 box-border flex-[1_0_0px] rounded-[20px] min-[810px]:rounded-[28px] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px] min-[810px]:rounded-[28px]">
                        {f.image && (<img decoding="async" width="1200" height="896" src={f.image} alt={f["image-alt"]} className={cn("block w-full h-full box-border aspect-[auto_1200_/_896] rounded-[20px] min-[810px]:rounded-[28px] object-cover", s.image)} />)}
                      </div>
                    </div>
                  </div>
                  <div className="contents box-border">
                    <div data-fp-reveal="rise" className="relative w-[1px] h-[270px] min-[810px]:h-90 min-[1200px]:h-130 box-border flex-[1_0_0px] rounded-[20px] min-[810px]:rounded-[28px] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px] min-[810px]:rounded-[28px]">
                        {f["image-2"] && (<img decoding="async" width="886" height="1100" src={f["image-2"]} alt={f["image-alt-2"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] rounded-[20px] min-[810px]:rounded-[28px] object-cover", s.image)} />)}
                      </div>
                    </div>
                  </div>
                  <div className="contents box-border">
                    <div data-fp-reveal="rise" className="hidden min-[810px]:[display:revert] relative w-[1px] h-65 min-[1200px]:h-95 box-border flex-[1_0_0px] rounded-[28px] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[28px]">
                        {f["image-3"] && (<img decoding="async" width="886" height="1100" src={f["image-3"]} alt={f["image-alt-3"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] rounded-[28px] object-cover", s.image)} />)}
                      </div>
                    </div>
                  </div>
                  <div data-fp-reveal="rise" className="flex absolute -top-10 min-[810px]:top-[30px] min-[1200px]:top-14 right-[-6px] min-[810px]:right-6 min-[1200px]:right-14 w-30 min-[810px]:w-35 min-[1200px]:w-42 h-30 min-[810px]:h-35 min-[1200px]:h-42 box-border flex-none flex-col items-center content-center justify-center gap-[2px] z-2 bg-[#121110] rounded-[100px] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                    <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f.caption}</p>
                    </div>
                    <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] min-[1200px]:text-[48px] leading-[40px] min-[810px]:leading-[44px] min-[1200px]:leading-[48px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] min-[1200px]:tracking-[-0.96px] box-border m-0", s.body)}>{f["caption-2"]}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            );
          case "ourStory":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} aria-label="Our story" className={cn("flex relative w-full h-min box-border flex-none flex-col items-center content-center justify-start gap-0 px-0 py-22 min-[810px]:p-[110px_0px] min-[1200px]:px-0 min-[1200px]:py-35 bg-[#121110]", s.section)}>
              <div className="flex relative w-full h-min max-w-340 box-border flex-none flex-col min-[1200px]:[flex-direction:revert] items-start content-start justify-start min-[1200px]:justify-between gap-8 min-[810px]:gap-10 min-[1200px]:[gap:revert] px-5 py-0 min-[810px]:px-8 min-[810px]:py-0">
                <div className="flex relative min-[1200px]:sticky w-full min-[1200px]:w-150 h-min box-border flex-none flex-col items-start content-start justify-start gap-5 min-[810px]:max-w-160 min-[1200px]:[max-width:revert] min-[1200px]:top-30">
                  <div className="contents box-border">
                    <div className="relative box-border flex-none">
                      <div className="flex relative w-min h-min box-border items-center content-center justify-start gap-2">
                        <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.eyebrow}</p>
                        </div>
                        <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["eyebrow-2"]}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                    <h2 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] min-[810px]:text-[64px] min-[1200px]:text-[80px] leading-[44.88px] min-[810px]:leading-[64px] min-[1200px]:leading-[78.4px] tracking-[-1.76px] min-[810px]:tracking-[-2.56px] min-[1200px]:tracking-[-3.2px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f.heading}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-2"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-3"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]" />
                      <span className="text-[#f7d9c4] box-border">
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-4"]}</span>
                      </span>
                    </h2>
                  </div>
                  <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                    <p dir="auto" data-fp-reveal="rise" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] min-[1200px]:text-[18px] leading-[24px] min-[810px]:leading-[25.5px] min-[1200px]:leading-[27px] box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.body)}>{f.body}</p>
                  </div>
                </div>
                <div className="flex relative w-full min-[1200px]:w-[1px] h-min box-border flex-none min-[1200px]:flex-[1_0_0px] flex-col items-start content-start justify-start gap-0 [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)] min-[1200px]:max-w-170">
                  <div className="hidden min-[810px]:contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-10 px-0 py-10 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-35 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[44px] min-[1200px]:text-[48px] leading-[44px] min-[1200px]:leading-[48px] tracking-[-0.88px] min-[1200px]:tracking-[-0.96px] box-border m-0", s.body)}>{f.caption}</p>
                        </div>
                        <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-3">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[32px] min-[1200px]:text-[34px] leading-[33.6px] min-[1200px]:leading-[35.7px] tracking-[-1.28px] min-[1200px]:tracking-[-1.36px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-5"]}</h3>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-2"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="contents min-[810px]:hidden box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-3 px-0 py-8 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                        <div className="whitespace-pre [word-break:break-word] wrap-break-word flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] leading-[40px] tracking-[-0.8px] box-border m-0", s.body)}>{f.caption}</p>
                        </div>
                        <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-3">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[30px] leading-[31.5px] tracking-[-1.2px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-5"]}</h3>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-2"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="hidden min-[810px]:contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-10 px-0 py-10 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-35 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[44px] min-[1200px]:text-[48px] leading-[44px] min-[1200px]:leading-[48px] tracking-[-0.88px] min-[1200px]:tracking-[-0.96px] box-border m-0", s.body)}>{f["caption-2"]}</p>
                        </div>
                        <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-3">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[32px] min-[1200px]:text-[34px] leading-[33.6px] min-[1200px]:leading-[35.7px] tracking-[-1.28px] min-[1200px]:tracking-[-1.36px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-6"]}</h3>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-3"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="contents min-[810px]:hidden box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-3 px-0 py-8 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                        <div className="whitespace-pre [word-break:break-word] wrap-break-word flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] leading-[40px] tracking-[-0.8px] box-border m-0", s.body)}>{f["caption-2"]}</p>
                        </div>
                        <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-3">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[30px] leading-[31.5px] tracking-[-1.2px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-6"]}</h3>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-3"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="hidden min-[810px]:contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-10 px-0 py-10 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-35 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[44px] min-[1200px]:text-[48px] leading-[44px] min-[1200px]:leading-[48px] tracking-[-0.88px] min-[1200px]:tracking-[-0.96px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                        </div>
                        <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-3">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[32px] min-[1200px]:text-[34px] leading-[33.6px] min-[1200px]:leading-[35.7px] tracking-[-1.28px] min-[1200px]:tracking-[-1.36px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-7"]}</h3>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-4"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="contents min-[810px]:hidden box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-3 px-0 py-8 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                        <div className="whitespace-pre [word-break:break-word] wrap-break-word flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] leading-[40px] tracking-[-0.8px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                        </div>
                        <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-3">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[30px] leading-[31.5px] tracking-[-1.2px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-7"]}</h3>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-4"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="hidden min-[810px]:contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-10 px-0 py-10 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-35 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[44px] min-[1200px]:text-[48px] leading-[44px] min-[1200px]:leading-[48px] tracking-[-0.88px] min-[1200px]:tracking-[-0.96px] box-border m-0", s.body)}>{f["caption-4"]}</p>
                        </div>
                        <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-3">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[32px] min-[1200px]:text-[34px] leading-[33.6px] min-[1200px]:leading-[35.7px] tracking-[-1.28px] min-[1200px]:tracking-[-1.36px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-8"]}</h3>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-5"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="contents min-[810px]:hidden box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-3 px-0 py-8 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                        <div className="whitespace-pre [word-break:break-word] wrap-break-word flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] leading-[40px] tracking-[-0.8px] box-border m-0", s.body)}>{f["caption-4"]}</p>
                        </div>
                        <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-3">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[30px] leading-[31.5px] tracking-[-1.2px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-8"]}</h3>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-5"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            );
          case "ourPromises":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} aria-label="Our promises" className={cn("flex relative w-full h-min box-border flex-none flex-col items-center content-center justify-start gap-0 px-0 py-22 min-[810px]:p-[110px_0px] min-[1200px]:px-0 min-[1200px]:py-35 bg-[#f3eee7]", s.section)}>
              <div className="flex relative w-full h-min max-w-340 box-border flex-none flex-col items-start content-start justify-start gap-10 min-[810px]:gap-14 min-[1200px]:gap-18 px-5 py-0 min-[810px]:px-8 min-[810px]:py-0">
                <div className="flex relative w-full min-[1200px]:w-160 h-min box-border flex-none flex-col items-start content-start justify-start gap-5 min-[810px]:max-w-120 min-[1200px]:[max-width:revert]">
                  <div className="contents box-border">
                    <div className="relative box-border flex-none">
                      <div className="flex relative w-min h-min box-border items-center content-center justify-start gap-2">
                        <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.eyebrow}</p>
                        </div>
                        <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["eyebrow-2"]}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                    <h2 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] min-[810px]:text-[64px] min-[1200px]:text-[80px] leading-[44.88px] min-[810px]:leading-[64px] min-[1200px]:leading-[78.4px] tracking-[-1.76px] min-[810px]:tracking-[-2.56px] min-[1200px]:tracking-[-3.2px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f.heading}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-2"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-3"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]" />
                      <span className="text-[#b8734c] box-border">
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-4"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-5"]}</span>
                      </span>
                    </h2>
                  </div>
                </div>
                <div className="grid relative w-full h-min box-border flex-none [justify-content:start] gap-10 min-[810px]:gap-[48px_0px] min-[1200px]:gap-0 grid-cols-[repeat(1,minmax(50px,1fr))] min-[810px]:grid-cols-[repeat(2,minmax(50px,1fr))] min-[1200px]:grid-cols-[repeat(4,minmax(50px,1fr))] grid-rows-[repeat(1,minmax(0px,1fr))] [grid-auto-rows:minmax(0px,1fr)]">
                  <div className="contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full h-full box-border flex-none [align-self:start] [justify-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-10 px-7 py-2 [border-width:0px_0px_0px_1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                        <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#b8734c] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] min-[1200px]:text-[48px] leading-[40px] min-[810px]:leading-[44px] min-[1200px]:leading-[48px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] min-[1200px]:tracking-[-0.96px] box-border m-0", s.body)}>{f.caption}</p>
                        </div>
                        <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-3">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <h3 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[30px] min-[810px]:text-[32px] min-[1200px]:text-[34px] leading-[31.5px] min-[810px]:leading-[33.6px] min-[1200px]:leading-[35.7px] tracking-[-1.2px] min-[810px]:tracking-[-1.28px] min-[1200px]:tracking-[-1.36px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-6"]}</h3>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f.body}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full h-full box-border flex-none [align-self:start] [justify-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-10 px-7 py-2 [border-width:0px_0px_0px_1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                        <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#b8734c] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] min-[1200px]:text-[48px] leading-[40px] min-[810px]:leading-[44px] min-[1200px]:leading-[48px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] min-[1200px]:tracking-[-0.96px] box-border m-0", s.body)}>{f["caption-2"]}</p>
                        </div>
                        <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-3">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <h3 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[30px] min-[810px]:text-[32px] min-[1200px]:text-[34px] leading-[31.5px] min-[810px]:leading-[33.6px] min-[1200px]:leading-[35.7px] tracking-[-1.2px] min-[810px]:tracking-[-1.28px] min-[1200px]:tracking-[-1.36px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-7"]}</h3>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-2"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full h-full box-border flex-none [align-self:start] [justify-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-10 px-7 py-2 [border-width:0px_0px_0px_1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                        <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#b8734c] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] min-[1200px]:text-[48px] leading-[40px] min-[810px]:leading-[44px] min-[1200px]:leading-[48px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] min-[1200px]:tracking-[-0.96px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                        </div>
                        <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-3">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <h3 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[30px] min-[810px]:text-[32px] min-[1200px]:text-[34px] leading-[31.5px] min-[810px]:leading-[33.6px] min-[1200px]:leading-[35.7px] tracking-[-1.2px] min-[810px]:tracking-[-1.28px] min-[1200px]:tracking-[-1.36px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-8"]}</h3>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-3"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full h-full box-border flex-none [align-self:start] [justify-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-10 px-7 py-2 [border-width:0px_0px_0px_1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                        <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#b8734c] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] min-[1200px]:text-[48px] leading-[40px] min-[810px]:leading-[44px] min-[1200px]:leading-[48px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] min-[1200px]:tracking-[-0.96px] box-border m-0", s.body)}>{f["caption-4"]}</p>
                        </div>
                        <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-3">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <h3 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[30px] min-[810px]:text-[32px] min-[1200px]:text-[34px] leading-[31.5px] min-[810px]:leading-[33.6px] min-[1200px]:leading-[35.7px] tracking-[-1.2px] min-[810px]:tracking-[-1.28px] min-[1200px]:tracking-[-1.36px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-9"]}</h3>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-4"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            );
          case "insideTheStudio":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} aria-label="Inside the studio" className={cn("flex relative w-full h-min box-border flex-none flex-col items-center content-center justify-start gap-0 px-0 py-22 min-[810px]:p-[110px_0px] min-[1200px]:px-0 min-[1200px]:py-35 bg-[#121110]", s.section)}>
              <div className="flex relative w-full h-min max-w-340 box-border flex-none flex-col items-start content-start justify-start gap-8 min-[810px]:gap-11 min-[1200px]:gap-14 px-5 py-0 min-[810px]:px-8 min-[810px]:py-0">
                <div className="flex relative w-full h-min box-border flex-none flex-col min-[810px]:[flex-direction:revert] items-start min-[810px]:items-end content-start min-[810px]:content-end justify-start min-[810px]:justify-between gap-3 min-[810px]:[gap:revert]">
                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                    <h2 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] min-[810px]:text-[64px] min-[1200px]:text-[80px] leading-[44.88px] min-[810px]:leading-[64px] min-[1200px]:leading-[78.4px] tracking-[-1.76px] min-[810px]:tracking-[-2.56px] min-[1200px]:tracking-[-3.2px] whitespace-pre box-border m-0", s.heading)}>
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f.heading}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-2"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]" />
                      <span className="text-[#f7d9c4] box-border">
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-3"]}</span>
                      </span>
                    </h2>
                  </div>
                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                    <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f.body}</p>
                  </div>
                </div>
                <div className="contents box-border">
                  <div data-hide-scrollbars="true" className="flex relative w-full h-min box-border flex-none items-start content-start justify-start gap-5 overflow-auto">
                    <div className="contents box-border">
                      <div className="relative w-75 min-[810px]:w-90 box-border flex-none">
                        <figure data-fp-reveal="rise" className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-[14px] m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                          <div className="relative w-full h-115 box-border flex-none rounded-[24px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[24px]">
                              {f.image && (<img decoding="async" loading="lazy" width="1200" height="896" src={f.image} alt={f["image-alt"]} className={cn("block w-full h-full box-border aspect-[auto_1200_/_896] rounded-[24px] object-cover", s.image)} />)}
                            </div>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["body-2"]}</p>
                          </div>
                        </figure>
                      </div>
                    </div>
                    <div className="contents box-border">
                      <div className="relative w-75 min-[810px]:w-90 box-border flex-none">
                        <figure data-fp-reveal="rise" className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-[14px] m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                          <div className="relative w-full h-115 box-border flex-none rounded-[24px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[24px]">
                              {f["image-2"] && (<img decoding="async" loading="lazy" width="1200" height="896" src={f["image-2"]} alt={f["image-alt-2"]} className={cn("block w-full h-full box-border aspect-[auto_1200_/_896] rounded-[24px] object-cover", s.image)} />)}
                            </div>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["body-3"]}</p>
                          </div>
                        </figure>
                      </div>
                    </div>
                    <div className="contents box-border">
                      <div className="relative w-75 min-[810px]:w-90 box-border flex-none">
                        <figure data-fp-reveal="rise" className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-[14px] m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                          <div className="relative w-full h-115 box-border flex-none rounded-[24px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[24px]">
                              {f["image-3"] && (<img decoding="async" loading="lazy" width="900" height="600" src={f["image-3"]} alt={f["image-alt-3"]} className={cn("block w-full h-full box-border aspect-[auto_900_/_600] rounded-[24px] object-cover", s.image)} />)}
                            </div>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["body-4"]}</p>
                          </div>
                        </figure>
                      </div>
                    </div>
                    <div className="contents box-border">
                      <div className="relative w-75 min-[810px]:w-90 box-border flex-none">
                        <figure data-fp-reveal="rise" className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-[14px] m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                          <div className="relative w-full h-115 box-border flex-none rounded-[24px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[24px]">
                              {f["image-4"] && (<img decoding="async" loading="lazy" width="900" height="600" src={f["image-4"]} alt={f["image-alt-4"]} className={cn("block w-full h-full box-border aspect-[auto_900_/_600] rounded-[24px] object-cover", s.image)} />)}
                            </div>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["body-5"]}</p>
                          </div>
                        </figure>
                      </div>
                    </div>
                    <div className="contents box-border">
                      <div className="relative w-75 min-[810px]:w-90 box-border flex-none">
                        <figure data-fp-reveal="rise" className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-[14px] m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                          <div className="relative w-full h-115 box-border flex-none rounded-[24px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[24px]">
                              {f["image-5"] && (<img decoding="async" loading="lazy" width="900" height="600" src={f["image-5"]} alt={f["image-alt-5"]} className={cn("block w-full h-full box-border aspect-[auto_900_/_600] rounded-[24px] object-cover", s.image)} />)}
                            </div>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["body-6"]}</p>
                          </div>
                        </figure>
                      </div>
                    </div>
                    <div className="contents box-border">
                      <div className="relative w-75 min-[810px]:w-90 box-border flex-none">
                        <figure data-fp-reveal="rise" className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-[14px] m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                          <div className="relative w-full h-115 box-border flex-none rounded-[24px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[24px]">
                              {f["image-6"] && (<img decoding="async" loading="lazy" width="1376" height="768" src={f["image-6"]} alt={f["image-alt-6"]} className={cn("block w-full h-full box-border aspect-[auto_1376_/_768] rounded-[24px] object-cover", s.image)} />)}
                            </div>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["body-7"]}</p>
                          </div>
                        </figure>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            );
          case "section":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} className={cn("", s.section)}>
              <div className="relative w-[157px] h-8 box-border flex-none">
                {linkFor(f["button-link"]) && (<a href={linkFor(f["button-link"])} className={cn("font-[family-name:sans-serif] text-[12px] block relative w-full h-full box-border no-underline", s.button)}>
                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                    <img decoding="async" width="1327" height="270" src="/assets/classic/media-33.svg" alt="Groomhaus home" className="block w-full h-full box-border aspect-[auto_1327_/_270] object-cover" />
                  </div>
                </a>)}
              </div>
            </section>
            );
          case "links":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} className={cn("flex relative w-min h-min box-border flex-none items-center content-center justify-start gap-7", s.section)}>
              <div className="relative box-border flex-none">
                <div tabIndex={0} className="cursor-pointer flex relative w-min h-min box-border items-center content-center justify-start gap-0 p-[10px_4px]">
                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                    <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>
                      {f["button-text"] && linkFor(f["button-link"]) && (<a href={linkFor(f["button-link"])} className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] whitespace-pre box-border no-underline [transition:color_0.2s_cubic-bezier(0.44,0,0.56,1)]", s.button)}>{f["button-text"]}</a>)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative box-border flex-none">
                <div tabIndex={0} className="cursor-pointer flex relative w-min h-min box-border items-center content-center justify-start gap-0 p-[10px_4px]">
                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                    <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>
                      {f["button-text-2"] && linkFor(f["button-link-2"]) && (<a href={linkFor(f["button-link-2"])} className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] whitespace-pre box-border no-underline [transition:color_0.2s_cubic-bezier(0.44,0,0.56,1)]", s.button)}>{f["button-text-2"]}</a>)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative box-border flex-none">
                <div tabIndex={0} className="cursor-pointer flex relative w-min h-min box-border items-center content-center justify-start gap-0 p-[10px_4px]">
                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                    <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>
                      {f["button-text-3"] && linkFor(f["button-link-3"]) && (<a href={linkFor(f["button-link-3"])} className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] whitespace-pre box-border no-underline [transition:color_0.2s_cubic-bezier(0.44,0,0.56,1)]", s.button)}>{f["button-text-3"]}</a>)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative box-border flex-none">
                <div tabIndex={0} className="cursor-pointer flex relative w-min h-min box-border items-center content-center justify-start gap-0 p-[10px_4px]">
                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                    <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>
                      {f["button-text-4"] && linkFor(f["button-link-4"]) && (<a href={linkFor(f["button-link-4"])} className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] whitespace-pre box-border no-underline [transition:color_0.2s_cubic-bezier(0.44,0,0.56,1)]", s.button)}>{f["button-text-4"]}</a>)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative box-border flex-none">
                <div tabIndex={0} className="cursor-pointer flex relative w-min h-min box-border items-center content-center justify-start gap-0 p-[10px_4px]">
                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                    <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>
                      {f["button-text-5"] && linkFor(f["button-link-5"]) && (<a href={linkFor(f["button-link-5"])} className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] whitespace-pre box-border no-underline [transition:color_0.2s_cubic-bezier(0.44,0,0.56,1)]", s.button)}>{f["button-text-5"]}</a>)}
                    </p>
                  </div>
                </div>
              </div>
            </section>
            );
          case "actions":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} className={cn("flex relative w-min h-min box-border flex-none items-center content-center justify-start gap-6", s.section)}>
              <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>
                  {f["button-text"] && linkFor(f["button-link"]) && (<a href={linkFor(f["button-link"])} target="_blank" rel="noopener noreferrer" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] whitespace-pre box-border no-underline [transition:color_0.2s_cubic-bezier(0.44,0,0.56,1)]", s.button)}>{f["button-text"]}</a>)}
                </p>
              </div>
              <div className="relative box-border flex-none">
                {f["button-text-2"] && linkFor(f["button-link-2"]) && (<a href={linkFor(f["button-link-2"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-min h-min box-border items-center content-center justify-center gap-[14px] p-[6px_6px_6px_22px] overflow-clip bg-white rounded-[100px] no-underline", s.button)}>
                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                    <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[15px] leading-[18px] box-border m-0", s.body)}>{f["button-text-2"]}</p>
                  </div>
                  <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 bg-[#121110] rounded-[100px]">
                    <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                      <use href="#1626258588" className="box-border" />
                    </svg>
                  </div>
                </a>)}
              </div>
            </section>
            );
          case "section-2":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} className={cn("", s.section)}>
              <div className="flex relative w-full h-18 max-w-340 box-border flex-none items-center content-center justify-between px-5 py-0">
                <div className="relative w-[157px] h-8 box-border flex-none">
                  {linkFor(f["button-link"]) && (<a href={linkFor(f["button-link"])} className={cn("font-[family-name:sans-serif] text-[12px] block relative w-full h-full box-border no-underline", s.button)}>
                    <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                      <img decoding="async" width="1327" height="270" src="/assets/classic/media-33.svg" alt="Groomhaus home" className="block w-full h-full box-border aspect-[auto_1327_/_270] object-cover" />
                    </div>
                  </a>)}
                </div>
                <button aria-label="Open menu" data-reset="button" tabIndex={0} className={cn("font-[family-name:sans-serif] text-[12px] cursor-pointer flex relative w-12 h-12 flex-none items-center content-center justify-center gap-0 p-0 bg-transparent [background-position:0px_0px] rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]", s.button)}>
                  <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[22px] box-border flex-none aspect-square overflow-hidden">
                    <use href="#3559153988" className="box-border" />
                  </svg>
                </button>
              </div>
            </section>
            );
          case "drawer":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} className={cn("flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-8 p-[16px_20px_32px]", s.section)}>
              <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-1">
                <div className="relative box-border flex-none">
                  <div tabIndex={0} className="cursor-pointer flex relative w-min h-min box-border items-center content-center justify-start gap-0 p-[10px_4px]">
                    <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] leading-[44px] min-[810px]:leading-[48.4px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] box-border m-0", s.body)}>
                        {f["button-text"] && linkFor(f["button-link"]) && (<a href={linkFor(f["button-link"])} className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] leading-[44px] min-[810px]:leading-[48.4px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] whitespace-pre box-border no-underline [transition:color_0.2s_cubic-bezier(0.44,0,0.56,1)]", s.button)}>{f["button-text"]}</a>)}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="relative box-border flex-none">
                  <div tabIndex={0} className="cursor-pointer flex relative w-min h-min box-border items-center content-center justify-start gap-0 p-[10px_4px]">
                    <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] leading-[44px] min-[810px]:leading-[48.4px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] box-border m-0", s.body)}>
                        {f["button-text-2"] && linkFor(f["button-link-2"]) && (<a href={linkFor(f["button-link-2"])} className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] leading-[44px] min-[810px]:leading-[48.4px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] whitespace-pre box-border no-underline [transition:color_0.2s_cubic-bezier(0.44,0,0.56,1)]", s.button)}>{f["button-text-2"]}</a>)}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="relative box-border flex-none">
                  <div tabIndex={0} className="cursor-pointer flex relative w-min h-min box-border items-center content-center justify-start gap-0 p-[10px_4px]">
                    <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] leading-[44px] min-[810px]:leading-[48.4px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] box-border m-0", s.body)}>
                        {f["button-text-3"] && linkFor(f["button-link-3"]) && (<a href={linkFor(f["button-link-3"])} className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] leading-[44px] min-[810px]:leading-[48.4px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] whitespace-pre box-border no-underline [transition:color_0.2s_cubic-bezier(0.44,0,0.56,1)]", s.button)}>{f["button-text-3"]}</a>)}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="relative box-border flex-none">
                  <div tabIndex={0} className="cursor-pointer flex relative w-min h-min box-border items-center content-center justify-start gap-0 p-[10px_4px]">
                    <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] leading-[44px] min-[810px]:leading-[48.4px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] box-border m-0", s.body)}>
                        {f["button-text-4"] && linkFor(f["button-link-4"]) && (<a href={linkFor(f["button-link-4"])} className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] leading-[44px] min-[810px]:leading-[48.4px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] whitespace-pre box-border no-underline [transition:color_0.2s_cubic-bezier(0.44,0,0.56,1)]", s.button)}>{f["button-text-4"]}</a>)}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="relative box-border flex-none">
                  <div tabIndex={0} className="cursor-pointer flex relative w-min h-min box-border items-center content-center justify-start gap-0 p-[10px_4px]">
                    <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] leading-[44px] min-[810px]:leading-[48.4px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] box-border m-0", s.body)}>
                        {f["button-text-5"] && linkFor(f["button-link-5"]) && (<a href={linkFor(f["button-link-5"])} className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] leading-[44px] min-[810px]:leading-[48.4px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] whitespace-pre box-border no-underline [transition:color_0.2s_cubic-bezier(0.44,0,0.56,1)]", s.button)}>{f["button-text-5"]}</a>)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-4">
                <div className="relative box-border flex-none">
                  {f["button-text-6"] && linkFor(f["button-link-6"]) && (<a href={linkFor(f["button-link-6"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-min h-min box-border items-center content-center justify-center gap-[14px] p-[6px_6px_6px_22px] overflow-clip bg-white rounded-[100px] no-underline", s.button)}>
                    <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[15px] leading-[18px] box-border m-0", s.body)}>{f["button-text-6"]}</p>
                    </div>
                    <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 bg-[#121110] rounded-[100px]">
                      <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                        <use href="#1626258588" className="box-border" />
                      </svg>
                    </div>
                  </a>)}
                </div>
                <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                  <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>
                    {f["button-text-7"] && linkFor(f["button-link-7"]) && (<a href={linkFor(f["button-link-7"])} target="_blank" rel="noopener noreferrer" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] whitespace-pre box-border no-underline [transition:color_0.2s_cubic-bezier(0.44,0,0.56,1)]", s.button)}>{f["button-text-7"]}</a>)}
                  </p>
                </div>
              </div>
            </section>
            );
          case "section-3":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} className={cn("", s.section)}>
              <div id="svg-templates" aria-hidden="true" className="absolute bottom-0 left-0 w-0 h-0 box-border overflow-hidden z-0">
                {"\n"}
                <img id="1626258588" role="presentation" className="block box-border overflow-hidden" src="/assets/classic/vector-2.svg" alt="" />
                {"\n"}
                <img id="942143898" role="presentation" className="block box-border overflow-hidden" src="/assets/classic/vector-6.svg" alt="" />
                {"\n"}
                <img id="1426455308" role="presentation" className="block box-border overflow-hidden" src="/assets/classic/vector-7.svg" alt="" />
                {"\n"}
                <img id="4153440109" role="presentation" className="block box-border overflow-hidden" src="/assets/classic/vector-8.svg" alt="" />
                {"\n"}
                <img id="3559153988" role="presentation" className="block box-border overflow-hidden" src="/assets/classic/vector-9.svg" alt="" />
                {"\n"}
              </div>
            </section>
            );
          default: {
            const Heading = id === "intro" ? "h1" : "h2";
            return (
              <section key={id} id={id}
                style={{ backgroundColor: f["background-color"] || undefined }}
                className={cn("mx-auto max-w-6xl space-y-5 px-6 py-16", s.section)}>
                {f.eyebrow && <p className="text-xs font-semibold uppercase">{f.eyebrow}</p>}
                <Heading className={cn("text-5xl font-semibold", s.heading)}>{f.heading || settings.name}</Heading>
                {f.body && <p className={cn("whitespace-pre-line text-lg", s.body)}>{f.body}</p>}
                {f.image && <img className={cn("w-full rounded-xl object-cover", s.image)} src={f.image} alt="" />}
                {f["button-text"] && linkFor(f["button-link"]) && <a className={cn("inline-flex rounded-full px-6 py-3", s.button)} href={linkFor(f["button-link"])}>{f["button-text"]}</a>}
              </section>
            );
          }
        }
      })}
      <style>{"@font-face { font-family: \"Instrument Sans\"; src: url(\"/assets/classic/media-36.woff2\"); font-display: swap; font-style: normal; font-weight: 500; }\n@font-face { font-family: \"Instrument Sans\"; src: url(\"/assets/classic/media-37.woff2\"); font-display: swap; font-style: normal; font-weight: 700; }\n@font-face { font-family: \"Instrument Sans\"; src: url(\"/assets/classic/media-38.woff2\"); font-display: swap; font-style: italic; font-weight: 700; }\n@font-face { font-family: \"Instrument Sans\"; src: url(\"/assets/classic/media-39.woff2\"); font-display: swap; font-style: italic; font-weight: 500; }\n@font-face { font-family: \"Instrument Sans\"; src: url(\"/assets/classic/media-40.woff2\"); font-display: swap; font-style: normal; font-weight: 600; }\n@font-face { font-family: \"Instrument Sans\"; src: url(\"/assets/classic/media-41.woff2\"); font-display: swap; font-style: italic; font-weight: 600; }\n@font-face { font-family: \"Instrument Sans\"; src: url(\"/assets/classic/media-42.woff2\"); font-display: swap; font-style: normal; font-weight: 400; }\n@font-face { font-family: \"Instrument Sans\"; src: url(\"/assets/classic/media-43.woff2\"); font-display: swap; font-style: italic; font-weight: 400; }\n@font-face { font-family: Anton; src: url(\"/assets/classic/media-44.svg\"); font-display: swap; font-style: normal; font-weight: 400; }\n@font-face { font-family: Inter; src: url(\"/assets/classic/media-45.woff2\"); font-display: swap; font-style: normal; font-weight: 400; unicode-range: U+460-52F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F; }\n@font-face { font-family: Inter; src: url(\"/assets/classic/media-46.woff2\"); font-display: swap; font-style: normal; font-weight: 400; unicode-range: U+301, U+400-45F, U+490-491, U+4B0-4B1, U+2116; }\n@font-face { font-family: Inter; src: url(\"/assets/classic/media-47.woff2\"); font-display: swap; font-style: normal; font-weight: 400; unicode-range: U+1F00-1FFF; }\n@font-face { font-family: Inter; src: url(\"/assets/classic/media-48.woff2\"); font-display: swap; font-style: normal; font-weight: 400; unicode-range: U+370-3FF; }\n@font-face { font-family: Inter; src: url(\"/assets/classic/media-49.woff2\"); font-display: swap; font-style: normal; font-weight: 400; unicode-range: U+100-24F, U+259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF; }\n@font-face { font-family: Inter; src: url(\"/assets/classic/media-50.woff2\"); font-display: swap; font-style: normal; font-weight: 400; unicode-range: U+0-FF, U+131, U+152-153, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }\n@font-face { font-family: Inter; src: url(\"/assets/classic/media-51.woff2\"); font-display: swap; font-style: normal; font-weight: 400; unicode-range: U+102-103, U+110-111, U+128-129, U+168-169, U+1A0-1A1, U+1AF-1B0, U+1EA0-1EF9, U+20AB; }\n@font-face { font-family: \"Instrument Sans Placeholder\"; src: local(\"Arial\"); ascent-override: 93.97%; descent-override: 24.22%; line-gap-override: 0%; size-adjust: 103.22%; }\n@font-face { font-family: \"Anton Placeholder\"; src: local(\"Arial\"); ascent-override: 127.93%; descent-override: 35.79%; line-gap-override: 0%; size-adjust: 91.93%; }\n@keyframes fp-rise {from {opacity:0;translate:0 24px}}\n@keyframes fp-pop {from {opacity:0;scale:.93;rotate:-3deg}}\n@keyframes fp-backdrop {from {opacity:0}to {opacity:1}}\n@media screen and (prefers-reduced-motion:no-preference) {\n  html[data-fp-motion] [data-fp-reveal]:not([data-fp-shown]) {opacity:0}\n  [data-fp-shown=\"1\"] {--fp-delay:75ms}\n  [data-fp-shown=\"2\"] {--fp-delay:150ms}\n  [data-fp-shown=\"3\"] {--fp-delay:225ms}\n  [data-fp-shown=\"4\"] {--fp-delay:300ms}\n  [data-fp-shown=\"focus\"] {animation:none!important}\n}\n\n@media (prefers-reduced-motion:no-preference) {\n html:has(#content) {scroll-behavior:smooth}\n @supports (animation-timeline:view()) {\n  #content [data-fp-reveal] {\n    animation:fp-rise linear both;\n    animation-timeline:view();\n    animation-range:entry 0% entry 80%;\n  }\n  #content [data-fp-reveal=\"pop\"] { animation-name:fp-pop }\n  #content [data-fp-reveal]:focus-within { animation:none }\n }\n}"}</style>
    </main>
  );
}
