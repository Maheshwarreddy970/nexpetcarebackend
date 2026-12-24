const fs=require("node:fs");const read=f=>fs.readFileSync(f,"utf8").replaceAll("\r\n","\n");const write=(f,s)=>fs.writeFileSync(f,s);const edit=(f,fun)=>write(f,fun(read(f)));

edit("src/components/page-preview.tsx",s=>s
.replace('    const update = () => {\n      const box = el.getBoundingClientRect();',`    let last: DOMRect | undefined;
    const update = () => {
      const box = el.getBoundingClientRect();`)
.replace(/      setRect\(\n        new DOMRect\([\s\S]*?      measure\(\{/,`      const next = new DOMRect(box.x + doc.documentElement.scrollLeft,box.y + doc.documentElement.scrollTop,box.width,box.height);
      const resized = !last || last.width !== next.width || last.height !== next.height;
      if (last && !resized && last.x===next.x && last.y===next.y) return;
      last=next;
      setRect(next);
      if(resized) measure({`)
.replace('export type PreviewProps = {',`// A template can wrap its sections or contain other elements with IDs.
function sectionAt(event: MouseEvent | DragEvent, sections: PageData["sections"]) {
  let element = event.target as HTMLElement | null;
  const content = element?.closest("#content");
  if(!content) return null;
  while(element && element!==content){
    if(element.id && Object.hasOwn(sections,element.id)) return element;
    element=element.parentElement;
  }
  return null;
}

export type PreviewProps = {`)
.replace(/      const block = \(event.target as HTMLElement\).closest<HTMLElement>\([\s\S]*?select\?\.\(block.id\);/,`      const block = sectionAt(event, page.sections);
      if (block) select?.(block.id);`)
.replace(/      const next = \(event.target as HTMLElement\).closest<HTMLElement>\([\s\S]*?      if \(!next \|\| !Object.hasOwn\(page.sections, next.id\)\) return;/,`      const next = sectionAt(event,page.sections);
      if (target !== next) clear();
      if (!next) return;`)
.replace('    mount.classList.toggle("selectable", !!select);','    mount.classList.toggle("selectable", !!select);\n    if (!select) return;')
.replace('      if (block) select?.(block.id);','      if (block) select(block.id);')
)
edit("src/components/page-editor.tsx",s=>s
.replace('      data-embedded={props.embedded}\n','')
.replace('          className="tool sample-reset"','          className="tool"')
.replace('  return (\n    <div\n      className="editor"', '  const Canvas = props.embedded ? "div" : "main";\n  return (\n    <div\n      className="editor"')
.replace('        <div className="editor-stage">','        <Canvas className="editor-stage" aria-label="Website canvas">')
.replace('        </div>\n        <aside\n          className="inspector editor-side"','        </Canvas>\n        <aside\n          className="inspector editor-side"')
.replace('        setSelected(sectionOrder(restored)[0] || "");\n        setAdding(!sectionOrder(restored).length);','        const first = sectionOrder(restored)[0];\n        setSelected(first || "");\n        setAdding(!first);')
.replace('              <button\n                type="button"\n                className="button"\n                onClick={() => {\n                  setFocus(false);','              <button\n                type="button"\n                className="button"\n                onClick={() => {\n                  setFocus(false);')
)
edit("src/components/showcase.tsx",s=>s.replace('      ([entry]) => {\n        if (entry.isIntersecting) {\n          setActive(true);\n          observer.disconnect();\n        }\n      },','      ([entry]) => setActive(entry.isIntersecting),'))
edit("tests/browser.mjs",s=>s.replace('    assert.equal(\n      await input("Heading").evaluate((n) => n === document.activeElement),\n      true,\n    );','    await p.waitForFunction(()=>document.activeElement?.closest("[data-field]")?.getAttribute("data-field")==="heading");'))

