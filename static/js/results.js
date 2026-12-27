import {svgNode} from "./track.js";
const host=document.querySelector("#results");
function node(tag,text="",cls=""){const n=document.createElement(tag);n.textContent=text;if(cls)n.className=cls;return n;}
function panel(title){const s=node("section","","panel");s.append(node("h2",title));host.append(s);return s;}
function tableBox(s,cols,rows){
  const scroll=node("div","","scroll"), t=node("table"), head=t.createTHead().insertRow(), body=t.createTBody();
  for(const col of cols){
    const header=node("th",col);
    header.scope="col";
    head.append(header);
  }
  for(const r of rows){
    const tr=body.insertRow();
    r.forEach((v,i)=>{
      const cell=tr.insertCell();
      cell.dataset.label=cols[i];
      cell.textContent=v??"—";
    });
  }
  scroll.append(t);s.append(scroll);
}
const decimal=v=>typeof v==="number"&&!Number.isInteger(v)?v.toFixed(3):v;
function sourced(s,text){s.append(node("p",text,"source"));}
function show(s,tab){tableBox(s,tab.columns,tab.rows.map(r=>r.map(decimal)));}
function chartBox(parent,title){
  const fig=node("figure");fig.append(node("figcaption",title));const svg=svgNode("svg",{role:"img","aria-label":title,viewBox:"0 0 470 215"});fig.append(svg);parent.append(fig);return svg;
}
function plotHistogram(parent,data){
  const svg=chartBox(parent,"Neural8 · signed errors in 10 bp bins");
  const left=46, bottom=164, width=400, height=125;
  const maximum=Math.max(...data.start,...data.end), step=width/(data.edges.length-1);
  const add=(tag,attrs,txt)=>svg.appendChild(svgNode(tag,attrs,txt));
  for(const v of [0,maximum])add("text",{x:left-4,y:bottom-v/maximum*height+4,"text-anchor":"end"},String(v));
  add("line",{x1:left,x2:left+width,y1:bottom,y2:bottom,class:"axis"});
  for(const [field,cls] of [["start","series-a"],["end","series-b"]]){
    let d="";data[field].forEach((v,i)=>{const x=left+i*step,y=bottom-v/maximum*height;d+=(i===0?"M":"L")+x+" "+y+"H"+(x+step);});
    add("path",{d,fill:"none",stroke:cls==="series-a"?"var(--accent)":"var(--blue)","stroke-width":2,"stroke-dasharray":field==="end"?"5 2":"none"});
  }
  for(const i of [0,Math.floor(data.edges.length/2),data.edges.length-1])add("text",{x:left+i*step,y:183,"text-anchor":"middle"},String(data.edges[i]));
  add("text",{x:left,y:20},"Pairs");add("text",{x:250,y:204,"text-anchor":"middle"},"Signed boundary error (bp)");
}
function barChart(parent, title, rows, axis) {
  const svg = chartBox(parent, title);
  const add = (tag, attrs, text) => svg.appendChild(svgNode(tag, attrs, text));
  for (const value of [0, 0.5, 1]) {
    const y = 164 - value * 128;
    add("line", {x1:42, x2:458, y1:y, y2:y, class:"axis"});
    add("text", {x:37, y:y+4, "text-anchor":"end"}, String(value));
  }
  rows.forEach(([label, value], i) => {
    const x = 42 + (i + 0.5) * 416 / rows.length;
    const height = value * 128;
    const rect = add("rect", {x:x-17, y:164-height, width:34, height, class:"series-a"});
    rect.append(svgNode("title", {}, label + " bp · " + value.toFixed(3)));
    add("text", {x, y:158-height, "text-anchor":"middle"}, value.toFixed(3));
    add("text", {x, y:184, "text-anchor":"middle"}, label);
  });
  add("text", {x:250, y:205, "text-anchor":"middle"}, axis);
}

async function render() {
  const [summary, hist] = await Promise.all(["results_summary", "boundary_hist"].map(async file => {
    const response = await fetch("/data/" + file + ".json");
    if (!response.ok) throw Error();
    return response.json();
  }));
  const t = summary.tables;
  host.replaceChildren();
  let s = panel("Balanced-window classification");
  show(s, t["Table 2"]);
  sourced(s, "Table 2 · Sampled 200 bp windows on chr19–22. Learned models use a 0.5 cutoff. A dash marks an unreported metric.");

  s = panel("Validation-selected settings");
  const p = t["Table 3"].settings;
  tableBox(s, ["Window / stride (bp)", "Threshold", "Merge gap (bp)", "Geometry", "Minimum length (bp)"],
    [[p.window+" / "+p.stride, p.threshold, p.merge_gap, p.geometry === "center" ? "Centre" : p.geometry, p.min_region_length]]);
  show(s, t["Table 3"]);
  sourced(s, "Table 3 · Validation scores on chr17–18. Both searches selected the same window score cutoff, geometry and minimum length. The 100 bp merge gap was fixed.");

  s = panel("Region precision and recall");
  show(s, t["Table 4"]);
  sourced(s, "Table 4 · Primary models on 4,522 reference islands. P denotes precision and R denotes recall. Strict matching requires intersection over union (IoU) ≥ 0.50. Loose matching requires positive overlap.");

  s = panel("Overlap requirements");
  show(s, t["Table S6"]);
  sourced(s, "Supplementary Table S6 · Greedy one-to-one matching is repeated at each cutoff with fixed predictions. Compact denotes Compact LightGBM.");

  s = panel("Results by chromosome");
  show(s, t["Table 5"]);
  sourced(s, "Table 5 · Macro gives each chromosome equal weight. Pooled metrics use the combined counts. A dash indicates that no count applies.");

  s = panel("Matched boundary errors");
  const models = Object.entries(summary.models);
  tableBox(s, ["Model", "Pairs", "Signed start (bp)", "Signed end (bp)", "Abs. start / end (bp)", "Both within 100 bp", "% of pairs", "% of all islands"],
    models.map(([name, model]) => {
      const b = model.boundary, count = b.within["100"];
      return [name, b.pairs, ...b.signed, b.absolute.join(" / "), count,
        (100*count/b.pairs).toFixed(2), (100*count/model.islands).toFixed(2)];
    }));
  const grid = node("div", "", "chart-grid");
  s.append(grid);
  plotHistogram(grid, hist);
  const neural = summary.models.Neural8.boundary;
  barChart(grid, "Neural8 · fraction with both endpoints within tolerance",
    Object.entries(neural.within).map(([bp, n]) => [bp, n/neural.pairs]), "Tolerance (bp)");
  s.append(node("p", "Solid line · start error   /   Dashed line · end error. The plot omits 286 start and 290 end errors outside ±300 bp.", "legend"));
  sourced(s, "Table 6 and Supplementary Table S13 · Median errors use each model’s own positive-overlap matches. Signed error equals predicted minus reference position. The all-island percentage counts missed islands as failures. Both charts show Neural8 (Figure S2).");
  const a = summary.paired.Neural8, b = summary.paired["Compact LightGBM"];
  sourced(s, "Figure 3 and Supplementary Table S14 · Among the " + a.pairs.toLocaleString("en-US") +
    " islands matched by both models, median absolute start / end errors were " + a.absolute.join(" / ") +
    " bp for Neural8 and " + b.absolute.join(" / ") + " bp for Compact LightGBM.");

  s = panel("Recovery by island length");
  barChart(s, "Neural8 · loose recall by reference island length",
    summary.length.map(row => [row.label, row.recall]), "Reference island length (bp)");
  tableBox(s, ["Length (bp)", "Islands", "Neural8 recovered", "Neural8 recall"],
    summary.length.map(r => [r.label, r.islands, r.recovered, r.recall.toFixed(3)]));
  sourced(s, "Supplementary Table S8 · Recall is the fraction of reference islands with a positive-overlap match in each length group.");
}
render().catch(()=>{
  const error=node("p","The benchmark files could not be loaded. Refresh this page to try again.");
  error.setAttribute("role","alert");
  host.replaceChildren(error);
}).finally(()=>host.setAttribute("aria-busy","false"));
