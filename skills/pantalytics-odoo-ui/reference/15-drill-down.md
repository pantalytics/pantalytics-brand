# Drill-down (deviation)

Not in Odoo. Odoo has lists of records and a form per record; it has no screen
for a record whose parts each need their own screen. iPhone does: Settings >
Wi-Fi > a network. This deviation is that screen, on purpose, built from
Odoo's parts. Zone: **Ours**.

Validated on Odoo 20 Community in the probe module
(`docs/odoo-ui-skill/validation/pan_ui_probe`, action
`action_pan_probe_agent_drill`), desktop and 390 px. In production:
Connector Pro's connector screen (`pan_rows`, rows Connections, Recipe, Sync).

## When: form or drill-down

The form (detail view) is the default. One test per part of the record:

> Is it more than one value, or can it be right or wrong on its own (a key that is refused, a recipe with
> open questions)? Then it is a row. Otherwise it is a field on the form.

Tabs or rows: tabs (a Contact's Sales & Purchase, Accounting) are more fields of the same record, you
fill them in. A row is a part with its own status, you check it and fix it. Fill in: form, tabs when
it is long. Check and fix: drill-down.

Drill-down only when at least two parts pass the test. One part that passes stays a form with a link or
a stat button to it. Single values never become rows: a row for "Runs As" is a field that costs a click.

| Use it | Not for |
|---|---|
| A record with 2-7 fixed parts that each need their own screen or set-up (Key, Instructions, Schedule; Connections, Recipe, Sync) | Records the user adds and removes: that is a list (or a one2many) |
| Parts that are right or not, so the user only looks at what waits | A record whose fields fit in one form: use the form |
| Set-up done once, in order | Settings of a whole app: `res.config.settings` |

## Anatomy

1. **Row**: the whole row is the button. Label left, Title Case, 1-3 words.
2. **Value**: grey, right, 1-3 words ("1 line", "Mitchell Admin"). Red (`text-danger`) when it is wrong.
3. **Count**: Odoo's `badge rounded-pill text-bg-danger`, only when something broke or needs the user
   after set-up (a mailbox that stopped, a key that is refused). It sits right next to the chevron, in place
   of the value. A level's counts add up on the row that opens it, like an app badge on iPhone. Never for a
   step that is simply not done yet during the first set-up: red is a warning, and a new user reads it as
   one. A skipped step may get a count later, as iPhone's "Finish Setting Up" does.
4. **Next step** (first set-up only): the value in Odoo's link colour (`$link-color`, #017e84 on 17-20;
   not `text-primary`, which is the purple brand colour), "Set Up", no count. One row at a time carries
   it: the first one that is not done.
5. **Chevron**: opens the next level. An arrow out (`open_in_new`) when it opens another site.
6. **Off row**: grey, the reason in place of the value ("Add a Key first"), no chevron, does not open.
   Never hidden once the set-up is done: then a missing row reads as a missing feature.
   During the first set-up it is the other way round (progressive disclosure): a row appears when the
   step before it is done, as iPhone's Settings shows only "Sign in to your iPhone" until you sign in.
7. **Back**: Odoo's breadcrumb; on a phone the back arrow with the level's name. Nothing of our own.

## Rules

- A row that is right says nothing more: label, grey value, chevron. No icon, no help line, no tick.
- A row that is wrong says it with the count alone, never with a red line under the label. Why it is
  wrong is on the level it opens: a short red row (1-3 words, "Sign-In Expired") with the fix under it.
- A row holds no buttons or links (Connect, Disconnect, Sign In). The action sits behind the row, on the
  level it opens, as a row of its own: an action row is its label in the link colour, no value, no
  chevron ("Run Now", "Sign In Again"); a destructive one is red and sits alone in the last card
  ("Disconnect", "Archive"), with a confirmation. A level has no buttons in its header or its sheet.
- A row that opens nothing (a single read-only value) is not a button: a plain `div`, not focusable.
- No sentence under a card, no footer explaining the screen. One exception per screen at most, when
  the owner asks for it (a fact the user cannot see elsewhere, such as which address sends for now).
- Rows in the order of the work (the set-up order). The first row that waits is the next step.
- One card, <= 7 rows. Two or three cards only when the parts fall apart in groups; then each card gets
  an Odoo `<separator string="..."/>` title, never a sentence under it.
- A level opens as a page: `target="current"`, the same record (a small form) or its own model. Never a
  dialog for a level: the crumb is the way back, as on iPhone.
- A level's crumb names the part ("Agents / Lead Scorer / Instructions"), not the record a second time.
- Depth: <= 3 levels under the record. Deeper means the record is too big: split it.
- A level form has `create="0" delete="0" duplicate="0"`: New there would make a new record, not a new key.
- A setting sits in its row, as in Apple's HIG (toggles, pop-up buttons): on/off is Odoo's toggle in the
  row, a choice among 2-5 is a pop-up menu in the row with a check at the chosen one. No chevron on those
  rows: you change them where you see them. A chevron only where a level opens. More than five options, or
  a choice that needs explaining: its own level. No text fields on a row.
- Progressive disclosure: the card holds what most people touch. Technical rows go into a second group,
  **Advanced**, folded with Odoo's caret; it opens by itself when a row in it waits, and then carries the
  summed red count on its title. At most one Advanced per page.
- A result to look at is not a setting: a preview, a sample, a log is Odoo's smart button
  (`oe_button_box`) at the top of the sheet, never a row in the card.
- A level's header holds no buttons; the record page above it keeps Odoo's header rules. The count says
  where, nothing green says whether: what is right is silent.

## Settings in a row

Added 19-11-2026, first in Connector Pro (a connector's object and field pages: Incoming and Outgoing in the
row, Matching or Mapping under Advanced, Sample as a smart button). Not yet in the probe module.

| Row | Looks like | Writes |
|---|---|---|
| Toggle | label left, Odoo's `form-switch` right, no chevron | a boolean on the record, saved at once |
| Pop-up menu | label left, the chosen value with an up/down caret right; a click opens Odoo's `Dropdown` with a check at the chosen one | a selection on the record, saved at once |
| Advanced | a caret and "Advanced" under the card, then a second card | nothing; it only folds |

The row's JSON gets two keys: `control` (`"toggle"` with `field`, or `"select"` with `field` and
`options: [[value, label], ...]`) and `section` (`"main"` or `"advanced"`). The widget writes with
`record.update({[field]: value})` and saves; `action_open_row` is not called for those rows. A setting that
can't be changed is an off row with its reason, as any other.

## How to build it

A computed field holds the rows as JSON; a field widget draws them; `action_open_row(key)` on the model
returns the next level. One widget per module, never a look-alike per screen.

```python
rows = fields.Text(compute="_compute_rows")

@api.depends("state", "instructions", "schedule")
def _compute_rows(self):
    for rec in self:
        bad = rec.state in ("needs_key", "failing")
        rec.rows = json.dumps([
            {"key": "key", "label": _("Key"), "value": _("Refused") if bad else _("Connected"),
             "tone": "danger" if bad else "", "count": 1 if bad else 0},
            {"key": "instructions", "label": _("Instructions"), "value": _("1 line")},
            {"key": "schedule", "label": _("Schedule"), "value": _("Every Hour"),
             "disabled": bad, "reason": _("Add a Key first")},
        ])

@api.depends_context("drill_title")
def _compute_display_name(self):          # the level's crumb names the part
    for rec in self:
        rec.display_name = self.env.context.get("drill_title") or rec.name

def action_open_row(self, key):
    view, name = {"key": ("my_module.view_form_key", _("Key")), ...}[key]
    return {"type": "ir.actions.act_window", "name": name, "res_model": self._name,
            "res_id": self.id, "views": [(self.env.ref(view).id, "form")],
            "target": "current", "context": {"drill_title": name}}
```

```xml
<sheet>
  <div class="oe_title"><h1><field name="name"/></h1></div>
  <field name="rows" widget="drill_rows" nolabel="1" readonly="1"/>
</sheet>
```

Template: Bootstrap's `list-group` (in every Odoo) and Odoo's badge, so no colour of ours:

```xml
<t t-name="my_module.DrillRows">
  <div class="list-group o_drill_rows">  <!-- no role="listitem" on a button: it hides that it is one -->
    <button t-foreach="this.rows" t-as="row" t-key="row.key" type="button"
            class="list-group-item list-group-item-action d-flex align-items-center gap-3"
            t-att-class="{ 'text-muted': row.disabled }" t-att-disabled="row.disabled"
            t-on-click="() => this.open(row)">
      <span class="flex-grow-1 text-truncate" t-esc="row.label"/>
      <span t-att-class="row.tone === 'danger' and !row.disabled ? 'text-danger' : 'text-muted'"
            t-esc="row.disabled ? row.reason : row.value"/>
      <span t-if="row.count and !row.disabled" class="badge rounded-pill text-bg-danger">
        <t t-esc="row.count"/><span class="visually-hidden"> to fix</span>
      </span>
      <i t-if="!row.disabled" class="oi text-muted" data-icon="chevron_forward"/>  <!-- 18/19: fa fa-chevron-right -->
    </button>
  </div>
</t>
```

Component (20; 18/19 below), SCSS:

```js
import { Component, useProps } from "@odoo/owl";
// ...
export class DrillRows extends Component {
    static template = "my_module.DrillRows";
    props = useProps(standardFieldProps);
    setup() { this.orm = useService("orm"); this.action = useService("action"); }
    get rows() { return JSON.parse(this.props.record.data[this.props.name] || "[]"); }
    async open(row) {
        const record = this.props.record;
        if (row.disabled || !(await record.save())) return;
        const action = await this.orm.call(record.resModel, "action_open_row", [[record.resId], row.key]);
        await this.action.doAction(action, { onClose: () => record.load() });
    }
}
registry.category("fields").add("drill_rows", { component: DrillRows, supportedTypes: ["text"] });
```

```scss
.o_field_drill_rows { display: block; width: 100%; }        // the card takes the sheet's width
.o_drill_rows .list-group-item { min-height: 3rem; }         // a finger hits it on a phone
```

The probe's `static/src/drill/` is the full code, one file set for 18, 19 and 20.

## Versions

| | 18 | 19 | 20 |
|---|---|---|---|
| Props | `static props = { ...standardFieldProps }` | same | Owl 3: `props = useProps(standardFieldProps)`; a `static props` throws |
| Template names | `rows` or `this.rows` | same | `this.rows` only (a bare name is undefined) |
| Chevron | `fa fa-chevron-right` | same | `<i class="oi" data-icon="chevron_forward"/>` |
| Arrow out | `fa fa-external-link` | same | `data-icon="open_in_new"` |
| Phone back | breadcrumb | back arrow + name | back arrow + name |

## Pantalytics verdict

Ship it for a record that is set up in parts. It is the iPhone pattern people already know, made of
Odoo's list-group, badge, icons and breadcrumb, so it sits next to Sales without looking foreign.
Not yet through the lazy user (`agents/lazy-user.md`): run it on the first module that ships one.
