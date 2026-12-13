// HomeFix Cost Calculator
// Ranges are the published 2026 US installed-price ranges from the
// HomeFix USA cost guides linked below. Estimates only, not quotes.

const JOBS = {
  painting: {
    name: "Interior painting",
    qtyLabel: "Area to paint (sq ft)",
    low: 2, high: 6, unit: "sq ft",
    note: "Pros usually charge $2-$6 per square foot. A single room typically runs $400-$1,600 (average about $1,100); a full interior job is often $2,000-$6,000.",
    guide: "https://us-home-fix.blogspot.com/2026/11/interior-house-painting-cost-in-us-what.html"
  },
  laminate: {
    name: "Laminate flooring",
    qtyLabel: "Floor area (sq ft)",
    low: 3, high: 8, unit: "sq ft",
    note: "Installed laminate typically costs $3-$8 per square foot including materials and labor. A 1,000 sq ft home usually lands between $3,000 and $8,000.",
    guide: "https://us-home-fix.blogspot.com/2026/11/laminate-flooring-installation-cost-in.html"
  },
  windows: {
    name: "Window replacement",
    qtyLabel: "Number of windows",
    low: 300, high: 1200, unit: "window",
    note: "Installed windows typically cost $300-$1,200 each including the window and labor. Most standard windows fall between $400 and $800; large or custom units run $1,000-$1,200 or more.",
    guide: "https://us-home-fix.blogspot.com/2026/11/window-replacement-cost-in-us-what.html"
  },
  roof: {
    name: "Roof replacement (asphalt shingle)",
    qtyLabel: "Roof area (sq ft)",
    low: 4, high: 7, unit: "sq ft",
    note: "Asphalt shingle roofs typically cost $4-$7 per square foot installed. A standard roof on a typical single-family home usually runs $8,000-$12,000; most full replacements land between $5,000 and $15,000.",
    guide: "https://us-home-fix.blogspot.com/2026/11/roof-replacement-cost-in-us-what.html"
  },
  countertop: {
    name: "Countertop replacement",
    qtyLabel: "Countertop area (sq ft)",
    low: 50, high: 150, unit: "sq ft",
    note: "Installed countertops typically cost $50-$150 per square foot including the slab, cutting and installation. An average kitchen usually totals $2,000-$5,000.",
    guide: "https://us-home-fix.blogspot.com/2026/11/countertop-replacement-cost-in-us.html"
  }
};

const jobSel = document.getElementById("job");
const qtyInput = document.getElementById("qty");
const qtyLabel = document.getElementById("qtyLabel");
const slip = document.getElementById("slip");

function money(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

function syncLabel() {
  qtyLabel.textContent = JOBS[jobSel.value].qtyLabel;
}

function estimate() {
  const job = JOBS[jobSel.value];
  const qty = Math.max(1, Number(qtyInput.value) || 0);
  document.getElementById("slipJob").textContent =
    job.name + " - " + qty.toLocaleString("en-US") + " " + job.unit;
  document.getElementById("slipRange").textContent =
    money(qty * job.low) + " - " + money(qty * job.high);
  document.getElementById("slipNote").textContent = job.note;
  document.getElementById("slipLink").href = job.guide;
  slip.hidden = false;
}

jobSel.addEventListener("change", syncLabel);
document.getElementById("calc").addEventListener("click", estimate);
qtyInput.addEventListener("keydown", (e) => { if (e.key === "Enter") estimate(); });
syncLabel();
