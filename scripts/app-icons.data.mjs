/**
 * The icons of the Open apps and of Odoo's own: one entry per app, in the order of
 * the sheet. The Pro apps and Open Style have the ring: RING_ICONS, at the end.
 *
 *   label    the app's name
 *   object   what the symbol shows: one idea. Drawn by us, never traced.
 *   colors   exactly two of one family: a dark and a light tone, at most about
 *            60 degrees of hue apart. People find an app by its colour, so an
 *            Odoo app stays near a colour of Odoo's own icon, and apps that
 *            often stand together differ in hue, or in lightness and shape.
 *   draw     the symbol as SVG on a 512 px canvas, from the two colours and
 *            `gap`, which cuts out whatever lies under it
 *   replaces the `web_icon` of the Odoo menu that gets this picture
 *   install  the modules `--install` copies the PNG into
 *
 * The rules: chunky flat shapes with round corners, white between two shapes
 * that meet, about 310 units wide or high, readable at 24 px. No outlines,
 * gloss, shadow, letters or small details. White is always a gap, never paint:
 * the tile behind the symbol shows through.
 */

/** A shape that lies on another one: a gap of 16 units around it. */
const over = (gap) => `stroke="${gap}" stroke-width="32" stroke-linejoin="round" paint-order="stroke"`;
/** A straight shape with its corners rounded. */
const round = (color, width) => `fill="${color}" stroke="${color}" stroke-width="${width}" stroke-linejoin="round"`;
/** An open line, such as a tick or a handle. */
const line = (color, width) => `fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;

const cog = () => {
  const at = (r, x) => `${(256 + r * Math.cos(x)).toFixed(1)} ${(256 + r * Math.sin(x)).toFixed(1)}`;
  const step = Math.PI / 4;
  const tooth = (i) => [[110, -0.29], [136, -0.17], [136, 0.17], [110, 0.29]].map(([r, x]) => at(r, (i + x) * step)).join("L");
  return `M${[0, 1, 2, 3, 4, 5, 6, 7].map(tooth).join("L")}Z`;
};

export const ICONS = {
  "open-accounting": {
    label: "Open Accounting",
    object: "a calculator",
    colors: ["#465ea7", "#97c2f0"],
    replaces: "account,static/description/icon.png",
    install: ["odoo-open-accounting/pan_accounting", "odoo-open-accounting/pan_accounting_prepare", "odoo-open-accounting/pan_l10n_nl_books"],
    draw: (a, b, gap) =>
      `<rect x="128" y="100" width="256" height="312" rx="62" fill="${a}"/><rect x="172" y="146" width="168" height="76" rx="24" fill="${b}"/>` +
      `<circle cx="204" cy="282" r="25" fill="${gap}"/><circle cx="308" cy="282" r="25" fill="${gap}"/><circle cx="204" cy="354" r="25" fill="${gap}"/><circle cx="308" cy="354" r="25" fill="${b}"/>`,
  },
  "open-sign": {
    label: "Open Sign",
    object: "a fountain pen over a signature",
    colors: ["#00697b", "#69c8b6"],
    install: ["odoo-open-sign/pan_sign"],
    draw: (a, b, gap) =>
      `<path d="M112 372c44-52 78-60 80-26s38 22 66-2 38 30 142 6" ${line(b, 38)}/>` +
      `<g transform="rotate(38 270 220)"><path fill="${a}" stroke="${gap}" stroke-width="16" d="M222 92h96a22 22 0 0 1 22 22v110q0 26-14 52l-44 80q-12 18-24 0l-44-80q-14-26-14-52V114a22 22 0 0 1 22-22z"/>` +
      `<path d="M200 152h140" stroke="${gap}" stroke-width="16"/><circle cx="270" cy="236" r="20" fill="${gap}"/><path d="M270 236v110" stroke="${gap}" stroke-width="12"/></g>`,
  },
  "open-helpdesk": {
    label: "Open Helpdesk",
    object: "a lifebuoy",
    colors: ["#269380", "#b6cf8b"],
    install: ["odoo-open-helpdesk/pan_helpdesk"],
    draw: (a, b, gap) =>
      `<g fill="none" stroke-width="80" transform="rotate(31.19 256 256)"><circle cx="256" cy="256" r="112" stroke="${a}"/>` +
      `<circle cx="256" cy="256" r="112" stroke="${gap}" stroke-width="82" stroke-dasharray="86 89.93" stroke-dashoffset="16"/>` +
      `<circle cx="256" cy="256" r="112" stroke="${b}" stroke-dasharray="54 121.93"/></g>`,
  },
  "open-documents": {
    label: "Open Documents",
    object: "a folder",
    colors: ["#395987", "#65b7da"],
    install: ["odoo-open-documents/pan_documents"],
    draw: (a, b, gap) =>
      `<path fill="${a}" d="M104 168a46 46 0 0 1 46-46h58q22 0 36 15l16 17h102a46 46 0 0 1 46 46v90H104z"/>` +
      `<rect x="96" y="208" width="320" height="190" rx="50" fill="${b}" stroke="${gap}" stroke-width="16"/>`,
  },
  "open-field-service": {
    label: "Open Field Service",
    object: "a crossed wrench and screwdriver",
    colors: ["#725195", "#dd99bf"],
    install: ["odoo-open-field-service/pan_field_service"],
    draw: (a, b, gap) =>
      `<g transform="rotate(-45 256 256)"><rect x="236" y="98" width="40" height="150" rx="16" fill="${b}"/><rect x="220" y="232" width="72" height="176" rx="34" fill="${b}"/></g>` +
      `<g transform="rotate(45 256 256)"><path fill="${a}" stroke="${gap}" stroke-width="16" d="M222 98a84 84 0 0 0-10 148v130a44 44 0 0 0 88 0V246a84 84 0 0 0-10-148v66l-34 22-34-22z"/></g>`,
  },
  "open-dashboards": {
    label: "Open Dashboards",
    object: "rising bars",
    colors: ["#dd84af", "#7d4d8c"],
    replaces: "spreadsheet_dashboard,static/description/icon.png",
    install: ["odoo-open-dashboards/pan_dashboards"],
    draw: (a, b) =>
      `<rect x="112" y="272" width="84" height="128" rx="30" fill="${a}"/><rect x="214" y="196" width="84" height="204" rx="30" fill="${a}"/>` +
      `<rect x="316" y="112" width="84" height="288" rx="30" fill="${b}"/>`,
  },
  "open-marketing-automation": {
    label: "Open Marketing Automation",
    object: "a megaphone",
    colors: ["#c03a35", "#f7a072"],
    install: ["odoo-open-marketing-automation/pan_marketing_automation", "odoo-open-marketing-automation/pan_marketing_automation_sms"],
    draw: (a, b, gap) =>
      `<g transform="rotate(-14 256 256)"><path fill="${b}" ${over(gap)} d="M176 296h70l24 96q6 28-22 28h-24q-20 0-26-20z"/>` +
      `<path fill="${a}" d="M96 214a40 40 0 0 1 40-40h66v148h-66a40 40 0 0 1-40-40z"/><path ${round(a, 20)} d="M228 180L346 110V386L228 316z"/>` +
      `<path d="M396 206a56 56 0 0 1 0 84" ${line(b, 38)}/></g>`,
  },
  "open-approvals": {
    label: "Open Approvals",
    object: "a rubber stamp",
    colors: ["#a12e62", "#f09cb5"],
    install: ["odoo-open-approvals/pan_approvals", "odoo-open-approvals/pan_approvals_purchase"],
    draw: (a, b) =>
      `<path fill="${a}" d="M256 88a72 72 0 0 1 72 72c0 40-30 54-30 92v10h50a52 52 0 0 1 52 52v24H112v-24a52 52 0 0 1 52-52h50v-10c0-38-30-52-30-92a72 72 0 0 1 72-72z"/>` +
      `<rect x="112" y="358" width="288" height="56" rx="26" fill="${b}"/>`,
  },
  "open-planning": {
    label: "Open Planning",
    object: "three shifts, one of them being dragged",
    colors: ["#587a1e", "#c0d85f"],
    install: ["pan_planning", "pan_planning_holidays", "pan_planning_project", "pan_planning_sale", "pan_project_timeline", "pan_holidays_timeline", "pan_mrp_timeline", "pan_web_gantt", "pan_web_gantt_resource"].map((m) => `odoo-open-planning/${m}`),
    draw: (a, b, gap) =>
      `<rect x="92" y="112" width="206" height="84" rx="36" fill="${b}"/><rect x="150" y="214" width="270" height="84" rx="36" fill="${a}"/><rect x="214" y="316" width="184" height="84" rx="36" fill="${b}"/>` +
      `<path d="M346 240v32M376 240v32" ${line(gap, 14)}/>`,
  },
  "open-barcode": {
    label: "Open Barcode",
    object: "a barcode under a scan line",
    colors: ["#4a60b0", "#a9bdf2"],
    install: ["odoo-open-barcode/pan_barcode", "odoo-open-barcode/pan_barcode_batch", "odoo-open-barcode/pan_barcode_mrp"],
    draw: (a, b, gap) =>
      `<path fill="${a}" d="M118 104h20a16 16 0 0 1 16 16v272a16 16 0 0 1-16 16h-20a16 16 0 0 1-16-16V120a16 16 0 0 1 16-16zM190 104h4a14 14 0 0 1 14 14v276a14 14 0 0 1-14 14h-4a14 14 0 0 1-14-14V118a14 14 0 0 1 14-14zM246 104h40a16 16 0 0 1 16 16v272a16 16 0 0 1-16 16h-40a16 16 0 0 1-16-16V120a16 16 0 0 1 16-16zM338 104h4a14 14 0 0 1 14 14v276a14 14 0 0 1-14 14h-4a14 14 0 0 1-14-14V118a14 14 0 0 1 14-14zM394 104h0a16 16 0 0 1 16 16v272a16 16 0 0 1-16 16h0a16 16 0 0 1-16-16V120a16 16 0 0 1 16-16z"/>` +
      `<rect x="66" y="232" width="380" height="48" rx="24" fill="${b}" ${over(gap)}/>`,
  },
  "open-rental": {
    label: "Open Rental",
    object: "a key",
    colors: ["#b5770e", "#f3cd5a"],
    install: ["pan_rental", "pan_rental_loyalty", "pan_rental_pos", "pan_rental_repair", "pan_rental_schedule", "pan_rental_stock", "pan_website_rental", "pan_website_rental_stock"].map((m) => `odoo-open-rental/${m}`),
    draw: (a, b, gap) =>
      `<g transform="rotate(45 256 256)"><path fill="${b}" d="M250 224h178a32 32 0 0 1 32 32v0a32 32 0 0 1-32 32h-4v34a24 24 0 0 1-48 0v-34h-26v20a24 24 0 0 1-48 0v-20h-52z"/>` +
      `<circle cx="160" cy="256" r="112" fill="${a}" ${over(gap)}/><circle cx="124" cy="256" r="34" fill="${gap}"/></g>`,
  },
  "open-quality": {
    label: "Open Quality",
    object: "a clipboard with a tick",
    colors: ["#0a7f88", "#7cdccb"],
    install: ["odoo-open-manufacturing/pan_quality", "odoo-open-manufacturing/pan_quality_mrp"],
    draw: (a, b, gap) =>
      `<rect x="116" y="112" width="280" height="308" rx="56" fill="${a}"/><rect x="184" y="76" width="144" height="76" rx="32" fill="${b}" ${over(gap)}/>` +
      `<path d="M190 288l48 48 88-104" ${line(gap, 46)}/>`,
  },
  "open-shop-floor": {
    label: "Open Shop Floor",
    object: "a hard hat",
    colors: ["#e8892f", "#97401f"],
    install: ["odoo-open-manufacturing/pan_shop_floor", "odoo-open-manufacturing/pan_shop_floor_cost", "odoo-open-manufacturing/pan_shop_floor_quality"],
    draw: (a, b, gap) =>
      `<path fill="${a}" d="M116 322v-26a140 140 0 0 1 280 0v26z"/>` +
      `<path fill="${a}" ${over(gap)} d="M236 122h40a26 26 0 0 1 26 26v128a26 26 0 0 1-26 26h-40a26 26 0 0 1-26-26V148a26 26 0 0 1 26-26z"/>` +
      `<rect x="80" y="318" width="352" height="66" rx="33" fill="${b}" ${over(gap)}/>`,
  },
  "open-engineering-changes": {
    label: "Open Engineering Changes",
    object: "a drawing compass and its arc",
    colors: ["#5a489f", "#b9a9f0"],
    install: ["odoo-open-manufacturing/pan_plm", "odoo-open-manufacturing/pan_plm_quality"],
    draw: (a, b, gap) =>
      `<path d="M100 330a190 190 0 0 0 312 0" ${line(b, 38)}/>` +
      `<g fill="none" stroke-linecap="round"><path d="M256 172L160 404M256 172l96 232" stroke="${gap}" stroke-width="80"/><path d="M256 172L160 404M256 172l96 232" stroke="${a}" stroke-width="48"/></g>` +
      `<rect x="236" y="76" width="40" height="70" rx="18" fill="${a}"/><circle cx="256" cy="172" r="58" fill="${a}"/><circle cx="256" cy="172" r="22" fill="${gap}"/>`,
  },
  "open-appointments": {
    label: "Open Appointments",
    object: "a reception bell",
    colors: ["#1f83c4", "#9adcf2"],
    install: ["odoo-open-appointments/pan_appointments"],
    draw: (a, b) =>
      `<rect x="220" y="108" width="72" height="46" rx="22" fill="${b}"/><rect x="238" y="140" width="36" height="40" fill="${b}"/>` +
      `<path fill="${a}" d="M104 312a152 146 0 0 1 304 0q0 18-18 18H122q-18 0-18-18z"/><rect x="84" y="348" width="344" height="60" rx="30" fill="${b}"/>`,
  },
  "open-timesheets": {
    label: "Open Timesheets",
    object: "an hourglass",
    colors: ["#7d5038", "#e6bd8c"],
    install: ["odoo-open-timesheets/pan_timesheets", "odoo-open-timesheets/pan_timesheets_sale"],
    draw: (a, b, gap) =>
      `<rect x="120" y="84" width="272" height="56" rx="27" fill="${a}"/><rect x="120" y="372" width="272" height="56" rx="27" fill="${a}"/>` +
      `<path ${round(b, 20)} d="M158 166h196v18c0 42-44 56-72 72 28 16 72 30 72 72v18H158v-18c0-42 44-56 72-72-28-16-72-30-72-72z"/>` +
      `<path ${round(a, 16)} d="M256 296c14 14 52 22 62 40H194c10-18 48-26 62-40z"/>`,
  },
  "my-work": {
    label: "My Work",
    object: "a ticked box",
    colors: ["#f0bb52", "#c96736"],
    draw: (a, b, gap) =>
      `<rect x="112" y="140" width="256" height="256" rx="66" fill="${a}"/>` +
      `<path d="M190 258l58 58 136-162" ${line(gap, 74)}/>` +
      `<path d="M190 258l58 58 136-162" ${line(b, 42)}/>`,
  },
  "spreadsheets": {
    label: "Spreadsheets",
    object: "a table",
    colors: ["#4e925a", "#01614d"],
    replaces: "spreadsheet_oca,static/description/icon.png",
    draw: (a, b) =>
      `<path fill="${b}" d="M168 112h176a56 56 0 0 1 56 56v26H112v-26a56 56 0 0 1 56-56z"/>` +
      `<path fill="${a}" d="M112 210h85v87h-85zM213 210h86v87h-86zM315 210h85v87h-85zM112 313h85v87h-29a56 56 0 0 1-56-56zM213 313h86v87h-86zM315 313h85v31a56 56 0 0 1-56 56h-29z"/>`,
  },
  "odoo-discuss": {
    label: "Discuss",
    object: "two speech bubbles",
    colors: ["#d76549", "#f1bd73"],
    replaces: "mail,static/description/icon.png",
    draw: (a, b, gap) =>
      `<rect x="222" y="116" width="184" height="164" rx="58" fill="${b}"/>` +
      `<path fill="${a}" stroke="${gap}" stroke-width="16" d="M158 170h122a56 56 0 0 1 56 56v62a56 56 0 0 1-56 56h-44l-54 50q-14 10-14-8v-42h-10a56 56 0 0 1-56-56v-62a56 56 0 0 1 56-56z"/>`,
  },
  "odoo-contacts": {
    label: "Contacts",
    object: "a person",
    colors: ["#c6706e", "#f5b488"],
    replaces: "contacts,static/description/icon.png",
    draw: (a, b) =>
      `<circle cx="256" cy="182" r="74" fill="${b}"/>` +
      `<path fill="${a}" d="M112 372c0-62 60-100 144-100s144 38 144 100c0 18-10 28-28 28H140c-18 0-28-10-28-28z"/>`,
  },
  "odoo-apps": {
    label: "Apps",
    object: "four blocks, one of them round",
    colors: ["#9d99ed", "#4160a7"],
    replaces: "base,static/description/modules.png",
    draw: (a, b) =>
      `<rect x="112" y="112" width="134" height="134" rx="42" fill="${a}"/><circle cx="333" cy="179" r="70" fill="${b}"/>` +
      `<rect x="112" y="266" width="134" height="134" rx="42" fill="${a}"/><rect x="266" y="266" width="134" height="134" rx="42" fill="${a}"/>`,
  },
  "odoo-settings": {
    label: "Settings",
    object: "a cogwheel",
    colors: ["#5d6b72", "#b9c6cc"],
    replaces: "base,static/description/settings.png",
    draw: (a, b, gap) =>
      `<path ${round(a, 28)} d="${cog()}"/>` +
      `<circle cx="256" cy="256" r="68" fill="${gap}"/><circle cx="256" cy="256" r="48" fill="${b}"/>`,
  },
  "odoo-calendar": {
    label: "Calendar",
    object: "a calendar page with one marked day",
    colors: ["#e67d89", "#873761"],
    replaces: "calendar,static/description/icon.png",
    draw: (a, b, gap) =>
      `<path fill="${a}" d="M104 226h304v122a58 58 0 0 1-58 58H162a58 58 0 0 1-58-58z"/><path fill="${b}" d="M162 126h188a58 58 0 0 1 58 58v26H104v-26a58 58 0 0 1 58-58z"/>` +
      `<rect x="156" y="88" width="42" height="74" rx="21" fill="${b}" ${over(gap)}/><rect x="314" y="88" width="42" height="74" rx="21" fill="${b}" ${over(gap)}/>` +
      `<rect x="272" y="278" width="80" height="80" rx="26" fill="${gap}"/>`,
  },
  "odoo-todo": {
    label: "To-do",
    object: "a round checkbox with a tick",
    colors: ["#00627a", "#5fcca1"],
    replaces: "project_todo,static/description/icon.png",
    draw: (a, b, gap) =>
      `<circle cx="250" cy="266" r="118" fill="none" stroke="${a}" stroke-width="50"/>` +
      `<path d="M200 252l52 52 146-164" ${line(gap, 80)}/><path d="M200 252l52 52 146-164" ${line(b, 48)}/>`,
  },
  "odoo-crm": {
    label: "CRM",
    object: "a sales funnel",
    colors: ["#4cbdad", "#0a5a64"],
    replaces: "crm,static/description/icon.png",
    draw: (a, b) =>
      `<path fill="${a}" d="M130 108h252c30 0 44 32 26 56l-34 44H138l-34-44c-18-24-4-56 26-56zM150 224h212l-50 66H200z"/>` +
      `<path fill="${b}" d="M208 306h96v64q0 14-12 21l-58 32q-26 12-26-16z"/>`,
  },
  "odoo-sales": {
    label: "Sales",
    object: "a price tag on top of another",
    colors: ["#eb8649", "#a03f40"],
    replaces: "sale_management,static/description/icon.png",
    draw: (a, b, gap) =>
      `<path fill="${b}" transform="translate(-44 -14) rotate(42 256 256) translate(28 24) scale(.88)" d="M242 92q14-14 28 0l68 68q14 14 14 34v176a46 46 0 0 1-46 46H206a46 46 0 0 1-46-46V194q0-20 14-34z"/>` +
      `<g transform="translate(22 14) rotate(42 256 256) translate(28 24) scale(.88)"><path fill="${a}" ${over(gap)} d="M242 92q14-14 28 0l68 68q14 14 14 34v176a46 46 0 0 1-46 46H206a46 46 0 0 1-46-46V194q0-20 14-34z"/><circle cx="256" cy="186" r="28" fill="${gap}"/></g>`,
  },
  "odoo-point-of-sale": {
    label: "Point of Sale",
    object: "a shop with a striped awning",
    colors: ["#e9c354", "#8d4d29"],
    replaces: "point_of_sale,static/description/icon.png",
    draw: (a, b, gap) =>
      `<path fill="${a}" d="M96 104h56v96a28 28 0 0 1-56 0zM228 104h56v96a28 28 0 0 1-56 0zM360 104h56v96a28 28 0 0 1-56 0z"/><path fill="${b}" d="M162 104h56v96a28 28 0 0 1-56 0zM294 104h56v96a28 28 0 0 1-56 0z"/>` +
      `<path fill="${b}" d="M122 248h268v116a44 44 0 0 1-44 44H166a44 44 0 0 1-44-44z"/><path fill="${gap}" d="M268 300q0-16 16-16h48q16 0 16 16v108h-80z"/>`,
  },
  "odoo-website": {
    label: "Website",
    object: "a globe with a cursor",
    colors: ["#3db6cf", "#225b9f"],
    replaces: "website,static/description/icon.png",
    draw: (a, b, gap) =>
      `<circle cx="240" cy="240" r="138" fill="${a}"/><g fill="none" stroke="${gap}" stroke-width="16"><ellipse cx="240" cy="240" rx="62" ry="138"/><path d="M100 240h280"/></g>` +
      `<path fill="${b}" ${over(gap)} d="M278 260l138 52q20 9 2 20l-52 32-32 52q-11 18-20-2l-52-138q-5-21 16-16z"/>`,
  },
  "odoo-elearning": {
    label: "eLearning",
    object: "a graduation cap",
    colors: ["#6b3e85", "#a6aff1"],
    replaces: "website_slides,static/description/icon.png",
    draw: (a, b) =>
      `<path fill="${b}" d="M148 278l94 47q14 7 28 0l94-47v62c0 38-54 60-108 60s-108-22-108-60z"/><path d="M410 236v104" ${line(b, 30)}/>` +
      `<path fill="${a}" d="M242 109q14-7 28 0l154 77q22 12 0 24l-154 77q-14 7-28 0L88 210q-22-12 0-24z"/>`,
  },
  "odoo-live-chat": {
    label: "Live Chat",
    object: "a headset",
    colors: ["#e37a86", "#7f3c6b"],
    replaces: "im_livechat,static/description/icon.png",
    draw: (a, b, gap) =>
      `<path d="M126 290v-46a130 130 0 0 1 260 0v46M379 340c0 48-34 72-96 72" ${line(b, 36)}/>` +
      `<rect x="88" y="244" width="90" height="132" rx="42" fill="${a}" ${over(gap)}/><rect x="334" y="244" width="90" height="132" rx="42" fill="${a}" ${over(gap)}/>`,
  },
  "odoo-email-marketing": {
    label: "Email Marketing",
    object: "a paper plane",
    colors: ["#5eb6e6", "#325197"],
    replaces: "mass_mailing,static/description/icon.png",
    draw: (a, b) =>
      `<path ${round(a, 24)} d="M396 112L104 216l98 58z"/><path ${round(b, 24)} d="M404 130L232 304l64 100z"/>`,
  },
  "odoo-sms-marketing": {
    label: "SMS Marketing",
    object: "a phone with a speech bubble",
    colors: ["#973f6e", "#f3abaa"],
    replaces: "mass_mailing_sms,static/description/icon.png",
    draw: (a, b, gap) =>
      `<rect x="104" y="84" width="196" height="344" rx="54" fill="${a}"/><rect x="168" y="372" width="68" height="20" rx="10" fill="${gap}"/>` +
      `<path fill="${b}" ${over(gap)} d="M270 140h86a54 54 0 0 1 54 54v44a54 54 0 0 1-54 54h-34l-48 44q-14 10-14-8v-37a54 54 0 0 1-44-53v-44a54 54 0 0 1 54-54z"/>`,
  },
  "odoo-marketing-card": {
    label: "Marketing Card",
    object: "a picture card on top of another",
    colors: ["#65c9b4", "#09707f"],
    replaces: "marketing_card,static/description/icon.png",
    draw: (a, b, gap) =>
      `<rect x="176" y="100" width="232" height="230" rx="54" transform="rotate(10 292 215)" fill="${b}"/><rect x="96" y="168" width="272" height="240" rx="56" fill="${a}" ${over(gap)}/>` +
      `<circle cx="166" cy="236" r="26" fill="${gap}"/><path fill="${gap}" stroke="${gap}" stroke-width="16" stroke-linejoin="round" d="M146 352l62-64 40 38 36-50 38 76z"/>`,
  },
  "odoo-events": {
    label: "Events",
    object: "an admission ticket with a star",
    colors: ["#c04d42", "#f3b861"],
    replaces: "event,static/description/icon.png",
    draw: (a, b, gap) =>
      `<g transform="rotate(-24 256 256)"><path fill="${a}" d="M128 160h186v192H128a42 42 0 0 1-42-42v-18a36 36 0 0 0 0-72v-18a42 42 0 0 1 42-42z"/>` +
      `<path fill="${b}" d="M330 160h54a42 42 0 0 1 42 42v18a36 36 0 0 0 0 72v18a42 42 0 0 1-42 42h-54z"/><path fill="${gap}" stroke="${gap}" stroke-width="12" stroke-linejoin="round" d="M212.0 196.0L229.6 233.7L271.0 238.8L240.5 267.3L248.4 308.2L212.0 288.0L175.6 308.2L183.5 267.3L153.0 238.8L194.4 233.7Z"/></g>`,
  },
  "odoo-surveys": {
    label: "Surveys",
    object: "three answers, one chosen",
    colors: ["#77b0e7", "#4357a3"],
    replaces: "survey,static/description/icon.png",
    draw: (a, b) =>
      `<path fill="${a}" d="M148 108a42 42 0 1 1 0 84 42 42 0 0 1 0-84zM248 108h118a42 42 0 0 1 0 84H248a42 42 0 0 1 0-84zM148 320a42 42 0 1 1 0 84 42 42 0 0 1 0-84zM248 320h70a42 42 0 0 1 0 84h-70a42 42 0 0 1 0-84z"/>` +
      `<path fill="${b}" d="M148 214a42 42 0 1 1 0 84 42 42 0 0 1 0-84zM248 214h118a42 42 0 0 1 0 84H248a42 42 0 0 1 0-84z"/>`,
  },
  "odoo-link-tracker": {
    label: "Link Tracker",
    object: "two chain links",
    colors: ["#e3ad52", "#a54f38"],
    replaces: "utm,static/description/icon.png",
    draw: (a, b, gap) =>
      `<g transform="rotate(-45 256 256)" fill="none"><rect x="72" y="192" width="204" height="128" rx="64" stroke="${a}" stroke-width="46"/>` +
      `<rect x="236" y="192" width="204" height="128" rx="64" stroke="${gap}" stroke-width="78"/><rect x="236" y="192" width="204" height="128" rx="64" stroke="${b}" stroke-width="46"/>` +
      `<path d="M190 320h22a64 64 0 0 0 64-64" stroke="${gap}" stroke-width="78"/><path d="M140 320h72a64 64 0 0 0 64-64v-4" stroke="${a}" stroke-width="46"/></g>`,
  },
  "odoo-purchase": {
    label: "Purchase",
    object: "a payment card",
    colors: ["#82396d", "#efacb5"],
    replaces: "purchase,static/description/icon.png",
    draw: (a, b, gap) =>
      `<g transform="rotate(-10 256 256)"><rect x="88" y="142" width="336" height="228" rx="52" fill="${a}"/><path fill="${gap}" d="M80 190h352v84H80z"/><path fill="${b}" d="M88 206h336v52H88z"/><rect x="132" y="304" width="96" height="30" rx="15" fill="${gap}"/></g>`,
  },
  "odoo-inventory": {
    label: "Inventory",
    object: "a closed box",
    colors: ["#db9b5d", "#8e4b39"],
    replaces: "stock,static/description/icon.png",
    draw: (a, b) =>
      `<path ${round(b, 24)} d="M256 104l126 62-126 62-126-62z"/>` +
      `<path ${round(a, 24)} d="M116 200l120 59v141l-120-59zM396 200l-120 59v141l120-59z"/>`,
  },
  "odoo-manufacturing": {
    label: "Manufacturing",
    object: "a factory with a sawtooth roof",
    colors: ["#237356", "#b1ce7d"],
    replaces: "mrp,static/description/icon.png",
    draw: (a, b, gap) =>
      `<rect x="324" y="100" width="72" height="146" rx="26" fill="${b}"/>` +
      `<path fill="${a}" d="M104 364V268q0-14 11-22l68-47q17-11 17 9v44l75-53q17-11 17 9v54h116v102a44 44 0 0 1-44 44H148a44 44 0 0 1-44-44z"/><path fill="${gap}" d="M150 312h50v46h-50zM231 312h50v46h-50zM312 312h50v46h-50z"/>`,
  },
  "odoo-maintenance": {
    label: "Maintenance",
    object: "one wrench on a nut",
    colors: ["#1f73b6", "#83cee3"],
    replaces: "maintenance,static/description/icon.png",
    draw: (a, b) =>
      `<g transform="rotate(-45 256 256)"><path fill="${a}" d="M204 95A108 108 0 0 0 206 285V392a50 50 0 0 0 100 0V285A108 108 0 0 0 308 95V188l-52 30-52-30z"/>` +
      `<path ${round(b, 12)} d="M256 82l31 18v36l-31 18-31-18v-36z"/></g>`,
  },
  "odoo-repairs": {
    label: "Repairs",
    object: "a claw hammer",
    colors: ["#a74449", "#f2ab83"],
    replaces: "repair,static/description/icon.png",
    draw: (a, b) =>
      `<g transform="rotate(40 256 256)"><rect x="216" y="236" width="72" height="204" rx="32" fill="${b}"/>` +
      `<path fill="${a}" d="M150 104h142c60 0 108 24 128 74q8 22-16 18c-36-8-60 0-78 24H150a36 36 0 0 1-36-36v-44a36 36 0 0 1 36-36z"/></g>`,
  },
  "odoo-project": {
    label: "Project",
    object: "a task board of three columns",
    colors: ["#117780", "#78d3b1"],
    replaces: "project,static/description/icon.png",
    draw: (a, b) =>
      `<path fill="${b}" d="M126 104h46a22 22 0 0 1 0 44h-46a22 22 0 0 1 0-44zM233 104h46a22 22 0 0 1 0 44h-46a22 22 0 0 1 0-44zM340 104h46a22 22 0 0 1 0 44h-46a22 22 0 0 1 0-44z"/>` +
      `<rect x="104" y="164" width="90" height="244" rx="30" fill="${a}"/><rect x="211" y="164" width="90" height="128" rx="30" fill="${a}"/><rect x="318" y="164" width="90" height="190" rx="30" fill="${a}"/>`,
  },
  "odoo-timesheets": {
    label: "Timesheets",
    object: "a stopwatch",
    colors: ["#476c90", "#7bc9d8"],
    replaces: "hr_timesheet,static/description/icon_timesheet.png",
    draw: (a, b, gap) =>
      `<rect x="208" y="76" width="96" height="48" rx="22" fill="${b}"/><circle cx="256" cy="278" r="138" fill="${a}"/><circle cx="256" cy="278" r="94" fill="${gap}"/>` +
      `<path ${round(b, 16)} d="M264 270v-62a62 62 0 0 1 62 62z"/><path d="M364 146l20 20" ${line(a, 38)}/>`,
  },
  "odoo-employees": {
    label: "Employees",
    object: "a team of three",
    colors: ["#7b407f", "#e8a8c5"],
    replaces: "hr,static/description/icon.png",
    draw: (a, b, gap) =>
      `<circle cx="136" cy="206" r="48" fill="${b}"/><circle cx="376" cy="206" r="48" fill="${b}"/><path fill="${b}" d="M72 356c0-52 26-86 64-86h240c38 0 64 34 64 86q0 24-24 24H96q-24 0-24-24z"/>` +
      `<path fill="${a}" ${over(gap)} d="M150 382c0-64 42-104 106-104s106 40 106 104q0 26-26 26H176q-26 0-26-26z"/><circle cx="256" cy="180" r="70" fill="${a}" ${over(gap)}/>`,
  },
  "odoo-recruitment": {
    label: "Recruitment",
    object: "a magnifying glass on a person",
    colors: ["#47b5af", "#125d7c"],
    replaces: "hr_recruitment,static/description/icon.png",
    draw: (a, b) =>
      `<path d="M322 322l66 66" ${line(a, 64)}/><circle cx="226" cy="226" r="116" fill="none" stroke="${a}" stroke-width="40"/>` +
      `<circle cx="226" cy="192" r="38" fill="${b}"/><path fill="${b}" d="M156 266c8-18 34-28 70-28s62 10 70 28c-14 26-40 42-70 42s-56-16-70-42z"/>`,
  },
  "odoo-time-off": {
    label: "Time Off",
    object: "a beach parasol",
    colors: ["#e5ca59", "#c6702b"],
    replaces: "hr_holidays,static/description/icon.png",
    draw: (a, b, gap) =>
      `<g transform="rotate(18 256 256)"><path d="M256 270v146" ${line(b, 34)}/><path fill="${a}" d="M92 250a164 164 0 0 1 328 0q0 20-20 20H112q-20 0-20-20z"/>` +
      `<path fill="${gap}" d="M178 270v-20a78 172 0 0 1 156 0v20z"/><path fill="${b}" d="M194 270v-20a62 164 0 0 1 124 0v20z"/></g>`,
  },
  "odoo-attendances": {
    label: "Attendances",
    object: "a door with an arrow going in",
    colors: ["#e7aa5b", "#7d432f"],
    replaces: "hr_attendance,static/description/icon.png",
    draw: (a, b, gap) =>
      `<rect x="216" y="92" width="196" height="328" rx="52" fill="${a}"/><circle cx="368" cy="256" r="18" fill="${gap}"/>` +
      `<path d="M112 256h184M232 188l68 68-68 68" ${line(gap, 76)}/><path d="M112 256h184M232 188l68 68-68 68" ${line(b, 44)}/>`,
  },
  "odoo-expenses": {
    label: "Expenses",
    object: "a receipt with its total",
    colors: ["#147eae", "#93d9dc"],
    replaces: "hr_expense,static/description/icon.png",
    draw: (a, b, gap) =>
      `<path fill="${a}" d="M176 92h160a48 48 0 0 1 48 48v262q0 16-12 6l-26-24q-10-8-20 0l-24 22q-10 8-20 0l-16-15q-10-8-20 0l-16 15q-10 8-20 0l-24-22q-10-8-20 0l-26 24q-12 10-12-6V140a48 48 0 0 1 48-48z"/>` +
      `<path d="M186 156h140M186 212h80" ${line(gap, 30)}/><rect x="172" y="264" width="168" height="62" rx="24" fill="${b}"/>`,
  },
  "odoo-fleet": {
    label: "Fleet",
    object: "a car from the front",
    colors: ["#633360", "#c5b3ea"],
    replaces: "fleet,static/description/icon.png",
    draw: (a, b, gap) =>
      `<path fill="${a}" d="M112 330h64v58a28 28 0 0 1-28 28h-8a28 28 0 0 1-28-28zM336 330h64v58a28 28 0 0 1-28 28h-8a28 28 0 0 1-28-28zM184 100h144c30 0 48 14 57 40l26 76c10 8 17 20 17 36v66a44 44 0 0 1-44 44H128a44 44 0 0 1-44-44v-66c0-16 7-28 17-36l26-76c9-26 27-40 57-40z"/>` +
      `<path fill="${b}" d="M194 144h124q18 0 24 17l16 47H154l16-47q6-17 24-17z"/><circle cx="146" cy="284" r="27" fill="${gap}"/><circle cx="366" cy="284" r="27" fill="${gap}"/>`,
  },
  "odoo-lunch": {
    label: "Lunch",
    object: "a bowl with chopsticks",
    colors: ["#adbf5d", "#2a6736"],
    replaces: "lunch,static/description/icon.png",
    draw: (a, b, gap) =>
      `<path d="M214 260L308 92M286 260L404 124" ${line(b, 34)}/>` +
      `<path fill="${a}" ${over(gap)} d="M108 240h296q20 0 18 20c-8 66-42 108-86 128v4q0 20-20 20H196q-20 0-20-20v-4c-44-20-78-62-86-128q-2-20 18-20z"/>`,
  },
  "odoo-data-cleaning": {
    label: "Data Cleaning",
    object: "a broom",
    colors: ["#305394", "#70c0e5"],
    replaces: "data_recycle,static/description/icon.png",
    draw: (a, b, gap) =>
      `<g transform="rotate(38 256 256)"><rect x="232" y="56" width="48" height="190" rx="24" fill="${b}"/>` +
      `<path fill="${a}" d="M206 262h100q20 0 25 20l33 132q5 22-18 22H166q-23 0-18-22l33-132q5-20 25-20z"/><path d="M222 444v-86M290 444v-86" stroke="${gap}" stroke-width="16" stroke-linecap="round"/></g>`,
  },
  "odoo-app": {
    label: "App without an icon",
    object: "a puzzle piece",
    colors: ["#66758c", "#b3bfd0"],
    replaces: "web,static/img/default_icon_app.png",
    draw: (a, b, gap) =>
      `<rect x="108" y="172" width="232" height="232" rx="40" fill="${b}"/>` +
      `<circle cx="224" cy="156" r="50" fill="${b}"/><circle cx="224" cy="404" r="46" fill="${gap}"/>` +
      `<circle cx="342" cy="288" r="58" fill="${a}" ${over(gap)}/>`,
  },
};

/**
 * The apps of Pantalytics itself: the painted symbol in the blue ring. These are
 * finished pictures in public/images/app-icons/<name>.png; no script draws them.
 */
export const RING_ICONS = {
  "mcp-pro": "MCP Pro",
  "audit-log": "Audit Log",
  "user-roles": "User Roles",
  "outlook-pro": "Mail Pro",
  "ai-pro": "AI Pro",
  "style-pro": "Open Style",
  "self-learning": "Odoo Self-Learning",
  "knowledge-pro": "Knowledge Pro",
  "vaults": "Pantalytics Vaults",
};
