
function brandLogo(product) {
  const brand = BRAND_LOGOS[product.brand];

  const marks = {
    "PlayStation": "PS",
    "Xbox": "X",
    "Steam": "STEAM",
    "Roblox": "ROBLOX",
    "Apple": "●",
    "Google Play": "▶",
    "STC": "stc",
    "Mobily": "mobily",
    "Zain": "zain",
    "Amazon": "amazon"
  };

  const mark = marks[product.brand] || product.brand;
  const color = brand ? brand.color : "#A78BFA";
  const background = brand ? brand.background : "rgba(140,90,255,.12)";

  return `
    <div class="brand-logo-wrap" style="
      background:${background};
      color:${color};
      width:150px;
      height:85px;
      display:flex;
      align-items:center;
      justify-content:center;
      border-radius:16px;
      font-family:Arial,sans-serif;
      font-weight:900;
      font-size:${product.brand === "Steam" || product.brand === "Roblox" ? "23px" : "42px"};
      letter-spacing:1px;
      text-transform:uppercase;
    ">
      ${escapeHTML(mark)}
    </div>`;
}
