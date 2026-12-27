import {api} from "./api.js";
import {siteConfig} from "./site-config.js";

function addText(parent, tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

function showCredits() {
  const host = document.getElementById("team-members");
  const {developer, supervisor, coSupervisor, university} = siteConfig;
  for (const [role, person] of [["Software", developer], ["Supervision", supervisor], ["Supervision", coSupervisor]]) {
    if (!person.name) continue;
    const card = document.createElement("article");
    card.className = "person";
    addText(card, "small", role);
    addText(card, "h3", person.name);
    if (person === developer) addText(card, "p", university);
    host.append(card);
  }
  document.getElementById("team").hidden = !host.childElementCount;
}

function showCitation() {
  const {paperTitle, paperAuthors} = siteConfig;
  const entry = document.getElementById("paper-citation");
  entry.append(paperAuthors + ". ");
  addText(entry, "cite", paperTitle);
  entry.append(".");
  document.getElementById("citation").hidden = false;
}

showCredits();
showCitation();

api("config").then(({parameters: p, limits: l}) => {
  document.getElementById("window-method").textContent =
    `Score full ${p.window} bp windows every ${p.stride} bp. Skip a window when more than ${p.max_ambiguous_fraction * 100}% of its bases are ambiguous.`;
  document.getElementById("hit-method").textContent = `A score at or above ${p.threshold} makes a window a hit.`;
  document.getElementById("region-method").textContent =
    `Join overlapping hit windows and bridge gaps between window edges of up to ${p.merge_gap} bp. Take the centres of the outermost hits as boundaries. Keep spans of at least ${p.min_region_length} bp.`;
  document.getElementById("limits").textContent =
    `Submit up to ${l.max_records} records with at most ${l.max_bases.toLocaleString()} bases in total. Each record needs at least ${l.min_bases} bases. The JSON request body limit is ${l.max_body_bytes.toLocaleString()} bytes.`;
}).catch(() => {
  document.getElementById("limits").textContent = "The server limits could not be loaded. Refresh this page to try again.";
});
