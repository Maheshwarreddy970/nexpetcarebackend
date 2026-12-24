import { Block, isBlock } from "@/components/blocks";
import { type RenderProps, sectionKind, sectionOrder, siteLink, visible } from "@/lib/model";
import { cn } from "@/lib/utils";

export default function Home({ page, settings, base, links }: RenderProps) {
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
          case "hero":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} aria-label="Groomhaus pet grooming" className={cn("flex sticky top-0 w-full h-screen min-h-180 box-border flex-none flex-col items-center content-center justify-center gap-0 p-[96px_20px_150px] min-[810px]:p-[96px_24px_220px] min-[1200px]:p-[96px_32px_200px] overflow-clip z-0", s.section)}>
              <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                {f.image && (<img decoding="async" width="1920" height="1072" src={f.image} alt="" data-fp-reveal="rise" className={cn("block w-full h-full box-border aspect-[auto_1920_/_1072] object-cover motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.image)} />)}
              </div>
              <div className="pointer-events-none absolute top-[250px] min-[810px]:top-55 min-[1200px]:top-[170px] -left-10 min-[810px]:left-[125px] min-[1200px]:left-110 w-[470px] min-[810px]:w-140 h-75 min-[810px]:h-90 box-border flex-none opacity-50 bg-white rounded-[400px] [filter:blur(90px)]" />
              <div className="flex relative w-full h-min max-w-160 box-border flex-none flex-col items-center content-center justify-start gap-7 z-2">
                <div className="flex relative w-full h-min box-border flex-none flex-col items-center content-center justify-start gap-5">
                  <div data-fp-reveal="rise" className="relative box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                    <div className="flex relative w-min h-min box-border items-center content-center justify-start gap-2">
                      <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                        <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.eyebrow}</p>
                      </div>
                      <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                        <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["eyebrow-2"]}</p>
                      </div>
                    </div>
                  </div>
                  <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full max-w-[270px] min-[810px]:max-w-95 min-[1200px]:max-w-[470px] box-border flex-none flex-col justify-start">
                    <h1 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] min-[810px]:text-[64px] min-[1200px]:text-[80px] leading-[44.88px] min-[810px]:leading-[62.72px] min-[1200px]:leading-[78.4px] tracking-[-1.76px] min-[810px]:tracking-[-2.56px] min-[1200px]:tracking-[-3.2px] text-center whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f.heading}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-2"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]" />
                      <span className="text-[#94552f] box-border">
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-3"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-4"]}</span>
                      </span>
                    </h1>
                  </div>
                  <div data-fp-reveal="rise" className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full max-w-120 box-border flex-none flex-col justify-start motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                    <p dir="auto" className={cn("text-[#1e1b19] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] min-[1200px]:text-[18px] leading-[24px] min-[810px]:leading-[25.5px] min-[1200px]:leading-[27px] text-center box-border m-0", s.body)}>{f.body}</p>
                  </div>
                </div>
                <div data-fp-reveal="rise" className="flex relative w-min h-min box-border flex-none items-center content-center justify-start gap-3 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                  <div className="relative box-border flex-none">
                    {f["button-text"] && linkFor(f["button-link"]) && (<a href={linkFor(f["button-link"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-min h-min box-border items-center content-center justify-center gap-[14px] p-[6px_6px_6px_22px] overflow-clip bg-[#121110] rounded-[100px] no-underline", s.button)}>
                      <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                        <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[15px] leading-[18px] box-border m-0", s.body)}>{f["button-text"]}</p>
                      </div>
                      <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 bg-[#f7d9c4] rounded-[100px]">
                        <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                          <use href="#1626258588" className="box-border" />
                        </svg>
                      </div>
                    </a>)}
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
                </div>
              </div>
              <div data-fp-reveal="rise" className="absolute top-[-10px] min-[810px]:-top-5 min-[1200px]:top-[-30px] -left-6 min-[810px]:-left-5 w-[190px] min-[810px]:w-70 min-[1200px]:w-100 h-[229px] min-[810px]:h-[338px] min-[1200px]:h-[482px] box-border flex-none z-1 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                <div className="contents box-border">
                  <div className="absolute top-0 left-0 w-[190px] min-[810px]:w-70 min-[1200px]:w-100 h-[229px] min-[810px]:h-[338px] min-[1200px]:h-[482px] box-border flex-none">
                    <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                      {f["image-2"] && (<img decoding="async" width="652" height="785" src={f["image-2"]} alt={f["image-alt"]} className={cn("block w-full h-full box-border aspect-[auto_652_/_785] object-cover", s.image)} />)}
                    </div>
                  </div>
                </div>
              </div>
              <div data-fp-reveal="rise" className="absolute top-0 min-[810px]:-top-5 min-[1200px]:top-[-30px] right-[-14px] min-[810px]:right-[-10px] w-[170px] min-[810px]:w-[250px] min-[1200px]:w-[370px] h-48 min-[810px]:h-[283px] min-[1200px]:h-[418px] box-border flex-none z-1 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                <div className="contents box-border">
                  <div className="absolute top-0 left-0 w-[170px] min-[810px]:w-[250px] min-[1200px]:w-[370px] h-48 min-[810px]:h-[283px] min-[1200px]:h-[418px] box-border flex-none">
                    <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                      {f["image-3"] && (<img decoding="async" width="695" height="786" src={f["image-3"]} alt={f["image-alt-2"]} className={cn("block w-full h-full box-border aspect-[auto_695_/_786] object-cover", s.image)} />)}
                    </div>
                  </div>
                </div>
              </div>
              <div data-fp-reveal="rise" className="absolute bottom-[110px] min-[810px]:bottom-15 min-[1200px]:bottom-10 left-[-30px] min-[810px]:-left-5 w-[170px] min-[810px]:w-65 min-[1200px]:w-95 h-35 min-[810px]:h-[215px] min-[1200px]:h-[314px] box-border flex-none z-1 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                <div className="contents box-border">
                  <div className="absolute top-0 left-0 w-[170px] min-[810px]:w-65 min-[1200px]:w-95 h-35 min-[810px]:h-[215px] min-[1200px]:h-[314px] box-border flex-none">
                    <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                      {f["image-4"] && (<img decoding="async" width="907" height="749" src={f["image-4"]} alt={f["image-alt-3"]} className={cn("block w-full h-full box-border aspect-[auto_907_/_749] object-cover", s.image)} />)}
                    </div>
                  </div>
                </div>
              </div>
              <div data-fp-reveal="rise" className="absolute -right-3 min-[810px]:right-[-10px] bottom-10 min-[810px]:-bottom-5 min-[1200px]:bottom-[-30px] w-[150px] min-[810px]:w-60 min-[1200px]:w-85 h-[173px] min-[810px]:h-[277px] min-[1200px]:h-98 box-border flex-none z-1 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                <div className="contents box-border">
                  <div className="absolute -right-10 -bottom-5 w-[150px] min-[810px]:w-60 min-[1200px]:w-85 h-[173px] min-[810px]:h-[277px] min-[1200px]:h-98 box-border flex-none [transform:rotate(-42deg)]">
                    <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                      {f["image-5"] && (<img decoding="async" width="614" height="708" src={f["image-5"]} alt={f["image-alt-4"]} className={cn("block w-full h-full box-border aspect-[auto_614_/_708] object-cover", s.image)} />)}
                    </div>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none flex absolute right-0 bottom-[-85px] min-[810px]:bottom-[-130px] min-[1200px]:bottom-[-190px] left-0 h-[225px] min-[810px]:h-[314px] min-[1200px]:h-[410px] box-border flex-none items-end content-end justify-center gap-0 z-1">
                <div data-fp-reveal="rise" className="relative w-[165px] min-[810px]:w-[230px] min-[1200px]:w-75 h-[225px] min-[810px]:h-[314px] min-[1200px]:h-[410px] box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                  <div className="contents box-border">
                    <div className="absolute top-0 left-0 w-[165px] min-[810px]:w-[230px] min-[1200px]:w-75 h-[225px] min-[810px]:h-[314px] min-[1200px]:h-[410px] box-border flex-none">
                      <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                        {f["image-6"] && (<img decoding="async" width="609" height="832" src={f["image-6"]} alt={f["image-alt-5"]} className={cn("block w-full h-full box-border aspect-[auto_609_/_832] object-cover", s.image)} />)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            );
          case "ourWay":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} aria-label="Our grooming approach" className={cn("flex relative w-full h-min box-border flex-none flex-col items-center content-center justify-start gap-0 px-0 py-22 min-[810px]:p-[110px_0px] min-[1200px]:px-0 min-[1200px]:py-35 z-1 bg-[#f3eee7] rounded-[28px_28px_0px_0px] min-[810px]:rounded-[36px_36px_0px_0px] min-[1200px]:rounded-[40px_40px_0px_0px]", s.section)}>
              <div id="our-way" className="pointer-events-none absolute -top-18 left-0 w-[1px] h-[1px] box-border flex-none" />
              <div className="flex relative w-full h-min max-w-340 box-border flex-none flex-col items-start content-start justify-start gap-12 min-[810px]:gap-18 min-[1200px]:gap-24 px-5 py-0 min-[810px]:px-8 min-[810px]:py-0">
                <div id="way-top" className="flex relative w-full h-min box-border flex-none items-center content-center justify-between">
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
                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                    <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["eyebrow-3"]}</p>
                  </div>
                </div>
                <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-3">
                  <div className="flex relative w-full h-min box-border flex-none flex-wrap items-center content-center justify-start gap-[10px] min-[810px]:gap-4 min-[1200px]:gap-5">
                    <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[76px] min-[1200px]:text-[88px] leading-[42px] min-[810px]:leading-[76px] min-[1200px]:leading-[88px] tracking-[-0.8px] min-[810px]:tracking-[-1.52px] min-[1200px]:tracking-[-1.76px] box-border m-0", s.body)}>
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["eyebrow-4"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["eyebrow-5"]}</span>
                      </p>
                    </div>
                    <div className="contents box-border">
                      <div data-fp-reveal="rise" className="relative w-23 min-[810px]:w-[150px] min-[1200px]:w-[190px] h-10 min-[810px]:h-[66px] min-[1200px]:h-21 box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                        <div className="relative w-full h-full box-border overflow-clip rounded-[100px]">
                          <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[100px]">
                            {f.image && (<img decoding="async" width="900" height="600" src={f.image} alt={f["image-alt"]} className={cn("block w-full h-full box-border aspect-[auto_900_/_600] rounded-[100px] object-cover", s.image)} />)}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[76px] min-[1200px]:text-[88px] leading-[42px] min-[810px]:leading-[76px] min-[1200px]:leading-[88px] tracking-[-0.8px] min-[810px]:tracking-[-1.52px] min-[1200px]:tracking-[-1.76px] box-border m-0", s.body)}>
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["eyebrow-6"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["eyebrow-7"]}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex relative w-full h-min box-border flex-none flex-wrap items-center content-center justify-start min-[810px]:justify-center gap-[10px] min-[810px]:gap-4 min-[1200px]:gap-5">
                    <div className="contents box-border">
                      <div data-fp-reveal="rise" className="relative w-23 min-[810px]:w-[150px] min-[1200px]:w-[190px] h-10 min-[810px]:h-[66px] min-[1200px]:h-21 box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                        <div className="relative w-full h-full box-border overflow-clip rounded-[100px]">
                          <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[100px]">
                            {f["image-2"] && (<img decoding="async" width="900" height="600" src={f["image-2"]} alt={f["image-alt-2"]} className={cn("block w-full h-full box-border aspect-[auto_900_/_600] rounded-[100px] object-cover", s.image)} />)}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-[#b8734c] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[76px] min-[1200px]:text-[88px] leading-[42px] min-[810px]:leading-[76px] min-[1200px]:leading-[88px] tracking-[-0.8px] min-[810px]:tracking-[-1.52px] min-[1200px]:tracking-[-1.76px] box-border m-0", s.body)}>
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["eyebrow-8"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["eyebrow-9"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["eyebrow-10"]}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex relative w-full h-min box-border flex-none flex-wrap items-center content-center justify-start min-[810px]:justify-end gap-[10px] min-[810px]:gap-4 min-[1200px]:gap-5">
                    <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[76px] min-[1200px]:text-[88px] leading-[42px] min-[810px]:leading-[76px] min-[1200px]:leading-[88px] tracking-[-0.8px] min-[810px]:tracking-[-1.52px] min-[1200px]:tracking-[-1.76px] box-border m-0", s.body)}>
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["eyebrow-11"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["eyebrow-12"]}</span>
                      </p>
                    </div>
                    <div className="contents box-border">
                      <div data-fp-reveal="rise" className="relative w-23 min-[810px]:w-[150px] min-[1200px]:w-[190px] h-10 min-[810px]:h-[66px] min-[1200px]:h-21 box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                        <div className="relative w-full h-full box-border overflow-clip rounded-[100px]">
                          <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[100px]">
                            {f["image-3"] && (<img decoding="async" width="900" height="600" src={f["image-3"]} alt={f["image-alt-3"]} className={cn("block w-full h-full box-border aspect-[auto_900_/_600] rounded-[100px] object-cover", s.image)} />)}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[76px] min-[1200px]:text-[88px] leading-[42px] min-[810px]:leading-[76px] min-[1200px]:leading-[88px] tracking-[-0.8px] min-[810px]:tracking-[-1.52px] min-[1200px]:tracking-[-1.76px] box-border m-0", s.body)}>
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["eyebrow-13"]}</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div id="way-bottom" className="flex relative w-full h-min box-border flex-none flex-col min-[1200px]:[flex-direction:revert] items-start content-start justify-start min-[1200px]:justify-between gap-6 min-[810px]:gap-8 min-[1200px]:[gap:revert] p-[32px_0px_0px] min-[810px]:p-[40px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                  <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full min-[1200px]:w-[1px] max-w-130 box-border flex-none min-[1200px]:flex-[1_0_0px] flex-col justify-start">
                    <h2 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[32px] min-[810px]:text-[36px] min-[1200px]:text-[40px] leading-[33.6px] min-[810px]:leading-[36.72px] min-[1200px]:leading-[40.8px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f.heading}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-2"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-3"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-4"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-5"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-6"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-7"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-8"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-5"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-9"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-10"]}</span>
                      {" "}
                      <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-11"]}</span>
                    </h2>
                  </div>
                  <div data-fp-reveal="rise" className="flex relative w-full min-[810px]:w-140 min-[1200px]:w-110 h-min box-border flex-none flex-col items-start content-start justify-start gap-7 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] min-[1200px]:text-[18px] leading-[24px] min-[810px]:leading-[25.5px] min-[1200px]:leading-[27px] box-border m-0", s.body)}>{f.body}</p>
                    </div>
                    <div className="relative box-border flex-none">
                      {f["button-text"] && linkFor(f["button-link"]) && (<a href={linkFor(f["button-link"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-min h-min box-border items-center content-center justify-center gap-[14px] p-[6px_6px_6px_22px] overflow-clip bg-[#121110] rounded-[100px] no-underline", s.button)}>
                        <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[15px] leading-[18px] box-border m-0", s.body)}>{f["button-text"]}</p>
                        </div>
                        <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 bg-[#f7d9c4] rounded-[100px]">
                          <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                            <use href="#1626258588" className="box-border" />
                          </svg>
                        </div>
                      </a>)}
                    </div>
                  </div>
                </div>
              </div>
            </section>
            );
          case "services":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} aria-label="Grooming services" className={cn("flex relative w-full h-min box-border flex-none flex-col items-center content-center justify-start gap-0 px-0 py-22 min-[810px]:p-[110px_0px] min-[1200px]:px-0 min-[1200px]:py-35 z-1 bg-[#121110]", s.section)}>
              <div id="services" className="pointer-events-none absolute -top-18 left-0 w-[1px] h-[1px] box-border flex-none" />
              <div className="flex relative w-full h-min max-w-340 box-border flex-none flex-col items-start content-start justify-start gap-10 min-[810px]:gap-14 min-[1200px]:gap-18 px-5 py-0 min-[810px]:px-8 min-[810px]:py-0">
                <div className="flex relative w-full h-min box-border flex-none flex-col min-[1200px]:[flex-direction:revert] items-start min-[1200px]:items-end content-start min-[1200px]:content-end justify-start min-[1200px]:justify-between gap-6 min-[1200px]:[gap:revert]">
                  <div className="flex relative w-full min-[1200px]:w-190 h-min box-border flex-none flex-col items-start content-start justify-start gap-5">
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
                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                      <h2 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] min-[810px]:text-[64px] min-[1200px]:text-[80px] leading-[44.88px] min-[810px]:leading-[64px] min-[1200px]:leading-[78.4px] tracking-[-1.76px] min-[810px]:tracking-[-2.56px] min-[1200px]:tracking-[-3.2px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f.heading}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-2"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-3"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-4"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-5"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-6"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-7"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-8"]}</span>
                      </h2>
                    </div>
                  </div>
                  <div className="hidden min-[1200px]:contents box-border">
                    <div data-fp-reveal="rise" className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-90 box-border flex-none flex-col justify-start motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f.body}</p>
                    </div>
                  </div>
                  <div className="contents min-[1200px]:hidden box-border">
                    <div data-fp-reveal="rise" className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full min-[810px]:w-120 box-border flex-none flex-col justify-start motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] leading-[24px] min-[810px]:leading-[25.5px] box-border m-0", s.body)}>{f.body}</p>
                    </div>
                  </div>
                </div>
                <div className="flex min-[810px]:grid min-[1200px]:flex relative w-full h-min box-border flex-none flex-col items-start min-[810px]:[align-items:revert] min-[1200px]:items-start content-start min-[810px]:[align-content:revert] min-[1200px]:content-start justify-start min-[810px]:justify-center min-[1200px]:justify-start gap-0 min-[810px]:gap-[0px_32px] min-[1200px]:gap-0 [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)] min-[810px]:grid-cols-[repeat(2,minmax(50px,1fr))] min-[1200px]:[grid-template-columns:revert] min-[810px]:grid-rows-[repeat(1,min-content)] min-[1200px]:[grid-template-rows:revert] min-[810px]:[grid-auto-rows:min-content] min-[1200px]:[grid-auto-rows:revert]">
                  <div className="hidden min-[1200px]:contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      {linkFor(f["button-link"]) && (<a href={linkFor(f["button-link"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-full h-min box-border items-center content-center justify-start gap-8 p-[30px_0px] no-underline [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]", s.button)}>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-14 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.caption}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                          <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[52px] leading-[52px] tracking-[-2.08px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-9"]}</h3>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-85 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-2"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[110px] box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] text-right box-border m-0", s.body)}>{f["caption-2"]}</p>
                        </div>
                        <div className="flex relative w-13 h-13 box-border flex-none items-center content-center justify-center gap-0 rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <svg role="presentation" viewBox="0 0 24 24" className="block relative w-5 box-border flex-none aspect-square overflow-hidden">
                            <use href="#3642559178" className="box-border" />
                          </svg>
                        </div>
                      </a>)}
                    </div>
                  </div>
                  <div className="contents min-[1200px]:hidden box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none min-[810px]:[align-self:start] min-[810px]:[justify-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      {linkFor(f["button-link"]) && (<a href={linkFor(f["button-link"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-3 px-0 py-7 no-underline [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]", s.button)}>
                        <div className="relative w-full h-60 box-border flex-none rounded-[20px]">
                          <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                            {f.image && (<img decoding="async" width="725" height="900" src={f.image} alt={f["image-alt"]} className={cn("block w-full h-full box-border aspect-[auto_725_/_900] rounded-[20px] object-cover", s.image)} />)}
                          </div>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-14 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.caption}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[34px] min-[810px]:text-[44px] leading-[35.7px] min-[810px]:leading-[44px] tracking-[-1.36px] min-[810px]:tracking-[-1.76px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-9"]}</h3>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-2"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] text-left box-border m-0", s.body)}>{f["caption-2"]}</p>
                        </div>
                      </a>)}
                    </div>
                  </div>
                  <div className="hidden min-[1200px]:contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      {linkFor(f["button-link-2"]) && (<a href={linkFor(f["button-link-2"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-full h-min box-border items-center content-center justify-start gap-8 p-[30px_0px] no-underline [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]", s.button)}>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-14 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                          <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[52px] leading-[52px] tracking-[-2.08px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-10"]}</h3>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-85 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-3"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[110px] box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] text-right box-border m-0", s.body)}>{f["caption-4"]}</p>
                        </div>
                        <div className="flex relative w-13 h-13 box-border flex-none items-center content-center justify-center gap-0 rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <svg role="presentation" viewBox="0 0 24 24" className="block relative w-5 box-border flex-none aspect-square overflow-hidden">
                            <use href="#3642559178" className="box-border" />
                          </svg>
                        </div>
                      </a>)}
                    </div>
                  </div>
                  <div className="contents min-[1200px]:hidden box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none min-[810px]:[align-self:start] min-[810px]:[justify-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      {linkFor(f["button-link-2"]) && (<a href={linkFor(f["button-link-2"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-3 px-0 py-7 no-underline [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]", s.button)}>
                        <div className="relative w-full h-60 box-border flex-none rounded-[20px]">
                          <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                            {f["image-2"] && (<img decoding="async" width="725" height="900" src={f["image-2"]} alt={f["image-alt-2"]} className={cn("block w-full h-full box-border aspect-[auto_725_/_900] rounded-[20px] object-cover", s.image)} />)}
                          </div>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-14 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[34px] min-[810px]:text-[44px] leading-[35.7px] min-[810px]:leading-[44px] tracking-[-1.36px] min-[810px]:tracking-[-1.76px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-10"]}</h3>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-3"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] text-left box-border m-0", s.body)}>{f["caption-4"]}</p>
                        </div>
                      </a>)}
                    </div>
                  </div>
                  <div className="hidden min-[1200px]:contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      {linkFor(f["button-link-3"]) && (<a href={linkFor(f["button-link-3"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-full h-min box-border items-center content-center justify-start gap-8 p-[30px_0px] no-underline [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]", s.button)}>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-14 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-5"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                          <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[52px] leading-[52px] tracking-[-2.08px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-11"]}</h3>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-85 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-4"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[110px] box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] text-right box-border m-0", s.body)}>{f["caption-6"]}</p>
                        </div>
                        <div className="flex relative w-13 h-13 box-border flex-none items-center content-center justify-center gap-0 rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <svg role="presentation" viewBox="0 0 24 24" className="block relative w-5 box-border flex-none aspect-square overflow-hidden">
                            <use href="#3642559178" className="box-border" />
                          </svg>
                        </div>
                      </a>)}
                    </div>
                  </div>
                  <div className="contents min-[1200px]:hidden box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none min-[810px]:[align-self:start] min-[810px]:[justify-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      {linkFor(f["button-link-3"]) && (<a href={linkFor(f["button-link-3"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-3 px-0 py-7 no-underline [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]", s.button)}>
                        <div className="relative w-full h-60 box-border flex-none rounded-[20px]">
                          <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                            {f["image-3"] && (<img decoding="async" width="725" height="900" src={f["image-3"]} alt={f["image-alt-3"]} className={cn("block w-full h-full box-border aspect-[auto_725_/_900] rounded-[20px] object-cover", s.image)} />)}
                          </div>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-14 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-5"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[34px] min-[810px]:text-[44px] leading-[35.7px] min-[810px]:leading-[44px] tracking-[-1.36px] min-[810px]:tracking-[-1.76px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-11"]}</h3>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-4"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] text-left box-border m-0", s.body)}>{f["caption-6"]}</p>
                        </div>
                      </a>)}
                    </div>
                  </div>
                  <div className="hidden min-[1200px]:contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      {linkFor(f["button-link-4"]) && (<a href={linkFor(f["button-link-4"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-full h-min box-border items-center content-center justify-start gap-8 p-[30px_0px] no-underline [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]", s.button)}>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-14 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-7"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                          <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[52px] leading-[52px] tracking-[-2.08px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-12"]}</h3>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-85 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-5"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[110px] box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] text-right box-border m-0", s.body)}>{f["caption-8"]}</p>
                        </div>
                        <div className="flex relative w-13 h-13 box-border flex-none items-center content-center justify-center gap-0 rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <svg role="presentation" viewBox="0 0 24 24" className="block relative w-5 box-border flex-none aspect-square overflow-hidden">
                            <use href="#3642559178" className="box-border" />
                          </svg>
                        </div>
                      </a>)}
                    </div>
                  </div>
                  <div className="contents min-[1200px]:hidden box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none min-[810px]:[align-self:start] min-[810px]:[justify-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      {linkFor(f["button-link-4"]) && (<a href={linkFor(f["button-link-4"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-3 px-0 py-7 no-underline [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]", s.button)}>
                        <div className="relative w-full h-60 box-border flex-none rounded-[20px]">
                          <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                            {f["image-4"] && (<img decoding="async" width="725" height="900" src={f["image-4"]} alt={f["image-alt-4"]} className={cn("block w-full h-full box-border aspect-[auto_725_/_900] rounded-[20px] object-cover", s.image)} />)}
                          </div>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-14 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-7"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[34px] min-[810px]:text-[44px] leading-[35.7px] min-[810px]:leading-[44px] tracking-[-1.36px] min-[810px]:tracking-[-1.76px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-12"]}</h3>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-5"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] text-left box-border m-0", s.body)}>{f["caption-8"]}</p>
                        </div>
                      </a>)}
                    </div>
                  </div>
                  <div className="hidden min-[1200px]:contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      {linkFor(f["button-link-5"]) && (<a href={linkFor(f["button-link-5"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-full h-min box-border items-center content-center justify-start gap-8 p-[30px_0px] no-underline [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]", s.button)}>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-14 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-9"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                          <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[52px] leading-[52px] tracking-[-2.08px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-13"]}</h3>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-85 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-6"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[110px] box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] text-right box-border m-0", s.body)}>{f["caption-10"]}</p>
                        </div>
                        <div className="flex relative w-13 h-13 box-border flex-none items-center content-center justify-center gap-0 rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <svg role="presentation" viewBox="0 0 24 24" className="block relative w-5 box-border flex-none aspect-square overflow-hidden">
                            <use href="#3642559178" className="box-border" />
                          </svg>
                        </div>
                      </a>)}
                    </div>
                  </div>
                  <div className="contents min-[1200px]:hidden box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none min-[810px]:[align-self:start] min-[810px]:[justify-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      {linkFor(f["button-link-5"]) && (<a href={linkFor(f["button-link-5"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-3 px-0 py-7 no-underline [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]", s.button)}>
                        <div className="relative w-full h-60 box-border flex-none rounded-[20px]">
                          <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                            {f["image-5"] && (<img decoding="async" width="725" height="900" src={f["image-5"]} alt={f["image-alt-5"]} className={cn("block w-full h-full box-border aspect-[auto_725_/_900] rounded-[20px] object-cover", s.image)} />)}
                          </div>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-14 box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-9"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[34px] min-[810px]:text-[44px] leading-[35.7px] min-[810px]:leading-[44px] tracking-[-1.36px] min-[810px]:tracking-[-1.76px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-13"]}</h3>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["body-6"]}</p>
                        </div>
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] text-left box-border m-0", s.body)}>{f["caption-10"]}</p>
                        </div>
                      </a>)}
                    </div>
                  </div>
                </div>
              </div>
            </section>
            );
          case "coatCare":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} aria-label="Grooming for every coat type" className={cn("flex relative w-full h-min box-border flex-none flex-col items-center content-center justify-start gap-0 p-[88px_0px_64px] min-[810px]:p-[110px_0px_80px] min-[1200px]:p-[140px_0px_100px] z-1 bg-[#f3eee7]", s.section)}>
              <div className="flex relative w-full h-min max-w-340 box-border flex-none flex-col items-start content-start justify-start gap-8 min-[810px]:gap-12 min-[1200px]:gap-16 px-5 py-0 min-[810px]:px-8 min-[810px]:py-0">
                <div className="flex relative w-full h-min box-border flex-none flex-col min-[1200px]:[flex-direction:revert] items-start min-[1200px]:items-end content-start min-[1200px]:content-end justify-start min-[1200px]:justify-between gap-6 min-[1200px]:[gap:revert]">
                  <div className="flex relative w-full min-[1200px]:w-180 h-min box-border flex-none flex-col items-start content-start justify-start gap-5">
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
                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                      <h2 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] min-[810px]:text-[64px] min-[1200px]:text-[80px] leading-[44.88px] min-[810px]:leading-[64px] min-[1200px]:leading-[78.4px] tracking-[-1.76px] min-[810px]:tracking-[-2.56px] min-[1200px]:tracking-[-3.2px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f.heading}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-2"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-3"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-4"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-5"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-6"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-7"]}</span>
                      </h2>
                    </div>
                  </div>
                  <div className="hidden min-[1200px]:contents box-border">
                    <div data-fp-reveal="rise" className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-95 box-border flex-none flex-col justify-start motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f.body}</p>
                    </div>
                  </div>
                  <div className="contents min-[1200px]:hidden box-border">
                    <div data-fp-reveal="rise" className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full min-[810px]:w-120 box-border flex-none flex-col justify-start motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] leading-[24px] min-[810px]:leading-[25.5px] box-border m-0", s.body)}>{f.body}</p>
                    </div>
                  </div>
                </div>
                <div className="flex relative w-full h-min box-border flex-none flex-col min-[1200px]:[flex-direction:revert] items-start content-start justify-start min-[1200px]:justify-between">
                  <div className="hidden min-[1200px]:flex sticky top-[110px] w-125 h-min box-border flex-none flex-col items-start content-start justify-start gap-0">
                    <div className="relative w-full box-border flex-none">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-5">
                        <div className="relative w-full h-150 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[300px_300px_28px_28px]">
                          <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                              {f.image && (<img decoding="async" width="886" height="1100" src={f.image} alt={f["image-alt"]} data-fp-reveal="rise" className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.image)} />)}
                            </div>
                          </div>
                          <div data-fp-reveal="rise" className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                              {f["image-2"] && (<img decoding="async" width="886" height="1100" src={f["image-2"]} alt={f["image-alt-2"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover", s.image)} />)}
                            </div>
                          </div>
                          <div data-fp-reveal="rise" className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                              {f["image-3"] && (<img decoding="async" width="886" height="1100" src={f["image-3"]} alt={f["image-alt-3"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover", s.image)} />)}
                            </div>
                          </div>
                          <div data-fp-reveal="rise" className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                              {f["image-4"] && (<img decoding="async" width="886" height="1100" src={f["image-4"]} alt={f["image-alt-4"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover", s.image)} />)}
                            </div>
                          </div>
                        </div>
                        <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-between">
                          <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.caption}</p>
                          </div>
                          <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-2"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex min-[810px]:grid min-[1200px]:flex relative w-full min-[1200px]:w-140 h-min box-border flex-none flex-col items-start min-[810px]:[align-items:revert] min-[1200px]:items-start content-start min-[810px]:[align-content:revert] min-[1200px]:content-start justify-start min-[810px]:justify-center min-[1200px]:justify-start gap-0 min-[810px]:gap-[0px_32px] min-[1200px]:gap-0 min-[810px]:grid-cols-[repeat(2,minmax(50px,1fr))] min-[1200px]:[grid-template-columns:revert] min-[810px]:grid-rows-[repeat(1,min-content)] min-[1200px]:[grid-template-rows:revert] min-[810px]:[grid-auto-rows:min-content] min-[1200px]:[grid-auto-rows:revert]">
                    <div className="hidden min-[1200px]:contents box-border">
                      <div id="coat-curly" data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                        <div className="flex relative w-full h-min min-h-140 box-border flex-col items-start content-start justify-center gap-5 px-0 py-16 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <h3 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[52px] leading-[52px] tracking-[-2.08px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-8"]}</h3>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["body-2"]}</p>
                            </div>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-2">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["body-3"]}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["body-4"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="contents min-[1200px]:hidden box-border">
                      <div id="coat-curly" data-fp-reveal="rise" className="relative w-full box-border flex-none min-[810px]:[align-self:start] min-[810px]:[justify-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-5 px-0 py-10 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                          <div className="relative w-full h-100 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[200px_200px_24px_24px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                              <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                {f.image && (<img decoding="async" width="886" height="1100" src={f.image} alt={f["image-alt"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover", s.image)} />)}
                              </div>
                            </div>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <h3 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[34px] min-[810px]:text-[44px] leading-[35.7px] min-[810px]:leading-[44px] tracking-[-1.36px] min-[810px]:tracking-[-1.76px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-8"]}</h3>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] leading-[24px] min-[810px]:leading-[25.5px] box-border m-0", s.body)}>{f["body-2"]}</p>
                            </div>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-2">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["body-3"]}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["body-4"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="hidden min-[1200px]:contents box-border">
                      <div id="coat-double" data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                        <div className="flex relative w-full h-min min-h-140 box-border flex-col items-start content-start justify-center gap-5 px-0 py-16 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-4"]}</p>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <h3 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[52px] leading-[52px] tracking-[-2.08px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-9"]}</h3>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["body-5"]}</p>
                            </div>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-2">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["body-6"]}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["body-7"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="contents min-[1200px]:hidden box-border">
                      <div id="coat-double" data-fp-reveal="rise" className="relative w-full box-border flex-none min-[810px]:[align-self:start] min-[810px]:[justify-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-5 px-0 py-10 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                          <div className="relative w-full h-100 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[200px_200px_24px_24px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                              <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                {f["image-2"] && (<img decoding="async" width="886" height="1100" src={f["image-2"]} alt={f["image-alt-2"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover", s.image)} />)}
                              </div>
                            </div>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-4"]}</p>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <h3 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[34px] min-[810px]:text-[44px] leading-[35.7px] min-[810px]:leading-[44px] tracking-[-1.36px] min-[810px]:tracking-[-1.76px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-9"]}</h3>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] leading-[24px] min-[810px]:leading-[25.5px] box-border m-0", s.body)}>{f["body-5"]}</p>
                            </div>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-2">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["body-6"]}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["body-7"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="hidden min-[1200px]:contents box-border">
                      <div id="coat-silky" data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                        <div className="flex relative w-full h-min min-h-140 box-border flex-col items-start content-start justify-center gap-5 px-0 py-16 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-5"]}</p>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <h3 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[52px] leading-[52px] tracking-[-2.08px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-10"]}</h3>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["body-8"]}</p>
                            </div>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-2">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["body-9"]}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["body-10"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="contents min-[1200px]:hidden box-border">
                      <div id="coat-silky" data-fp-reveal="rise" className="relative w-full box-border flex-none min-[810px]:[align-self:start] min-[810px]:[justify-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-5 px-0 py-10 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                          <div className="relative w-full h-100 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[200px_200px_24px_24px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                              <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                {f["image-3"] && (<img decoding="async" width="886" height="1100" src={f["image-3"]} alt={f["image-alt-3"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover", s.image)} />)}
                              </div>
                            </div>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-5"]}</p>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <h3 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[34px] min-[810px]:text-[44px] leading-[35.7px] min-[810px]:leading-[44px] tracking-[-1.36px] min-[810px]:tracking-[-1.76px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-10"]}</h3>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] leading-[24px] min-[810px]:leading-[25.5px] box-border m-0", s.body)}>{f["body-8"]}</p>
                            </div>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-2">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["body-9"]}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["body-10"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="hidden min-[1200px]:contents box-border">
                      <div id="coat-short" data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                        <div className="flex relative w-full h-min min-h-140 box-border flex-col items-start content-start justify-center gap-5 px-0 py-16 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-6"]}</p>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <h3 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[52px] leading-[52px] tracking-[-2.08px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-11"]}</h3>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["body-11"]}</p>
                            </div>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-2">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["body-12"]}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["body-13"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="contents min-[1200px]:hidden box-border">
                      <div id="coat-short" data-fp-reveal="rise" className="relative w-full box-border flex-none min-[810px]:[align-self:start] min-[810px]:[justify-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-5 px-0 py-10 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                          <div className="relative w-full h-100 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[200px_200px_24px_24px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                              <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                {f["image-4"] && (<img decoding="async" width="886" height="1100" src={f["image-4"]} alt={f["image-alt-4"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover", s.image)} />)}
                              </div>
                            </div>
                          </div>
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-6"]}</p>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <h3 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[34px] min-[810px]:text-[44px] leading-[35.7px] min-[810px]:leading-[44px] tracking-[-1.36px] min-[810px]:tracking-[-1.76px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>{f["heading-11"]}</h3>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] leading-[24px] min-[810px]:leading-[25.5px] box-border m-0", s.body)}>{f["body-11"]}</p>
                            </div>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-2">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["body-12"]}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["body-13"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            );
          case "howItWorks":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} aria-label="How a grooming visit works" className={cn("flex relative w-full h-min box-border flex-none flex-col items-center content-center justify-start gap-0 p-[88px_0px_100px] min-[810px]:p-[110px_0px_120px] min-[1200px]:p-[140px_0px_160px] z-1 bg-[#121110]", s.section)}>
              <div className="flex relative w-full h-min max-w-340 box-border flex-none flex-col items-start content-start justify-start gap-10 min-[810px]:gap-14 min-[1200px]:gap-18 px-5 py-0 min-[810px]:px-8 min-[810px]:py-0">
                <div className="flex relative w-full h-min box-border flex-none flex-col min-[1200px]:[flex-direction:revert] items-start min-[1200px]:items-end content-start min-[1200px]:content-end justify-start min-[1200px]:justify-between gap-6 min-[1200px]:[gap:revert]">
                  <div className="flex relative w-full min-[1200px]:w-190 h-min box-border flex-none flex-col items-start content-start justify-start gap-5">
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
                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                      <h2 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] min-[810px]:text-[64px] min-[1200px]:text-[80px] leading-[44.88px] min-[810px]:leading-[64px] min-[1200px]:leading-[78.4px] tracking-[-1.76px] min-[810px]:tracking-[-2.56px] min-[1200px]:tracking-[-3.2px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f.heading}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-2"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-3"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-4"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-5"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-6"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-7"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-8"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-9"]}</span>
                      </h2>
                    </div>
                  </div>
                  <div className="hidden min-[1200px]:contents box-border">
                    <div data-fp-reveal="rise" className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-90 box-border flex-none flex-col justify-start motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f.body}</p>
                    </div>
                  </div>
                  <div className="contents min-[1200px]:hidden box-border">
                    <div data-fp-reveal="rise" className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full min-[810px]:w-120 box-border flex-none flex-col justify-start motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] leading-[24px] min-[810px]:leading-[25.5px] box-border m-0", s.body)}>{f.body}</p>
                    </div>
                  </div>
                </div>
                <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-6 min-[810px]:gap-8 min-[1200px]:gap-10">
                  <div className="hidden min-[810px]:contents box-border">
                    <div className="sticky top-25 min-[1200px]:top-[110px] w-full box-border flex-none min-[1200px]:h-115">
                      <div className="hidden min-[1200px]:contents box-border">
                        <div className="flex relative w-full h-full box-border items-center content-center justify-start gap-12 p-10 overflow-clip bg-[#1e1b19] rounded-[28px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div className="flex relative w-[1px] h-full box-border flex-[1_0_0px] flex-col items-start content-start justify-between">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[112px] leading-[100.8px] tracking-[-2.24px] box-border m-0", s.body)}>{f.caption}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <h3 dir="auto" data-fp-reveal="rise" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[52px] leading-[52px] tracking-[-2.08px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.heading)}>{f["heading-10"]}</h3>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" data-fp-reveal="rise" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.body)}>{f["body-2"]}</p>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-2"]}</p>
                              </div>
                            </div>
                          </div>
                          <div className="relative w-145 h-full box-border flex-none rounded-[20px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                              {f.image && (<img decoding="async" width="1200" height="896" src={f.image} alt={f["image-alt"]} data-fp-reveal="rise" className={cn("block w-full h-full box-border aspect-[auto_1200_/_896] rounded-[20px] object-cover motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.image)} />)}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="contents min-[1200px]:hidden box-border">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-6 p-6 overflow-clip bg-[#1e1b19] rounded-[28px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[88px] leading-[79.2px] tracking-[-1.76px] box-border m-0", s.body)}>{f.caption}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <h3 dir="auto" data-fp-reveal="rise" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] leading-[44px] tracking-[-1.76px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.heading)}>{f["heading-10"]}</h3>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" data-fp-reveal="rise" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[17px] leading-[25.5px] box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.body)}>{f["body-2"]}</p>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-2"]}</p>
                              </div>
                            </div>
                          </div>
                          <div className="relative w-full h-60 box-border flex-none rounded-[20px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                              {f.image && (<img decoding="async" width="1200" height="896" src={f.image} alt={f["image-alt"]} data-fp-reveal="rise" className={cn("block w-full h-full box-border aspect-[auto_1200_/_896] rounded-[20px] object-cover motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.image)} />)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="contents min-[810px]:hidden box-border">
                    <div className="sticky top-21 w-full box-border flex-none">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-6 p-6 overflow-clip bg-[#1e1b19] rounded-[28px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                        <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-7">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[64px] leading-[57.6px] tracking-[-1.28px] box-border m-0", s.body)}>{f.caption}</p>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <h3 dir="auto" data-fp-reveal="rise" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[34px] leading-[35.7px] tracking-[-1.36px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.heading)}>{f["heading-10"]}</h3>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" data-fp-reveal="rise" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24px] box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.body)}>{f["body-2"]}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-2"]}</p>
                            </div>
                          </div>
                        </div>
                        <div className="relative w-full h-60 box-border flex-none rounded-[20px]">
                          <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                            {f.image && (<img decoding="async" width="1200" height="896" src={f.image} alt={f["image-alt"]} data-fp-reveal="rise" className={cn("block w-full h-full box-border aspect-[auto_1200_/_896] rounded-[20px] object-cover motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.image)} />)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="hidden min-[810px]:contents box-border">
                    <div className="sticky top-31 min-[1200px]:top-[138px] w-full box-border flex-none min-[1200px]:h-115">
                      <div className="hidden min-[1200px]:contents box-border">
                        <div className="flex relative w-full h-full box-border items-center content-center justify-start gap-12 p-10 overflow-clip bg-[#1e1b19] rounded-[28px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div className="flex relative w-[1px] h-full box-border flex-[1_0_0px] flex-col items-start content-start justify-between">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[112px] leading-[100.8px] tracking-[-2.24px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <h3 dir="auto" data-fp-reveal="rise" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[52px] leading-[52px] tracking-[-2.08px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.heading)}>{f["heading-11"]}</h3>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" data-fp-reveal="rise" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.body)}>{f["body-3"]}</p>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-4"]}</p>
                              </div>
                            </div>
                          </div>
                          <div className="relative w-145 h-full box-border flex-none rounded-[20px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                              {f["image-2"] && (<img decoding="async" width="1200" height="896" src={f["image-2"]} alt={f["image-alt-2"]} data-fp-reveal="rise" className={cn("block w-full h-full box-border aspect-[auto_1200_/_896] rounded-[20px] object-cover motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.image)} />)}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="contents min-[1200px]:hidden box-border">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-6 p-6 overflow-clip bg-[#1e1b19] rounded-[28px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[88px] leading-[79.2px] tracking-[-1.76px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <h3 dir="auto" data-fp-reveal="rise" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] leading-[44px] tracking-[-1.76px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.heading)}>{f["heading-11"]}</h3>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" data-fp-reveal="rise" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[17px] leading-[25.5px] box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.body)}>{f["body-3"]}</p>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-4"]}</p>
                              </div>
                            </div>
                          </div>
                          <div className="relative w-full h-60 box-border flex-none rounded-[20px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                              {f["image-2"] && (<img decoding="async" width="1200" height="896" src={f["image-2"]} alt={f["image-alt-2"]} data-fp-reveal="rise" className={cn("block w-full h-full box-border aspect-[auto_1200_/_896] rounded-[20px] object-cover motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.image)} />)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="contents min-[810px]:hidden box-border">
                    <div className="sticky top-25 w-full box-border flex-none">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-6 p-6 overflow-clip bg-[#1e1b19] rounded-[28px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                        <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-7">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[64px] leading-[57.6px] tracking-[-1.28px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <h3 dir="auto" data-fp-reveal="rise" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[34px] leading-[35.7px] tracking-[-1.36px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.heading)}>{f["heading-11"]}</h3>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" data-fp-reveal="rise" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24px] box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.body)}>{f["body-3"]}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-4"]}</p>
                            </div>
                          </div>
                        </div>
                        <div className="relative w-full h-60 box-border flex-none rounded-[20px]">
                          <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                            {f["image-2"] && (<img decoding="async" width="1200" height="896" src={f["image-2"]} alt={f["image-alt-2"]} data-fp-reveal="rise" className={cn("block w-full h-full box-border aspect-[auto_1200_/_896] rounded-[20px] object-cover motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.image)} />)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="hidden min-[810px]:contents box-border">
                    <div className="sticky top-37 min-[1200px]:top-[166px] w-full box-border flex-none min-[1200px]:h-115">
                      <div className="hidden min-[1200px]:contents box-border">
                        <div className="flex relative w-full h-full box-border items-center content-center justify-start gap-12 p-10 overflow-clip bg-[#1e1b19] rounded-[28px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div className="flex relative w-[1px] h-full box-border flex-[1_0_0px] flex-col items-start content-start justify-between">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[112px] leading-[100.8px] tracking-[-2.24px] box-border m-0", s.body)}>{f["caption-5"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <h3 dir="auto" data-fp-reveal="rise" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[52px] leading-[52px] tracking-[-2.08px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.heading)}>{f["heading-12"]}</h3>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" data-fp-reveal="rise" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.body)}>{f["body-4"]}</p>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-6"]}</p>
                              </div>
                            </div>
                          </div>
                          <div className="relative w-145 h-full box-border flex-none rounded-[20px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                              {f["image-3"] && (<img decoding="async" width="1200" height="896" src={f["image-3"]} alt={f["image-alt-3"]} data-fp-reveal="rise" className={cn("block w-full h-full box-border aspect-[auto_1200_/_896] rounded-[20px] object-cover motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.image)} />)}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="contents min-[1200px]:hidden box-border">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-6 p-6 overflow-clip bg-[#1e1b19] rounded-[28px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[88px] leading-[79.2px] tracking-[-1.76px] box-border m-0", s.body)}>{f["caption-5"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <h3 dir="auto" data-fp-reveal="rise" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] leading-[44px] tracking-[-1.76px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.heading)}>{f["heading-12"]}</h3>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" data-fp-reveal="rise" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[17px] leading-[25.5px] box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.body)}>{f["body-4"]}</p>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-6"]}</p>
                              </div>
                            </div>
                          </div>
                          <div className="relative w-full h-60 box-border flex-none rounded-[20px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                              {f["image-3"] && (<img decoding="async" width="1200" height="896" src={f["image-3"]} alt={f["image-alt-3"]} data-fp-reveal="rise" className={cn("block w-full h-full box-border aspect-[auto_1200_/_896] rounded-[20px] object-cover motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.image)} />)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="contents min-[810px]:hidden box-border">
                    <div className="sticky top-29 w-full box-border flex-none">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-6 p-6 overflow-clip bg-[#1e1b19] rounded-[28px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                        <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-7">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[64px] leading-[57.6px] tracking-[-1.28px] box-border m-0", s.body)}>{f["caption-5"]}</p>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <h3 dir="auto" data-fp-reveal="rise" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[34px] leading-[35.7px] tracking-[-1.36px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.heading)}>{f["heading-12"]}</h3>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" data-fp-reveal="rise" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24px] box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.body)}>{f["body-4"]}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-6"]}</p>
                            </div>
                          </div>
                        </div>
                        <div className="relative w-full h-60 box-border flex-none rounded-[20px]">
                          <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                            {f["image-3"] && (<img decoding="async" width="1200" height="896" src={f["image-3"]} alt={f["image-alt-3"]} data-fp-reveal="rise" className={cn("block w-full h-full box-border aspect-[auto_1200_/_896] rounded-[20px] object-cover motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.image)} />)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="hidden min-[810px]:contents box-border">
                    <div className="sticky top-43 min-[1200px]:top-[194px] w-full box-border flex-none min-[1200px]:h-115">
                      <div className="hidden min-[1200px]:contents box-border">
                        <div className="flex relative w-full h-full box-border items-center content-center justify-start gap-12 p-10 overflow-clip bg-[#1e1b19] rounded-[28px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div className="flex relative w-[1px] h-full box-border flex-[1_0_0px] flex-col items-start content-start justify-between">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[112px] leading-[100.8px] tracking-[-2.24px] box-border m-0", s.body)}>{f["caption-7"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <h3 dir="auto" data-fp-reveal="rise" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[52px] leading-[52px] tracking-[-2.08px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.heading)}>{f["heading-13"]}</h3>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" data-fp-reveal="rise" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.body)}>{f["body-5"]}</p>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-8"]}</p>
                              </div>
                            </div>
                          </div>
                          <div className="relative w-145 h-full box-border flex-none rounded-[20px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                              {f["image-4"] && (<img decoding="async" width="1376" height="768" src={f["image-4"]} alt={f["image-alt-4"]} data-fp-reveal="rise" className={cn("block w-full h-full box-border aspect-[auto_1376_/_768] rounded-[20px] object-cover motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.image)} />)}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="contents min-[1200px]:hidden box-border">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-6 p-6 overflow-clip bg-[#1e1b19] rounded-[28px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[88px] leading-[79.2px] tracking-[-1.76px] box-border m-0", s.body)}>{f["caption-7"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <h3 dir="auto" data-fp-reveal="rise" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] leading-[44px] tracking-[-1.76px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.heading)}>{f["heading-13"]}</h3>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" data-fp-reveal="rise" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[17px] leading-[25.5px] box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.body)}>{f["body-5"]}</p>
                              </div>
                              <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-8"]}</p>
                              </div>
                            </div>
                          </div>
                          <div className="relative w-full h-60 box-border flex-none rounded-[20px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                              {f["image-4"] && (<img decoding="async" width="1376" height="768" src={f["image-4"]} alt={f["image-alt-4"]} data-fp-reveal="rise" className={cn("block w-full h-full box-border aspect-[auto_1376_/_768] rounded-[20px] object-cover motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.image)} />)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="contents min-[810px]:hidden box-border">
                    <div className="sticky top-33 w-full box-border flex-none">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-6 p-6 overflow-clip bg-[#1e1b19] rounded-[28px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                        <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-7">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[64px] leading-[57.6px] tracking-[-1.28px] box-border m-0", s.body)}>{f["caption-7"]}</p>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <h3 dir="auto" data-fp-reveal="rise" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[34px] leading-[35.7px] tracking-[-1.36px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.heading)}>{f["heading-13"]}</h3>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" data-fp-reveal="rise" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24px] box-border m-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.body)}>{f["body-5"]}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-8"]}</p>
                            </div>
                          </div>
                        </div>
                        <div className="relative w-full h-60 box-border flex-none rounded-[20px]">
                          <div className="absolute top-0 right-0 bottom-0 left-0 box-border rounded-[20px]">
                            {f["image-4"] && (<img decoding="async" width="1376" height="768" src={f["image-4"]} alt={f["image-alt-4"]} data-fp-reveal="rise" className={cn("block w-full h-full box-border aspect-[auto_1376_/_768] rounded-[20px] object-cover motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]", s.image)} />)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            );
          case "beforeAndAfter":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} aria-label="Before and after grooming" className={cn("flex relative w-full h-min box-border flex-none flex-col items-center content-center justify-start gap-0 px-0 py-22 min-[810px]:p-[110px_0px] min-[1200px]:px-0 min-[1200px]:py-35 z-1 bg-[#f3eee7]", s.section)}>
              <div className="flex relative w-full h-min max-w-340 box-border flex-none flex-col items-start content-start justify-start gap-10 min-[810px]:gap-12 min-[1200px]:gap-16 px-5 py-0 min-[810px]:px-8 min-[810px]:py-0">
                <div className="flex relative w-full h-min box-border flex-none flex-col min-[1200px]:[flex-direction:revert] items-start min-[1200px]:items-end content-start min-[1200px]:content-end justify-start min-[1200px]:justify-between gap-6 min-[1200px]:[gap:revert]">
                  <div className="flex relative w-full min-[1200px]:w-220 h-min box-border flex-none flex-col items-start content-start justify-start gap-5">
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
                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                      <h2 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] min-[810px]:text-[64px] min-[1200px]:text-[80px] leading-[44.88px] min-[810px]:leading-[64px] min-[1200px]:leading-[78.4px] tracking-[-1.76px] min-[810px]:tracking-[-2.56px] min-[1200px]:tracking-[-3.2px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f.heading}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-2"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-3"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-4"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-5"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-6"]}</span>
                      </h2>
                    </div>
                  </div>
                  <div className="hidden min-[1200px]:contents box-border">
                    <div data-fp-reveal="rise" className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-85 box-border flex-none flex-col justify-start motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f.body}</p>
                    </div>
                  </div>
                  <div className="contents min-[1200px]:hidden box-border">
                    <div data-fp-reveal="rise" className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full min-[810px]:w-120 box-border flex-none flex-col justify-start motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] leading-[24px] min-[810px]:leading-[25.5px] box-border m-0", s.body)}>{f.body}</p>
                    </div>
                  </div>
                </div>
                <div className="flex min-[810px]:grid relative w-full h-min box-border flex-none flex-col min-[810px]:[flex-direction:revert] items-start min-[810px]:[align-items:revert] content-start min-[810px]:[align-content:revert] justify-start min-[810px]:justify-center gap-10 min-[810px]:gap-5 min-[1200px]:gap-8 grid-cols-[repeat(3,minmax(50px,1fr))] grid-rows-[repeat(1,min-content)] [grid-auto-rows:min-content]">
                  <div className="contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none [justify-self:start] min-[810px]:[align-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-4">
                        <div className="contents box-border">
                          <div className="relative w-full box-border flex-none gap-0 aspect-[0.8_/_1] overflow-clip bg-[#f7d9c4] rounded-[24px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                              <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                {f.image && (<img decoding="async" width="682" height="768" src={f.image} alt={f["image-alt"]} className={cn("block w-full h-full box-border aspect-[auto_682_/_768] object-cover", s.image)} />)}
                              </div>
                            </div>
                            <div className="whitespace-pre flex absolute right-4 bottom-4 box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>
                                <mark className="box-border p-[6px_12px] bg-[#f7d9c4] rounded-[100px]">{f.caption}</mark>
                              </p>
                            </div>
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                              <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none overflow-clip">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-2"] && (<img decoding="async" width="682" height="768" src={f["image-2"]} alt={f["image-alt-2"]} className={cn("block w-full h-full box-border aspect-[auto_682_/_768] object-cover", s.image)} />)}
                                  </div>
                                  <div className="whitespace-pre flex absolute bottom-4 left-4 box-border flex-none flex-col justify-start">
                                    <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>
                                      <mark className="box-border p-[6px_12px] bg-white rounded-[100px]">{f["caption-2"]}</mark>
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="absolute top-0 right-0 bottom-0 w-[3px] box-border flex-none bg-white" />
                              <div className="flex absolute top-60 right-[-22px] w-[46px] h-[46px] box-border flex-none items-center content-center justify-center gap-0 bg-white rounded-[100px]">
                                <svg role="presentation" viewBox="0 0 24 24" className="block relative w-5 box-border flex-none aspect-square overflow-hidden">
                                  <use href="#841951637" className="box-border" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-1">
                          <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                          </div>
                          <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-4"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none [justify-self:start] min-[810px]:[align-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-4">
                        <div className="contents box-border">
                          <div className="relative w-full box-border flex-none gap-0 aspect-[0.8_/_1] overflow-clip bg-[#f7d9c4] rounded-[24px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                              <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                {f["image-3"] && (<img decoding="async" width="682" height="768" src={f["image-3"]} alt={f["image-alt-3"]} className={cn("block w-full h-full box-border aspect-[auto_682_/_768] object-cover", s.image)} />)}
                              </div>
                            </div>
                            <div className="whitespace-pre flex absolute right-4 bottom-4 box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>
                                <mark className="box-border p-[6px_12px] bg-[#f7d9c4] rounded-[100px]">{f.caption}</mark>
                              </p>
                            </div>
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                              <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none overflow-clip">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-4"] && (<img decoding="async" width="682" height="768" src={f["image-4"]} alt={f["image-alt-4"]} className={cn("block w-full h-full box-border aspect-[auto_682_/_768] object-cover", s.image)} />)}
                                  </div>
                                  <div className="whitespace-pre flex absolute bottom-4 left-4 box-border flex-none flex-col justify-start">
                                    <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>
                                      <mark className="box-border p-[6px_12px] bg-white rounded-[100px]">{f["caption-2"]}</mark>
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="absolute top-0 right-0 bottom-0 w-[3px] box-border flex-none bg-white" />
                              <div className="flex absolute top-60 right-[-22px] w-[46px] h-[46px] box-border flex-none items-center content-center justify-center gap-0 bg-white rounded-[100px]">
                                <svg role="presentation" viewBox="0 0 24 24" className="block relative w-5 box-border flex-none aspect-square overflow-hidden">
                                  <use href="#841951637" className="box-border" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-1">
                          <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-5"]}</p>
                          </div>
                          <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-6"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="contents box-border">
                    <div data-fp-reveal="rise" className="relative w-full box-border flex-none [justify-self:start] min-[810px]:[align-self:start] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-4">
                        <div className="contents box-border">
                          <div className="relative w-full box-border flex-none gap-0 aspect-[0.8_/_1] overflow-clip bg-[#f7d9c4] rounded-[24px]">
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                              <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                {f["image-5"] && (<img decoding="async" width="682" height="768" src={f["image-5"]} alt={f["image-alt-5"]} className={cn("block w-full h-full box-border aspect-[auto_682_/_768] object-cover", s.image)} />)}
                              </div>
                            </div>
                            <div className="whitespace-pre flex absolute right-4 bottom-4 box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>
                                <mark className="box-border p-[6px_12px] bg-[#f7d9c4] rounded-[100px]">{f.caption}</mark>
                              </p>
                            </div>
                            <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                              <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none overflow-clip">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-6"] && (<img decoding="async" width="682" height="768" src={f["image-6"]} alt={f["image-alt-6"]} className={cn("block w-full h-full box-border aspect-[auto_682_/_768] object-cover", s.image)} />)}
                                  </div>
                                  <div className="whitespace-pre flex absolute bottom-4 left-4 box-border flex-none flex-col justify-start">
                                    <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>
                                      <mark className="box-border p-[6px_12px] bg-white rounded-[100px]">{f["caption-2"]}</mark>
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="absolute top-0 right-0 bottom-0 w-[3px] box-border flex-none bg-white" />
                              <div className="flex absolute top-60 right-[-22px] w-[46px] h-[46px] box-border flex-none items-center content-center justify-center gap-0 bg-white rounded-[100px]">
                                <svg role="presentation" viewBox="0 0 24 24" className="block relative w-5 box-border flex-none aspect-square overflow-hidden">
                                  <use href="#841951637" className="box-border" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-1">
                          <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-7"]}</p>
                          </div>
                          <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-4"]}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            );
          case "pricing":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} aria-label="Grooming prices" className={cn("flex relative w-full h-min box-border flex-none flex-col items-center content-center justify-start gap-0 px-0 py-22 min-[810px]:p-[110px_0px] min-[1200px]:px-0 min-[1200px]:py-35 z-1 bg-[#121110]", s.section)}>
              <div id="pricing" className="pointer-events-none absolute -top-18 left-0 w-[1px] h-[1px] box-border flex-none" />
              <div className="flex relative w-full h-min max-w-340 box-border flex-none flex-col items-start content-start justify-start gap-9 min-[810px]:gap-12 min-[1200px]:gap-14 px-5 py-0 min-[810px]:px-8 min-[810px]:py-0">
                <div className="flex relative w-full h-min box-border flex-none flex-col min-[1200px]:[flex-direction:revert] items-start min-[1200px]:items-end content-start min-[1200px]:content-end justify-start min-[1200px]:justify-between gap-6 min-[1200px]:[gap:revert]">
                  <div className="flex relative w-[245px] min-[810px]:w-full min-[1200px]:w-220 h-min box-border flex-none flex-col items-start content-start justify-start gap-5">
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
                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                      <h2 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] min-[810px]:text-[64px] min-[1200px]:text-[80px] leading-[44.88px] min-[810px]:leading-[64px] min-[1200px]:leading-[78.4px] tracking-[-1.76px] min-[810px]:tracking-[-2.56px] min-[1200px]:tracking-[-3.2px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f.heading}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-2"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-3"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-4"]}</span>
                      </h2>
                    </div>
                  </div>
                  <div data-fp-reveal="rise" className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full min-[810px]:w-120 min-[1200px]:w-85 box-border flex-none flex-col justify-start motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                    <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] min-[1200px]:text-[18px] leading-[24px] min-[810px]:leading-[25.5px] min-[1200px]:leading-[27px] box-border m-0", s.body)}>{f.body}</p>
                  </div>
                </div>
                <div className="contents box-border">
                  <div data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                    <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-8">
                      <div aria-label="Choose your pet size" className="flex relative w-full h-min box-border flex-none flex-wrap items-center content-center justify-start gap-[10px]">
                        <div className="relative box-border flex-none">
                          <button data-reset="button" tabIndex={0} className={cn("font-[family-name:sans-serif] text-[12px] cursor-pointer flex relative w-min h-min items-center content-center justify-start gap-0 p-[13px_22px] bg-[#f7d9c4] [background-position:0px_0px] rounded-[100px] [border-width:1px] [border-style:solid] [border-color:#f7d9c4]", s.button)}>
                            <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] text-start box-border m-0", s.body)}>{f["button-text"]}</p>
                            </div>
                          </button>
                        </div>
                        <div className="relative box-border flex-none">
                          <button data-reset="button" tabIndex={0} className={cn("font-[family-name:sans-serif] text-[12px] cursor-pointer flex relative w-min h-min items-center content-center justify-start gap-0 p-[13px_22px] bg-transparent [background-position:0px_0px] rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]", s.button)}>
                            <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] text-start box-border m-0", s.body)}>{f["button-text-2"]}</p>
                            </div>
                          </button>
                        </div>
                        <div className="relative box-border flex-none">
                          <button data-reset="button" tabIndex={0} className={cn("font-[family-name:sans-serif] text-[12px] cursor-pointer flex relative w-min h-min items-center content-center justify-start gap-0 p-[13px_22px] bg-transparent [background-position:0px_0px] rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]", s.button)}>
                            <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] text-start box-border m-0", s.body)}>{f["button-text-3"]}</p>
                            </div>
                          </button>
                        </div>
                        <div className="relative box-border flex-none">
                          <button data-reset="button" tabIndex={0} className={cn("font-[family-name:sans-serif] text-[12px] cursor-pointer flex relative w-min h-min items-center content-center justify-start gap-0 p-[13px_22px] bg-transparent [background-position:0px_0px] rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]", s.button)}>
                            <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] text-start box-border m-0", s.body)}>{f["button-text-4"]}</p>
                            </div>
                          </button>
                        </div>
                      </div>
                      <div className="contents box-border">
                        <div data-hide-scrollbars="true" className="flex relative w-full h-min box-border flex-none items-start content-start justify-start gap-6 overflow-auto">
                          <div className="relative w-[1px] min-w-80 box-border flex-[1_0_0px]">
                            <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-7 p-9 bg-[#1e1b19] rounded-[28px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                              <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                                <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-between">
                                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                                    <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[30px] min-[810px]:text-[32px] min-[1200px]:text-[34px] leading-[31.5px] min-[810px]:leading-[33.6px] min-[1200px]:leading-[35.7px] tracking-[-1.2px] min-[810px]:tracking-[-1.28px] min-[1200px]:tracking-[-1.36px] whitespace-pre box-border m-0", s.heading)}>{f["heading-5"]}</h3>
                                  </div>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f.caption}</p>
                                </div>
                              </div>
                              <div className="flex relative w-full h-min box-border flex-none items-end content-end justify-start gap-[10px] p-[0px_0px_24px] [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                                <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] min-[1200px]:text-[48px] leading-[40px] min-[810px]:leading-[44px] min-[1200px]:leading-[48px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] min-[1200px]:tracking-[-0.96px] box-border m-0", s.body)}>{f["caption-2"]}</p>
                                </div>
                                <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                                </div>
                              </div>
                              <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                                <div className="relative w-full box-border flex-none">
                                  <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-3">
                                    <div className="flex relative w-[22px] h-[22px] box-border flex-none items-center content-center justify-center gap-0 bg-[#f7d9c4] rounded-[100px]">
                                      <svg role="presentation" viewBox="0 0 24 24" className="block relative w-3 box-border flex-none aspect-square overflow-hidden">
                                        <use href="#4119102008" className="box-border" />
                                      </svg>
                                    </div>
                                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                                      <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-4"]}</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="relative w-full box-border flex-none">
                                  <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-3">
                                    <div className="flex relative w-[22px] h-[22px] box-border flex-none items-center content-center justify-center gap-0 bg-[#f7d9c4] rounded-[100px]">
                                      <svg role="presentation" viewBox="0 0 24 24" className="block relative w-3 box-border flex-none aspect-square overflow-hidden">
                                        <use href="#4119102008" className="box-border" />
                                      </svg>
                                    </div>
                                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                                      <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-5"]}</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="relative w-full box-border flex-none">
                                  <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-3">
                                    <div className="flex relative w-[22px] h-[22px] box-border flex-none items-center content-center justify-center gap-0 bg-[#f7d9c4] rounded-[100px]">
                                      <svg role="presentation" viewBox="0 0 24 24" className="block relative w-3 box-border flex-none aspect-square overflow-hidden">
                                        <use href="#4119102008" className="box-border" />
                                      </svg>
                                    </div>
                                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                                      <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-6"]}</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="relative w-full box-border flex-none">
                                  <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-3">
                                    <div className="flex relative w-[22px] h-[22px] box-border flex-none items-center content-center justify-center gap-0 bg-[#f7d9c4] rounded-[100px]">
                                      <svg role="presentation" viewBox="0 0 24 24" className="block relative w-3 box-border flex-none aspect-square overflow-hidden">
                                        <use href="#4119102008" className="box-border" />
                                      </svg>
                                    </div>
                                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                                      <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-7"]}</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="relative w-full max-w-100 box-border flex-none">
                                {f["button-text-5"] && linkFor(f["button-link-5"]) && (<a href={linkFor(f["button-link-5"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-full h-min max-w-full box-border items-center content-center justify-center gap-[14px] p-[6px_6px_6px_22px] overflow-clip bg-white rounded-[100px] no-underline", s.button)}>
                                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                                    <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[15px] leading-[18px] box-border m-0", s.body)}>{f["button-text-5"]}</p>
                                  </div>
                                  <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 bg-[#121110] rounded-[100px]">
                                    <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                                      <use href="#1626258588" className="box-border" />
                                    </svg>
                                  </div>
                                </a>)}
                              </div>
                            </div>
                          </div>
                          <div className="relative w-[1px] min-w-80 box-border flex-[1_0_0px]">
                            <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-7 p-9 bg-[#f7d9c4] rounded-[28px] [border-width:1px] [border-style:solid] [border-color:#f7d9c4]">
                              <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                                <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-between">
                                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                                    <h3 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[30px] min-[810px]:text-[32px] min-[1200px]:text-[34px] leading-[31.5px] min-[810px]:leading-[33.6px] min-[1200px]:leading-[35.7px] tracking-[-1.2px] min-[810px]:tracking-[-1.28px] min-[1200px]:tracking-[-1.36px] whitespace-pre box-border m-0", s.heading)}>{f["heading-6"]}</h3>
                                  </div>
                                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                                    <p dir="auto" className={cn("text-[#f7d9c4] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>
                                      <mark className="box-border p-[6px_12px] bg-[#121110] rounded-[100px]">{f["caption-8"]}</mark>
                                    </p>
                                  </div>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-9"]}</p>
                                </div>
                              </div>
                              <div className="flex relative w-full h-min box-border flex-none items-end content-end justify-start gap-[10px] p-[0px_0px_24px] [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                                <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] min-[1200px]:text-[48px] leading-[40px] min-[810px]:leading-[44px] min-[1200px]:leading-[48px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] min-[1200px]:tracking-[-0.96px] box-border m-0", s.body)}>{f["caption-10"]}</p>
                                </div>
                                <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                                </div>
                              </div>
                              <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                                <div className="relative w-full box-border flex-none">
                                  <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-3">
                                    <div className="flex relative w-[22px] h-[22px] box-border flex-none items-center content-center justify-center gap-0 bg-[#121110] rounded-[100px]">
                                      <svg role="presentation" viewBox="0 0 24 24" className="block relative w-3 box-border flex-none aspect-square overflow-hidden">
                                        <use href="#4119102008" className="box-border" />
                                      </svg>
                                    </div>
                                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                                      <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-11"]}</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="relative w-full box-border flex-none">
                                  <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-3">
                                    <div className="flex relative w-[22px] h-[22px] box-border flex-none items-center content-center justify-center gap-0 bg-[#121110] rounded-[100px]">
                                      <svg role="presentation" viewBox="0 0 24 24" className="block relative w-3 box-border flex-none aspect-square overflow-hidden">
                                        <use href="#4119102008" className="box-border" />
                                      </svg>
                                    </div>
                                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                                      <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-12"]}</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="relative w-full box-border flex-none">
                                  <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-3">
                                    <div className="flex relative w-[22px] h-[22px] box-border flex-none items-center content-center justify-center gap-0 bg-[#121110] rounded-[100px]">
                                      <svg role="presentation" viewBox="0 0 24 24" className="block relative w-3 box-border flex-none aspect-square overflow-hidden">
                                        <use href="#4119102008" className="box-border" />
                                      </svg>
                                    </div>
                                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                                      <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-13"]}</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="relative w-full box-border flex-none">
                                  <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-3">
                                    <div className="flex relative w-[22px] h-[22px] box-border flex-none items-center content-center justify-center gap-0 bg-[#121110] rounded-[100px]">
                                      <svg role="presentation" viewBox="0 0 24 24" className="block relative w-3 box-border flex-none aspect-square overflow-hidden">
                                        <use href="#4119102008" className="box-border" />
                                      </svg>
                                    </div>
                                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                                      <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-14"]}</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="relative w-full max-w-100 box-border flex-none">
                                {f["button-text-5"] && linkFor(f["button-link-5"]) && (<a href={linkFor(f["button-link-5"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-full h-min max-w-full box-border items-center content-center justify-center gap-[14px] p-[6px_6px_6px_22px] overflow-clip bg-[#121110] rounded-[100px] no-underline", s.button)}>
                                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                                    <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[15px] leading-[18px] box-border m-0", s.body)}>{f["button-text-5"]}</p>
                                  </div>
                                  <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 bg-[#f7d9c4] rounded-[100px]">
                                    <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                                      <use href="#1626258588" className="box-border" />
                                    </svg>
                                  </div>
                                </a>)}
                              </div>
                            </div>
                          </div>
                          <div className="relative w-[1px] min-w-80 box-border flex-[1_0_0px]">
                            <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-7 p-9 bg-[#1e1b19] rounded-[28px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                              <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                                <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-between">
                                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                                    <h3 dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[30px] min-[810px]:text-[32px] min-[1200px]:text-[34px] leading-[31.5px] min-[810px]:leading-[33.6px] min-[1200px]:leading-[35.7px] tracking-[-1.2px] min-[810px]:tracking-[-1.28px] min-[1200px]:tracking-[-1.36px] whitespace-pre box-border m-0", s.heading)}>{f["heading-7"]}</h3>
                                  </div>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-15"]}</p>
                                </div>
                              </div>
                              <div className="flex relative w-full h-min box-border flex-none items-end content-end justify-start gap-[10px] p-[0px_0px_24px] [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                                <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] min-[1200px]:text-[48px] leading-[40px] min-[810px]:leading-[44px] min-[1200px]:leading-[48px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] min-[1200px]:tracking-[-0.96px] box-border m-0", s.body)}>{f["caption-16"]}</p>
                                </div>
                                <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                                </div>
                              </div>
                              <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-[14px]">
                                <div className="relative w-full box-border flex-none">
                                  <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-3">
                                    <div className="flex relative w-[22px] h-[22px] box-border flex-none items-center content-center justify-center gap-0 bg-[#f7d9c4] rounded-[100px]">
                                      <svg role="presentation" viewBox="0 0 24 24" className="block relative w-3 box-border flex-none aspect-square overflow-hidden">
                                        <use href="#4119102008" className="box-border" />
                                      </svg>
                                    </div>
                                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                                      <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-17"]}</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="relative w-full box-border flex-none">
                                  <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-3">
                                    <div className="flex relative w-[22px] h-[22px] box-border flex-none items-center content-center justify-center gap-0 bg-[#f7d9c4] rounded-[100px]">
                                      <svg role="presentation" viewBox="0 0 24 24" className="block relative w-3 box-border flex-none aspect-square overflow-hidden">
                                        <use href="#4119102008" className="box-border" />
                                      </svg>
                                    </div>
                                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                                      <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-18"]}</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="relative w-full box-border flex-none">
                                  <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-3">
                                    <div className="flex relative w-[22px] h-[22px] box-border flex-none items-center content-center justify-center gap-0 bg-[#f7d9c4] rounded-[100px]">
                                      <svg role="presentation" viewBox="0 0 24 24" className="block relative w-3 box-border flex-none aspect-square overflow-hidden">
                                        <use href="#4119102008" className="box-border" />
                                      </svg>
                                    </div>
                                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                                      <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-19"]}</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="relative w-full box-border flex-none">
                                  <div className="flex relative w-full h-min box-border items-start content-start justify-start gap-3">
                                    <div className="flex relative w-[22px] h-[22px] box-border flex-none items-center content-center justify-center gap-0 bg-[#f7d9c4] rounded-[100px]">
                                      <svg role="presentation" viewBox="0 0 24 24" className="block relative w-3 box-border flex-none aspect-square overflow-hidden">
                                        <use href="#4119102008" className="box-border" />
                                      </svg>
                                    </div>
                                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                                      <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-20"]}</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="relative w-full max-w-100 box-border flex-none">
                                {f["button-text-5"] && linkFor(f["button-link-5"]) && (<a href={linkFor(f["button-link-5"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-full h-min max-w-full box-border items-center content-center justify-center gap-[14px] p-[6px_6px_6px_22px] overflow-clip bg-white rounded-[100px] no-underline", s.button)}>
                                  <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                                    <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[15px] leading-[18px] box-border m-0", s.body)}>{f["button-text-5"]}</p>
                                  </div>
                                  <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 bg-[#121110] rounded-[100px]">
                                    <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                                      <use href="#1626258588" className="box-border" />
                                    </svg>
                                  </div>
                                </a>)}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                        <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["body-2"]}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            );
          case "reviews":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} aria-label="Customer reviews" className={cn("flex relative w-full h-min box-border flex-none flex-col items-center content-center justify-start gap-10 min-[810px]:gap-12 min-[1200px]:gap-16 px-0 py-22 min-[810px]:p-[110px_0px] min-[1200px]:px-0 min-[1200px]:py-35 overflow-clip z-1 bg-[#f3eee7]", s.section)}>
              <div id="reviews" className="pointer-events-none absolute -top-18 left-0 w-[1px] h-[1px] box-border flex-none" />
              <div className="flex relative w-full h-min max-w-340 box-border flex-none flex-col items-start content-start justify-start gap-0 px-5 py-0 min-[810px]:px-8 min-[810px]:py-0">
                <div className="flex relative w-full h-min box-border flex-none flex-col min-[1200px]:[flex-direction:revert] items-start min-[1200px]:items-end content-start min-[1200px]:content-end justify-start min-[1200px]:justify-between gap-7 min-[1200px]:[gap:revert]">
                  <div className="flex relative w-full min-[810px]:w-150 min-[1200px]:w-205 h-min box-border flex-none flex-col items-start content-start justify-start gap-5">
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
                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                      <h2 dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] min-[810px]:text-[64px] min-[1200px]:text-[80px] leading-[44.88px] min-[810px]:leading-[64px] min-[1200px]:leading-[78.4px] tracking-[-1.76px] min-[810px]:tracking-[-2.56px] min-[1200px]:tracking-[-3.2px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f.heading}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-2"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-3"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-4"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-5"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-6"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-7"]}</span>
                      </h2>
                    </div>
                  </div>
                  <div data-fp-reveal="rise" className="flex relative w-min h-min box-border flex-none items-center content-center justify-start gap-4 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                    <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-[#121110] font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] min-[1200px]:text-[48px] leading-[40px] min-[810px]:leading-[44px] min-[1200px]:leading-[48px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] min-[1200px]:tracking-[-0.96px] box-border m-0", s.body)}>{f.caption}</p>
                    </div>
                    <div className="flex relative w-min h-min box-border flex-none flex-col items-start content-start justify-start gap-1">
                      <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                        <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-2"]}</p>
                      </div>
                      <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                        <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex relative w-full h-min box-border flex-none flex-col items-center content-center justify-start gap-4 min-[810px]:gap-5">
                <div className="hidden min-[1200px]:contents box-border">
                  <div className="flex relative w-full h-min box-border flex-none items-start content-start justify-start gap-6 px-0 py-1 overflow-clip [mask-image:linear-gradient(90deg,transparent_0%,#000000_8%,#000000_92%,transparent_100%)]">
                    <ul data-fp-reveal="rise" className="[list-style-type:none] flex relative w-full h-full max-w-full max-h-full box-border items-start justify-start gap-6 m-0 p-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <li aria-hidden="false" aria-posinset={1} aria-setsize={4} data-item-index="0" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["item-2"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f.image && (<img decoding="async" width="886" height="1100" src={f.image} alt={f["image-alt"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-3"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-4"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={2} aria-setsize={4} data-item-index="1" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["item-5"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-2"] && (<img decoding="async" width="886" height="1100" src={f["image-2"]} alt={f["image-alt-2"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-6"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-7"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={3} aria-setsize={4} data-item-index="2" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["item-8"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-3"] && (<img decoding="async" width="886" height="1100" src={f["image-3"]} alt={f["image-alt-3"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-9"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-10"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={4} aria-setsize={4} data-item-index="3" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["item-11"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-4"] && (<img decoding="async" width="503" height="800" src={f["image-4"]} alt={f["image-alt-4"]} className={cn("block w-full h-full box-border aspect-[auto_503_/_800] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-12"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-13"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                  {" "}
                </div>
                <div className="contents min-[810px]:hidden box-border">
                  <div className="flex relative w-full h-min box-border flex-none items-start content-start justify-start gap-4 px-0 py-1 overflow-clip [mask-image:linear-gradient(90deg,transparent_0%,#000000_8%,#000000_92%,transparent_100%)]">
                    <ul data-fp-reveal="rise" className="[list-style-type:none] flex relative w-full h-full max-w-full max-h-full box-border items-start justify-start gap-4 m-0 p-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <li aria-hidden="false" aria-posinset={1} aria-setsize={4} data-item-index="0" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-75 h-[330px] box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24px] box-border m-0", s.body)}>{f["item-2"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f.image && (<img decoding="async" width="886" height="1100" src={f.image} alt={f["image-alt"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-3"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-4"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={2} aria-setsize={4} data-item-index="1" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-75 h-[330px] box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24px] box-border m-0", s.body)}>{f["item-5"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-2"] && (<img decoding="async" width="886" height="1100" src={f["image-2"]} alt={f["image-alt-2"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-6"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-7"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={3} aria-setsize={4} data-item-index="2" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-75 h-[330px] box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24px] box-border m-0", s.body)}>{f["item-8"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-3"] && (<img decoding="async" width="886" height="1100" src={f["image-3"]} alt={f["image-alt-3"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-9"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-10"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={4} aria-setsize={4} data-item-index="3" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-75 h-[330px] box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24px] box-border m-0", s.body)}>{f["item-11"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-4"] && (<img decoding="async" width="503" height="800" src={f["image-4"]} alt={f["image-alt-4"]} className={cn("block w-full h-full box-border aspect-[auto_503_/_800] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-12"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-13"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                  {" "}
                </div>
                <div className="hidden min-[810px]:contents min-[1200px]:hidden box-border">
                  <div className="flex relative w-full h-min box-border flex-none items-start content-start justify-start gap-5 px-0 py-1 overflow-clip [mask-image:linear-gradient(90deg,transparent_0%,#000000_8%,#000000_92%,transparent_100%)]">
                    <ul data-fp-reveal="rise" className="[list-style-type:none] flex relative w-full h-full max-w-full max-h-full box-border items-start justify-start gap-5 m-0 p-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <li aria-hidden="false" aria-posinset={1} aria-setsize={4} data-item-index="0" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[17px] leading-[25.5px] box-border m-0", s.body)}>{f["item-2"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f.image && (<img decoding="async" width="886" height="1100" src={f.image} alt={f["image-alt"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-3"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-4"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={2} aria-setsize={4} data-item-index="1" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[17px] leading-[25.5px] box-border m-0", s.body)}>{f["item-5"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-2"] && (<img decoding="async" width="886" height="1100" src={f["image-2"]} alt={f["image-alt-2"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-6"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-7"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={3} aria-setsize={4} data-item-index="2" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[17px] leading-[25.5px] box-border m-0", s.body)}>{f["item-8"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-3"] && (<img decoding="async" width="886" height="1100" src={f["image-3"]} alt={f["image-alt-3"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-9"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-10"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={4} aria-setsize={4} data-item-index="3" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[17px] leading-[25.5px] box-border m-0", s.body)}>{f["item-11"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-4"] && (<img decoding="async" width="503" height="800" src={f["image-4"]} alt={f["image-alt-4"]} className={cn("block w-full h-full box-border aspect-[auto_503_/_800] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-12"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-13"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                  {" "}
                </div>
                <div className="hidden min-[1200px]:contents box-border">
                  <div className="flex relative w-full h-min box-border flex-none items-start content-start justify-start gap-6 px-0 py-1 overflow-clip [mask-image:linear-gradient(90deg,transparent_0%,#000000_8%,#000000_92%,transparent_100%)]">
                    <ul data-fp-reveal="rise" className="[list-style-type:none] flex relative w-full h-full max-w-full max-h-full box-border items-start justify-start gap-6 m-0 p-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <li aria-hidden="false" aria-posinset={1} aria-setsize={4} data-item-index="0" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["item-14"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-5"] && (<img decoding="async" width="682" height="768" src={f["image-5"]} alt={f["image-alt-5"]} className={cn("block w-full h-full box-border aspect-[auto_682_/_768] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-15"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-16"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={2} aria-setsize={4} data-item-index="1" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["item-17"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-6"] && (<img decoding="async" width="886" height="1100" src={f["image-6"]} alt={f["image-alt-6"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-18"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-19"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={3} aria-setsize={4} data-item-index="2" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["item-20"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-7"] && (<img decoding="async" width="487" height="620" src={f["image-7"]} alt={f["image-alt-7"]} className={cn("block w-full h-full box-border aspect-[auto_487_/_620] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-21"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-22"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={4} aria-setsize={4} data-item-index="3" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["item-23"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-8"] && (<img decoding="async" width="700" height="646" src={f["image-8"]} alt={f["image-alt-8"]} className={cn("block w-full h-full box-border aspect-[auto_700_/_646] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-24"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-25"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                  {" "}
                </div>
                <div className="contents min-[810px]:hidden box-border">
                  <div className="flex relative w-full h-min box-border flex-none items-start content-start justify-start gap-4 px-0 py-1 overflow-clip [mask-image:linear-gradient(90deg,transparent_0%,#000000_8%,#000000_92%,transparent_100%)]">
                    <ul data-fp-reveal="rise" className="[list-style-type:none] flex relative w-full h-full max-w-full max-h-full box-border items-start justify-start gap-4 m-0 p-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <li aria-hidden="false" aria-posinset={1} aria-setsize={4} data-item-index="0" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-75 h-[330px] box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24px] box-border m-0", s.body)}>{f["item-14"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-5"] && (<img decoding="async" width="682" height="768" src={f["image-5"]} alt={f["image-alt-5"]} className={cn("block w-full h-full box-border aspect-[auto_682_/_768] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-15"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-16"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={2} aria-setsize={4} data-item-index="1" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-75 h-[330px] box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24px] box-border m-0", s.body)}>{f["item-17"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-6"] && (<img decoding="async" width="886" height="1100" src={f["image-6"]} alt={f["image-alt-6"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-18"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-19"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={3} aria-setsize={4} data-item-index="2" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-75 h-[330px] box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24px] box-border m-0", s.body)}>{f["item-20"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-7"] && (<img decoding="async" width="487" height="620" src={f["image-7"]} alt={f["image-alt-7"]} className={cn("block w-full h-full box-border aspect-[auto_487_/_620] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-21"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-22"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={4} aria-setsize={4} data-item-index="3" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-75 h-[330px] box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24px] box-border m-0", s.body)}>{f["item-23"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-8"] && (<img decoding="async" width="700" height="646" src={f["image-8"]} alt={f["image-alt-8"]} className={cn("block w-full h-full box-border aspect-[auto_700_/_646] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-24"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-25"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                  {" "}
                </div>
                <div className="hidden min-[810px]:contents min-[1200px]:hidden box-border">
                  <div className="flex relative w-full h-min box-border flex-none items-start content-start justify-start gap-5 px-0 py-1 overflow-clip [mask-image:linear-gradient(90deg,transparent_0%,#000000_8%,#000000_92%,transparent_100%)]">
                    <ul data-fp-reveal="rise" className="[list-style-type:none] flex relative w-full h-full max-w-full max-h-full box-border items-start justify-start gap-5 m-0 p-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <li aria-hidden="false" aria-posinset={1} aria-setsize={4} data-item-index="0" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[17px] leading-[25.5px] box-border m-0", s.body)}>{f["item-14"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-5"] && (<img decoding="async" width="682" height="768" src={f["image-5"]} alt={f["image-alt-5"]} className={cn("block w-full h-full box-border aspect-[auto_682_/_768] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-15"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-16"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={2} aria-setsize={4} data-item-index="1" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[17px] leading-[25.5px] box-border m-0", s.body)}>{f["item-17"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-6"] && (<img decoding="async" width="886" height="1100" src={f["image-6"]} alt={f["image-alt-6"]} className={cn("block w-full h-full box-border aspect-[auto_886_/_1100] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-18"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-19"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={3} aria-setsize={4} data-item-index="2" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[17px] leading-[25.5px] box-border m-0", s.body)}>{f["item-20"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-7"] && (<img decoding="async" width="487" height="620" src={f["image-7"]} alt={f["image-alt-7"]} className={cn("block w-full h-full box-border aspect-[auto_487_/_620] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-21"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-22"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li aria-hidden="false" aria-posinset={4} aria-setsize={4} data-item-index="3" className="relative w-fit h-fit box-border flex-none">
                        <div className="relative w-100 h-70 box-border flex-none">
                          <div className="flex relative w-full h-full box-border flex-col items-start content-start justify-between p-[30px] bg-white rounded-[24px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#b8734c] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.item}</p>
                            </div>
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[17px] leading-[25.5px] box-border m-0", s.body)}>{f["item-23"]}</p>
                            </div>
                            <div className="flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-[14px] p-[20px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]">
                              <div className="relative w-13 h-13 box-border flex-none overflow-clip bg-[#f7d9c4] rounded-[100px]">
                                <div className="absolute top-0 right-0 bottom-0 left-0 box-border flex-none">
                                  <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                                    {f["image-8"] && (<img decoding="async" width="700" height="646" src={f["image-8"]} alt={f["image-alt-8"]} className={cn("block w-full h-full box-border aspect-[auto_700_/_646] object-cover [object-position:50%_0%]", s.image)} />)}
                                  </div>
                                </div>
                              </div>
                              <div className="flex relative w-[1px] h-min box-border flex-[1_0_0px] flex-col items-start content-start justify-start gap-[2px]">
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["item-24"]}</p>
                                </div>
                                <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                                  <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["item-25"]}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                  {" "}
                </div>
              </div>
            </section>
            );
          case "faq":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} aria-label="Frequently asked questions" className={cn("flex relative w-full h-min box-border flex-none flex-col items-center content-center justify-start gap-0 px-0 py-22 min-[810px]:p-[110px_0px] min-[1200px]:px-0 min-[1200px]:py-35 z-1 bg-[#121110]", s.section)}>
              <div id="faq" className="pointer-events-none absolute -top-18 left-0 w-[1px] h-[1px] box-border flex-none" />
              <div className="flex relative w-full h-min max-w-340 box-border flex-none flex-col min-[1200px]:[flex-direction:revert] items-start content-start justify-start min-[1200px]:justify-between gap-10 min-[810px]:gap-12 min-[1200px]:[gap:revert] px-5 py-0 min-[810px]:px-8 min-[810px]:py-0">
                <div className="flex relative min-[1200px]:sticky w-full min-[1200px]:w-120 h-min box-border flex-none flex-col items-start content-start justify-start gap-6 min-[810px]:gap-8 min-[1200px]:gap-10 min-[1200px]:top-30">
                  <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-5">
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
                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                      <h2 dir="auto" className={cn("text-[#f7d9c4] font-[family-name:Anton,'Anton_Placeholder',sans-serif] font-normal text-[44px] min-[810px]:text-[64px] min-[1200px]:text-[80px] leading-[44.88px] min-[810px]:leading-[64px] min-[1200px]:leading-[78.4px] tracking-[-1.76px] min-[810px]:tracking-[-2.56px] min-[1200px]:tracking-[-3.2px] whitespace-pre-wrap [word-break:break-word] wrap-break-word box-border m-0", s.heading)}>
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f.heading}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-2"]}</span>
                        {" "}
                        <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]" />
                        <span className="text-white box-border">
                          <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-3"]}</span>
                        </span>
                      </h2>
                    </div>
                    <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                      <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] min-[1200px]:text-[18px] leading-[24px] min-[810px]:leading-[25.5px] min-[1200px]:leading-[27px] box-border m-0", s.body)}>{f.caption}</p>
                    </div>
                  </div>
                  <div data-fp-reveal="rise" className="flex relative w-min h-min box-border flex-none flex-col items-center content-center justify-start gap-0 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                    <div className="contents box-border">
                      <div className="relative w-55 min-[810px]:w-[270px] min-[1200px]:w-85 h-35 min-[810px]:h-43 min-[1200px]:h-54 box-border flex-none">
                        <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                          {f.image && (<img decoding="async" width="850" height="540" src={f.image} alt={f["image-alt"]} className={cn("block w-full h-full box-border aspect-[auto_850_/_540] object-cover [object-position:50%_100%]", s.image)} />)}
                        </div>
                      </div>
                    </div>
                    <div className="relative w-55 min-[810px]:w-[270px] min-[1200px]:w-85 h-[10px] min-[810px]:h-3 min-[1200px]:h-[14px] box-border flex-none bg-[#f7d9c4] rounded-[100px]" />
                  </div>
                </div>
                <div className="hidden min-[1200px]:contents box-border">
                  <div data-fp-reveal="rise" className="relative w-[1px] max-w-170 box-border flex-[1_0_0px] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                    <div className="flex relative w-full h-min max-w-full box-border flex-col items-start content-start justify-start gap-0 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                      <div className="relative w-full box-border flex-none">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-0 overflow-clip [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div role="button" tabIndex={0} className="cursor-pointer flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-6 px-0 py-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                              <h3 dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[22px] leading-[28.6px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-4"]}</h3>
                            </div>
                            <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 bg-[#f7d9c4] rounded-[100px] [transform:rotate(45deg)] [border-width:1px] [border-style:solid] [border-color:#f7d9c4]">
                              <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                                <use href="#465907804" className="box-border" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-0 p-[0px_64px_28px_0px] overflow-clip">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f.body}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative w-full box-border flex-none">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-0 overflow-clip [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div role="button" tabIndex={0} className="cursor-pointer flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-6 px-0 py-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                              <h3 dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[22px] leading-[28.6px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-5"]}</h3>
                            </div>
                            <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                              <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                                <use href="#465907804" className="box-border" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex relative w-full h-0 box-border flex-none flex-col items-start content-start justify-start gap-0 overflow-clip opacity-0">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["body-2"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative w-full box-border flex-none">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-0 overflow-clip [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div role="button" tabIndex={0} className="cursor-pointer flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-6 px-0 py-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                              <h3 dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[22px] leading-[28.6px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-6"]}</h3>
                            </div>
                            <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                              <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                                <use href="#465907804" className="box-border" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex relative w-full h-0 box-border flex-none flex-col items-start content-start justify-start gap-0 overflow-clip opacity-0">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["body-3"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative w-full box-border flex-none">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-0 overflow-clip [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div role="button" tabIndex={0} className="cursor-pointer flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-6 px-0 py-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                              <h3 dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[22px] leading-[28.6px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-7"]}</h3>
                            </div>
                            <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                              <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                                <use href="#465907804" className="box-border" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex relative w-full h-0 box-border flex-none flex-col items-start content-start justify-start gap-0 overflow-clip opacity-0">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["body-4"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative w-full box-border flex-none">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-0 overflow-clip [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div role="button" tabIndex={0} className="cursor-pointer flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-6 px-0 py-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                              <h3 dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[22px] leading-[28.6px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-8"]}</h3>
                            </div>
                            <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                              <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                                <use href="#465907804" className="box-border" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex relative w-full h-0 box-border flex-none flex-col items-start content-start justify-start gap-0 overflow-clip opacity-0">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["body-5"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative w-full box-border flex-none">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-0 overflow-clip [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div role="button" tabIndex={0} className="cursor-pointer flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-6 px-0 py-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                              <h3 dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[22px] leading-[28.6px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-9"]}</h3>
                            </div>
                            <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                              <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                                <use href="#465907804" className="box-border" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex relative w-full h-0 box-border flex-none flex-col items-start content-start justify-start gap-0 overflow-clip opacity-0">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[18px] leading-[27px] box-border m-0", s.body)}>{f["body-6"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="contents min-[1200px]:hidden box-border">
                  <div data-fp-reveal="rise" className="relative w-full box-border flex-none motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                    <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-0 [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                      <div className="relative w-full box-border flex-none">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-0 overflow-clip [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div role="button" tabIndex={0} className="cursor-pointer flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-6 px-0 py-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                              <h3 dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[18px] min-[810px]:text-[20px] leading-[24.3px] min-[810px]:leading-[26px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-4"]}</h3>
                            </div>
                            <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 bg-[#f7d9c4] rounded-[100px] [transform:rotate(45deg)] [border-width:1px] [border-style:solid] [border-color:#f7d9c4]">
                              <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                                <use href="#465907804" className="box-border" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-0 p-[0px_64px_28px_0px] overflow-clip">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] leading-[24px] min-[810px]:leading-[25.5px] box-border m-0", s.body)}>{f.body}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative w-full box-border flex-none">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-0 overflow-clip [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div role="button" tabIndex={0} className="cursor-pointer flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-6 px-0 py-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                              <h3 dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[18px] min-[810px]:text-[20px] leading-[24.3px] min-[810px]:leading-[26px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-5"]}</h3>
                            </div>
                            <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                              <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                                <use href="#465907804" className="box-border" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex relative w-full h-0 box-border flex-none flex-col items-start content-start justify-start gap-0 overflow-clip opacity-0">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] leading-[24px] min-[810px]:leading-[25.5px] box-border m-0", s.body)}>{f["body-2"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative w-full box-border flex-none">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-0 overflow-clip [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div role="button" tabIndex={0} className="cursor-pointer flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-6 px-0 py-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                              <h3 dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[18px] min-[810px]:text-[20px] leading-[24.3px] min-[810px]:leading-[26px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-6"]}</h3>
                            </div>
                            <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                              <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                                <use href="#465907804" className="box-border" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex relative w-full h-0 box-border flex-none flex-col items-start content-start justify-start gap-0 overflow-clip opacity-0">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] leading-[24px] min-[810px]:leading-[25.5px] box-border m-0", s.body)}>{f["body-3"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative w-full box-border flex-none">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-0 overflow-clip [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div role="button" tabIndex={0} className="cursor-pointer flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-6 px-0 py-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                              <h3 dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[18px] min-[810px]:text-[20px] leading-[24.3px] min-[810px]:leading-[26px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-7"]}</h3>
                            </div>
                            <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                              <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                                <use href="#465907804" className="box-border" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex relative w-full h-0 box-border flex-none flex-col items-start content-start justify-start gap-0 overflow-clip opacity-0">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] leading-[24px] min-[810px]:leading-[25.5px] box-border m-0", s.body)}>{f["body-4"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative w-full box-border flex-none">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-0 overflow-clip [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div role="button" tabIndex={0} className="cursor-pointer flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-6 px-0 py-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                              <h3 dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[18px] min-[810px]:text-[20px] leading-[24.3px] min-[810px]:leading-[26px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-8"]}</h3>
                            </div>
                            <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                              <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                                <use href="#465907804" className="box-border" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex relative w-full h-0 box-border flex-none flex-col items-start content-start justify-start gap-0 overflow-clip opacity-0">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] leading-[24px] min-[810px]:leading-[25.5px] box-border m-0", s.body)}>{f["body-5"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="relative w-full box-border flex-none">
                        <div className="flex relative w-full h-min box-border flex-col items-start content-start justify-start gap-0 overflow-clip [border-width:0px_0px_1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                          <div role="button" tabIndex={0} className="cursor-pointer flex relative w-full h-min box-border flex-none items-center content-center justify-start gap-6 px-0 py-7">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-[1px] box-border flex-[1_0_0px] flex-col justify-start">
                              <h3 dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[18px] min-[810px]:text-[20px] leading-[24.3px] min-[810px]:leading-[26px] whitespace-pre-wrap [word-break:break-word] wrap-break-word cursor-pointer box-border m-0", s.heading)}>{f["heading-9"]}</h3>
                            </div>
                            <div className="flex relative w-10 h-10 box-border flex-none items-center content-center justify-center gap-0 rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]">
                              <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[18px] box-border flex-none aspect-square overflow-hidden">
                                <use href="#465907804" className="box-border" />
                              </svg>
                            </div>
                          </div>
                          <div className="flex relative w-full h-0 box-border flex-none flex-col items-start content-start justify-start gap-0 overflow-clip opacity-0">
                            <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-[#9c938b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] leading-[24px] min-[810px]:leading-[25.5px] box-border m-0", s.body)}>{f["body-6"]}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            );
          case "booking":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} aria-label="Book a groom" className={cn("flex relative w-full h-min box-border flex-none flex-col items-center content-center justify-start gap-0 px-0 py-22 min-[810px]:p-[110px_0px] min-[1200px]:px-0 min-[1200px]:py-35 z-1 bg-[#f3eee7]", s.section)}>
              <div id="book" className="pointer-events-none absolute -top-18 left-0 w-[1px] h-[1px] box-border flex-none" />
              <div className="flex relative w-full h-min max-w-340 box-border flex-none flex-col min-[1200px]:[flex-direction:revert] items-start min-[1200px]:items-center content-start min-[1200px]:content-center justify-start min-[1200px]:justify-between gap-12 min-[810px]:gap-14 min-[1200px]:[gap:revert] px-5 py-0 min-[810px]:px-8 min-[810px]:py-0">
                <div className="flex relative w-full min-[1200px]:w-[1px] h-min box-border flex-none min-[1200px]:flex-[1_0_0px] flex-col items-start content-start justify-start gap-9 min-[810px]:gap-10 min-[1200px]:gap-12 min-[810px]:max-w-150 min-[1200px]:max-w-140">
                  <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-5">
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
                          {" "}
                          <span data-fp-reveal="rise" className="inline-block box-border motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">{f["heading-6"]}</span>
                        </span>
                      </h2>
                    </div>
                    <div data-fp-reveal="rise" className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                      <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] min-[810px]:text-[17px] min-[1200px]:text-[18px] leading-[24px] min-[810px]:leading-[25.5px] min-[1200px]:leading-[27px] box-border m-0", s.body)}>{f.body}</p>
                    </div>
                  </div>
                  <div data-fp-reveal="rise" className="flex relative w-full h-min box-border flex-none flex-col min-[810px]:[flex-direction:revert] items-start content-start justify-start gap-5 min-[810px]:gap-12 p-[24px_0px_0px] min-[810px]:p-[28px_0px_0px] [border-width:1px_0px_0px] [border-style:solid] [border-color:rgba(18,17,16,0.12)] motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                    <div className="relative box-border flex-none">
                      <div className="flex relative w-min h-min box-border flex-col items-start content-start justify-start gap-[6px]">
                        <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f.caption}</p>
                        </div>
                        <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-2"]}</p>
                        </div>
                      </div>
                    </div>
                    <div className="relative box-border flex-none">
                      <div className="flex relative w-min h-min box-border flex-col items-start content-start justify-start gap-[6px]">
                        <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-3"]}</p>
                        </div>
                        <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-4"]}</p>
                        </div>
                      </div>
                    </div>
                    <div className="relative box-border flex-none">
                      <div className="flex relative w-min h-min box-border flex-col items-start content-start justify-start gap-[6px]">
                        <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#6b625b] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[13px] leading-[18.2px] box-border m-0", s.body)}>{f["caption-5"]}</p>
                        </div>
                        <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] text-[16px] leading-[24.8px] box-border m-0", s.body)}>{f["caption-6"]}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div data-fp-reveal="rise" className="flex relative w-full min-[1200px]:w-[1px] h-min box-border flex-none min-[1200px]:flex-[1_0_0px] flex-col items-center content-center justify-start gap-0 p-[139px_0px_0px] min-[810px]:p-[159px_0px_0px] min-[1200px]:p-[179px_0px_0px] min-[1200px]:max-w-160 motion-safe:data-[fp-shown]:animate-[fp-rise_1050ms_cubic-bezier(.2,.7,.2,1)_var(--fp-delay,0ms)_backwards]">
                  <div className="contents box-border">
                    <div className="absolute top-0 right-6 min-[810px]:right-12 min-[1200px]:right-14 w-35 min-[810px]:w-40 min-[1200px]:w-45 h-[178px] min-[810px]:h-51 min-[1200px]:h-[229px] box-border flex-none z-2">
                      <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                        {f.image && (<img decoding="async" width="487" height="620" src={f.image} alt={f["image-alt"]} className={cn("block w-full h-full box-border aspect-[auto_487_/_620] object-cover [object-position:50%_0%]", s.image)} />)}
                      </div>
                    </div>
                  </div>
                  <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-0 p-[48px_20px_24px] min-[810px]:p-[56px_40px_40px] min-[1200px]:p-[64px_48px_48px] z-1 bg-white rounded-[24px] min-[810px]:rounded-[32px]">
                    <form method="dialog" className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-5">
                      <div className="flex relative w-full h-min box-border flex-none flex-col min-[810px]:[flex-direction:revert] items-start content-start justify-start gap-5 min-[810px]:gap-4">
                        <label className="font-[family-name:sans-serif] text-[12px] flex relative w-full min-[810px]:w-[1px] h-min box-border flex-none min-[810px]:flex-[1_0_0px] flex-col items-start content-start justify-start gap-2">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f.label}</p>
                          </div>
                          <div className="flex relative w-full h-13 box-border flex-none items-center p-[14px_16px] overflow-hidden bg-[#f3eee7] rounded-[14px] [transition:background,box-shadow]">
                            <input type="text" required name="name" placeholder={f.placeholder} defaultValue="" className="text-[#121110] font-[family-name:'Instrument_Sans'] text-[16px] leading-[22.4px] whitespace-nowrap block h-full min-w-0 box-border flex-1 p-0 bg-transparent [background-position:0px_0px] [border-width:3px] [border-style:none] text-ellipsis" />
                          </div>
                        </label>
                        <label className="font-[family-name:sans-serif] text-[12px] flex relative w-full min-[810px]:w-[1px] h-min box-border flex-none min-[810px]:flex-[1_0_0px] flex-col items-start content-start justify-start gap-2">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["label-2"]}</p>
                          </div>
                          <div className="flex relative w-full h-13 box-border flex-none items-center p-[14px_16px] overflow-hidden bg-[#f3eee7] rounded-[14px] [transition:background,box-shadow]">
                            <input type="tel" required name="phone" placeholder={f["placeholder-2"]} defaultValue="" className="text-[#121110] font-[family-name:'Instrument_Sans'] text-[16px] leading-[22.4px] whitespace-nowrap block h-full min-w-0 box-border flex-1 p-0 bg-transparent [background-position:0px_0px] [border-width:3px] [border-style:none] text-ellipsis" />
                          </div>
                        </label>
                      </div>
                      <div className="flex relative w-full h-min box-border flex-none flex-col min-[810px]:[flex-direction:revert] items-start content-start justify-start gap-5 min-[810px]:gap-4">
                        <label className="font-[family-name:sans-serif] text-[12px] flex relative w-full min-[810px]:w-[1px] h-min box-border flex-none min-[810px]:flex-[1_0_0px] flex-col items-start content-start justify-start gap-2">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["label-3"]}</p>
                          </div>
                          <div className="flex relative w-full h-13 box-border flex-none items-center p-[14px_16px] overflow-hidden bg-[#f3eee7] rounded-[14px] [transition:background,box-shadow]">
                            <input type="email" required name="email" placeholder={f["placeholder-3"]} defaultValue="" className="text-[#121110] font-[family-name:'Instrument_Sans'] text-[16px] leading-[22.4px] whitespace-nowrap block h-full min-w-0 box-border flex-1 p-0 bg-transparent [background-position:0px_0px] [border-width:3px] [border-style:none] text-ellipsis" />
                          </div>
                        </label>
                        <label className="font-[family-name:sans-serif] text-[12px] flex relative w-full min-[810px]:w-[1px] h-min box-border flex-none min-[810px]:flex-[1_0_0px] flex-col items-start content-start justify-start gap-2">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["label-4"]}</p>
                          </div>
                          <div className="flex relative w-full h-13 box-border flex-none items-center p-[14px_16px] overflow-hidden bg-[#f3eee7] rounded-[14px] [transition:background,box-shadow]">
                            <input type="text" name="pet_name" placeholder={f["placeholder-4"]} defaultValue="" className="text-[#121110] font-[family-name:'Instrument_Sans'] text-[16px] leading-[22.4px] whitespace-nowrap block h-full min-w-0 box-border flex-1 p-0 bg-transparent [background-position:0px_0px] [border-width:3px] [border-style:none] text-ellipsis" />
                          </div>
                        </label>
                      </div>
                      <div className="flex relative w-full h-min box-border flex-none flex-col min-[810px]:[flex-direction:revert] items-start content-start justify-start gap-5 min-[810px]:gap-4">
                        <label className="font-[family-name:sans-serif] text-[12px] flex relative w-full min-[810px]:w-[1px] h-min box-border flex-none min-[810px]:flex-[1_0_0px] flex-col items-start content-start justify-start gap-2">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["label-5"]}</p>
                          </div>
                          <div className="relative w-full h-13 box-border flex-none p-[0px_16px_0px_0px] overflow-hidden bg-[#f3eee7] rounded-[14px] [transition:background,box-shadow]">
                            <select name="pet" required className="text-[#121110] font-[family-name:'Instrument_Sans'] text-[16px] leading-[22.4px] whitespace-nowrap w-full h-full p-[14px_16px] bg-transparent [background-position:0px_0px] [border-width:3px] [border-style:none] text-ellipsis">
                              <option value="Dog" className="text-black min-w-6 min-h-6 box-border items-center gap-2">{f["label-6"]}</option>
                              <option value="Cat" className="text-black min-w-6 min-h-6 box-border items-center gap-2">{f["label-7"]}</option>
                              <option value="Rabbit" className="text-black min-w-6 min-h-6 box-border items-center gap-2">{f["label-8"]}</option>
                              <option value="Guinea pig" className="text-black min-w-6 min-h-6 box-border items-center gap-2">{f["label-9"]}</option>
                              <option value="Other" className="text-black min-w-6 min-h-6 box-border items-center gap-2">{f["label-10"]}</option>
                            </select>
                          </div>
                        </label>
                        <label className="font-[family-name:sans-serif] text-[12px] flex relative w-full min-[810px]:w-[1px] h-min box-border flex-none min-[810px]:flex-[1_0_0px] flex-col items-start content-start justify-start gap-2">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["label-11"]}</p>
                          </div>
                          <div className="relative w-full h-13 box-border flex-none p-[0px_16px_0px_0px] overflow-hidden bg-[#f3eee7] rounded-[14px] [transition:background,box-shadow]">
                            <select name="service" required className="text-[#121110] font-[family-name:'Instrument_Sans'] text-[16px] leading-[22.4px] whitespace-nowrap w-full h-full p-[14px_16px] bg-transparent [background-position:0px_0px] [border-width:3px] [border-style:none] text-ellipsis">
                              <option value="Bath and tidy" className="text-black min-w-6 min-h-6 box-border items-center gap-2">{f["label-12"]}</option>
                              <option value="Full groom" className="text-black min-w-6 min-h-6 box-border items-center gap-2">{f["label-13"]}</option>
                              <option value="Cat groom" className="text-black min-w-6 min-h-6 box-border items-center gap-2">{f["label-14"]}</option>
                              <option value="Small pet care" className="text-black min-w-6 min-h-6 box-border items-center gap-2">{f["label-15"]}</option>
                              <option value="Paw and nail care" className="text-black min-w-6 min-h-6 box-border items-center gap-2">{f["label-16"]}</option>
                              <option value="Not sure yet" className="text-black min-w-6 min-h-6 box-border items-center gap-2">{f["label-17"]}</option>
                            </select>
                          </div>
                        </label>
                      </div>
                      <div className="flex relative w-full h-min box-border flex-none flex-col min-[810px]:[flex-direction:revert] items-start content-start justify-start gap-5 min-[810px]:gap-4">
                        <label className="font-[family-name:sans-serif] text-[12px] flex relative w-full min-[810px]:w-[1px] h-min box-border flex-none min-[810px]:flex-[1_0_0px] flex-col items-start content-start justify-start gap-2">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["label-18"]}</p>
                          </div>
                          <div className="flex relative w-full h-13 box-border flex-none items-center p-[14px_16px] overflow-hidden bg-[#f3eee7] rounded-[14px] [transition:background,box-shadow]">
                            <input type="date" required name="date" defaultValue="" className="text-[#121110] font-[family-name:'Instrument_Sans'] text-[16px] leading-[22.4px] whitespace-nowrap cursor-default block h-full min-w-0 box-border flex-1 p-0 bg-transparent [background-position:0px_0px] [border-width:3px] [border-style:none] text-ellipsis" />
                          </div>
                        </label>
                        <label className="font-[family-name:sans-serif] text-[12px] flex relative w-full min-[810px]:w-[1px] h-min box-border flex-none min-[810px]:flex-[1_0_0px] flex-col items-start content-start justify-start gap-2">
                          <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                            <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["label-19"]}</p>
                          </div>
                          <div className="relative w-full h-13 box-border flex-none p-[0px_16px_0px_0px] overflow-hidden bg-[#f3eee7] rounded-[14px] [transition:background,box-shadow]">
                            <select name="time" className="text-[#121110] font-[family-name:'Instrument_Sans'] text-[16px] leading-[22.4px] whitespace-nowrap w-full h-full p-[14px_16px] bg-transparent [background-position:0px_0px] [border-width:3px] [border-style:none] text-ellipsis">
                              <option value="Morning" className="text-black min-w-6 min-h-6 box-border items-center gap-2">{f["label-20"]}</option>
                              <option value="Midday" className="text-black min-w-6 min-h-6 box-border items-center gap-2">{f["label-21"]}</option>
                              <option value="Afternoon" className="text-black min-w-6 min-h-6 box-border items-center gap-2">{f["label-22"]}</option>
                            </select>
                          </div>
                        </label>
                      </div>
                      <label className="font-[family-name:sans-serif] text-[12px] flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-2">
                        <div className="whitespace-pre-wrap [word-break:break-word] wrap-break-word flex relative w-full box-border flex-none flex-col justify-start">
                          <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] box-border m-0", s.body)}>{f["label-23"]}</p>
                        </div>
                        <div className="flex relative w-full h-30 box-border flex-none items-center overflow-hidden bg-[#f3eee7] rounded-[14px] [transition:background,box-shadow]">
                          <textarea name="notes" placeholder={f["placeholder-5"]} className="text-[#121110] font-[family-name:'Instrument_Sans'] text-[16px] leading-[22.4px] [white-space:break-spaces] flex w-full h-full min-w-0 box-border flex-1 p-[14px_16px] [overflow:hidden_auto] bg-transparent [background-position:0px_0px] [border-width:3px] [border-style:none] text-ellipsis" />
                        </div>
                      </label>
                      <div className="contents box-border">
                        <div className="relative w-full box-border flex-none">
                          <button type="submit" data-reset="button" className={cn("font-[family-name:sans-serif] text-[12px] cursor-pointer flex relative w-full h-min items-center content-center justify-between p-[6px_6px_6px_24px] opacity-60 bg-[#121110] [background-position:0px_0px] rounded-[100px] [border-width:0px]", s.button)}>
                            <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                              <p dir="auto" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[15px] leading-[18px] text-start box-border m-0", s.body)}>{f["button-text"]}</p>
                            </div>
                            <div className="flex relative w-11 h-11 box-border flex-none items-center content-center justify-center gap-0 bg-[#f7d9c4] rounded-[100px]">
                              <svg role="presentation" viewBox="0 0 24 24" className="block relative w-5 box-border flex-none aspect-square overflow-hidden">
                                <use href="#1626258588" className="box-border" />
                              </svg>
                            </div>
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </section>
            );
          case "navigation2":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} aria-label="Main navigation" className={cn("flex relative w-full h-18 box-border flex-col items-center content-center justify-start gap-0 overflow-clip [border-width:0px] [border-style:solid] [border-color:rgba(255,255,255,0.14)]", s.section)}>
              <div className="flex relative w-full h-18 max-w-340 box-border flex-none items-center content-center justify-between px-5 py-0">
                <div className="relative w-[157px] h-8 box-border flex-none">
                  {linkFor(f["button-link"]) && (<a href={linkFor(f["button-link"])} className={cn("font-[family-name:sans-serif] text-[12px] block relative w-full h-full box-border no-underline", s.button)}>
                    <div className="absolute top-0 right-0 bottom-0 left-0 box-border">
                      <img decoding="async" width="1327" height="270" src="/assets/classic/media-34.svg" alt="Groomhaus home" className="block w-full h-full box-border aspect-[auto_1327_/_270] object-cover" />
                    </div>
                  </a>)}
                </div>
                <button aria-label="Open menu" data-reset="button" tabIndex={0} className={cn("font-[family-name:sans-serif] text-[12px] cursor-pointer flex relative w-12 h-12 flex-none items-center content-center justify-center gap-0 p-0 bg-transparent [background-position:0px_0px] rounded-[100px] [border-width:1px] [border-style:solid] [border-color:rgba(18,17,16,0.12)]", s.button)}>
                  <svg role="presentation" viewBox="0 0 24 24" className="block relative w-[22px] box-border flex-none aspect-square overflow-hidden">
                    <use href="#3559153988" className="box-border" />
                  </svg>
                </button>
              </div>
              <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-8 p-[16px_20px_32px]">
                <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-1">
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
                  <div className="relative box-border flex-none">
                    <div tabIndex={0} className="cursor-pointer flex relative w-min h-min box-border items-center content-center justify-start gap-0 p-[10px_4px]">
                      <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                        <p dir="auto" className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] leading-[44px] min-[810px]:leading-[48.4px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] box-border m-0", s.body)}>
                          {f["button-text-6"] && linkFor(f["button-link-6"]) && (<a href={linkFor(f["button-link-6"])} className={cn("text-white font-[family-name:Anton,'Anton_Placeholder',sans-serif] text-[40px] min-[810px]:text-[44px] leading-[44px] min-[810px]:leading-[48.4px] tracking-[-0.8px] min-[810px]:tracking-[-0.88px] whitespace-pre box-border no-underline [transition:color_0.2s_cubic-bezier(0.44,0,0.56,1)]", s.button)}>{f["button-text-6"]}</a>)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex relative w-full h-min box-border flex-none flex-col items-start content-start justify-start gap-4">
                  <div className="relative box-border flex-none">
                    {f["button-text-7"] && linkFor(f["button-link-7"]) && (<a href={linkFor(f["button-link-7"])} className={cn("font-[family-name:sans-serif] text-[12px] flex relative w-min h-min box-border items-center content-center justify-center gap-[14px] p-[6px_6px_6px_22px] overflow-clip bg-white rounded-[100px] no-underline", s.button)}>
                      <div className="whitespace-pre flex relative box-border flex-none flex-col justify-start">
                        <p dir="auto" className={cn("text-[#121110] font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-semibold text-[15px] leading-[18px] box-border m-0", s.body)}>{f["button-text-7"]}</p>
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
                      {f["button-text-8"] && linkFor(f["button-link-8"]) && (<a href={linkFor(f["button-link-8"])} target="_blank" rel="noopener noreferrer" className={cn("text-white font-[family-name:'Instrument_Sans','Instrument_Sans_Placeholder',sans-serif] font-medium text-[14px] leading-[18.2px] whitespace-pre box-border no-underline [transition:color_0.2s_cubic-bezier(0.44,0,0.56,1)]", s.button)}>{f["button-text-8"]}</a>)}
                    </p>
                  </div>
                </div>
              </div>
            </section>
            );
          case "section":
            return (
              <section key={id} id={id} style={{ backgroundColor: f["background-color"] || undefined }} className={cn("", s.section)}>
              <div id="svg-templates" aria-hidden="true" className="absolute bottom-0 left-0 w-0 h-0 box-border overflow-hidden z-0">
                {"\n"}
                <img id="1626258588" role="presentation" className="block box-border overflow-hidden" src="/assets/classic/vector-2.svg" alt="" />
                {"\n"}
                <img id="841951637" role="presentation" className="block box-border overflow-hidden" src="/assets/classic/vector-3.svg" alt="" />
                {"\n"}
                <img id="4119102008" role="presentation" className="block box-border overflow-hidden" src="/assets/classic/vector-4.svg" alt="" />
                {"\n"}
                <img id="465907804" role="presentation" className="block box-border overflow-hidden" src="/assets/classic/vector-5.svg" alt="" />
                {"\n"}
                <img id="942143898" role="presentation" className="block box-border overflow-hidden" src="/assets/classic/vector-6.svg" alt="" />
                {"\n"}
                <img id="1426455308" role="presentation" className="block box-border overflow-hidden" src="/assets/classic/vector-7.svg" alt="" />
                {"\n"}
                <img id="4153440109" role="presentation" className="block box-border overflow-hidden" src="/assets/classic/vector-8.svg" alt="" />
                {"\n"}
                <img id="3559153988" role="presentation" className="block box-border overflow-hidden" src="/assets/classic/vector-9.svg" alt="" />
                {"\n"}
                <img id="3642559178" role="presentation" className="block box-border overflow-hidden" src="/assets/classic/vector-10.svg" alt="" />
                {"\n"}
              </div>
            </section>
            );
          default: {
            const Heading = id === "hero" ? "h1" : "h2";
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
