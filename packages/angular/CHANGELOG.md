# @ui-sdk/angular

## 0.1.0-beta.25

### Minor Changes

- e8f7407: Add `onHighlight` to Trigger Menu and `index` to its items, as Select has, so a long list can be virtualized. `onHighlight` (`@highlight` in Vue, `(highlight)` in Angular, the `highlight` event for web components) reports the highlighted item and its index among the matching items, so the app can bring a row that isn't rendered into view. An item's `index` sets `aria-posinset` and `aria-setsize` from the whole list. A `<ui-trigger-menu-list>` drops the items it rendered from data once the page renders rows of its own, as `<ui-select-list>` does.

### Patch Changes

- 183f43b: A Menu's and a Command's `onAction`, their items' `onSelect` and a Tree's `onAction` now hear `source`, how the item was chosen, like `"agent"`, as a Button's `onClick` does.
- d9110d7: Calendar's month and year selects mark the shown month and year on the server, so they match the heading before the app runs.
- f3c4647: A Combobox on an `<ng-container>` whose input sits in its popup now submits its value open or closed, and renders it on the server: the hidden form inputs go after the trigger.
- ae454f2: A field bound with `[(value)]` and a `*uiInputClear` beside it now takes the first key typed into it, and the keyboard can empty it. The field's bound value is checked against what was typed once the change has reached the field, not when the clear button comes or goes.
- 7f18680: A disabled Close stays disabled while another Close's action runs, and after it fails. A bare `disabled` in the template is taken off the element only for a part that is itself disabled but focusable, not for one that's only blocked by another Close's pending action.
- 90e3e98: An OTP input passes a bound `[aria-busy]`, `[aria-required]`, `[aria-invalid]`, `[aria-errormessage]` or `[aria-details]` to its input and follows its changes, where before the attribute stayed on the root.
- 916dfba: Two parts on one element no longer show whichever synced last once the page is running. Where both write an attribute, the element shows the value of the part that keeps its slot, as React's `render` does, whatever the order of `imports`. A `uiToolbarButton uiToggle` keeps the toolbar's tab stop, and a `uiAlertDialogClose uiButton` keeps the `button` slot.
- 301c02a: An element that an `@if` or `@for` takes out keeps the attributes its part wrote, as in the other adapters, so Chrome can collect a removed Image Cropper's image.
- c31e8e9: `*uiNumberInputScrubAreaCursor` renders in the document body while a scrub runs, as the docs say and the other adapters do, so a transformed or clipping ancestor can't move or hide it.
- 7424bdd: Server HTML now wraps `*uiDrawerContent` in its drawer viewport, and the content of a dialog or popover presented as a sheet in its viewport, as other frameworks do. A drawer open on load sits in place before the app runs.
- cf1cbe3: An `(action)` listener on an element that's both a Button and a dialog's, drawer's or toast's Close or action runs once per press, not twice, and the close waits on the Promise you pass to `waitUntil()`.
- 87a6562: `uiToastAction` and `uiToastClose` on a `<button>` with no `type` get `type="button"`, as in the other adapters, so pressing them no longer submits a form around the toast region.
- 8db9d46: An empty `uiToastClose` with a name of its own, from `aria-label`, `aria-labelledby` or `title`, stays empty instead of showing the toast's `cancel` label, as in the other adapters.
- 916dfba: A toolbar button that's also a menu trigger on an element other than a `<button>`, like `<div uiMenuTrigger uiToolbarButton>`, no longer adds a second tab stop to the toolbar. Its tab index follows the toolbar's arrow keys.
- 0bb3e62: A nested dialog without a trigger that opens with its parent now lands above it when either one renders into a `container`, with focus inside it, and Escape closes it first.
- 64223f1: Smaller bundles. Optional parts of tabs, tooltip, select and combobox, like a tab indicator, a tooltip arrow or a select's clear button, ship only when a page renders them. Solid no longer bundles the signals store, and production builds drop development-only diagnostics.
- Updated @ui-sdk/core to 0.1.0-beta.25

## 0.1.0-beta.24

### Minor Changes

- 29dd15f: Add `weekdayFormat="two-letter"` to Calendar and Date Picker, for weekday headers like Su and Mo. Where two letters would repeat in a locale, it shows the short names. `weekdayNames()` takes `"two-letter"` too.
- 2433a83: Carousel's root state adds `canPrevious` and `canNext`, and its controller adds `subscribe(listener)`, which calls `listener` whenever the carousel changes and when one attaches or leaves, so the page and whether there's a page either way can show outside the carousel.
- ff41230: Accept `"inline-start"` and `"inline-end"` as a popup's `side`, and as a Drawer's, the same as `"start"` and `"end"`, so CSS logical values work as written.
- e5c01c9: Add `SelectScrollUpArrow` and `SelectScrollDownArrow` (`uiSelectScrollUpArrow` and `uiSelectScrollDownArrow` in Angular, `<ui-select-scroll-up-arrow>` and `<ui-select-scroll-down-arrow>` for web components). Resting the pointer on one scrolls the list that way, and each hides while the list can't scroll further.
- 2276079: Add `thumbAlignment` to Slider. `"edge"` keeps each thumb inside the track: at the minimum its start edge meets the track's start, at the maximum its end edge meets the track's end. It's positioned in CSS with nothing measured, so server markup is right before hydration, and a press still lands the thumb's center under the pointer.

### Patch Changes

- 1f33f5e: A Checkbox's or Switch's `name`, `value` and `form` written as plain attributes stay off its button, so the form finds only the hidden input by that name.
- b5468c6: An element with two parts keeps one `data-slot` from its first render. A toolbar button, toolbar input or tooltip trigger gives its slot to the other part, so `<button uiMenuTrigger uiToolbarButton>` stays `menu-trigger`, as in React.
- a96bc5e: Export `SelectSharedOptions`, `ComboboxSharedOptions` and `ListboxSharedOptions`, the options that don't depend on `multiple`, for a wrapper component's props. An interface can't extend `SelectOptions`, a union over `multiple`, and Vue's `defineProps` can't resolve it.
- b751b37: OTPInput passes `aria-busy`, `aria-required`, `aria-errormessage` and `aria-details` to its input, with its naming props, instead of to the root.
- Updated @ui-sdk/core to 0.1.0-beta.24

## 0.1.0-beta.23

### Patch Changes

- Updated @ui-sdk/core to 0.1.0-beta.23

## 0.1.0-beta.22

### Patch Changes

- Updated @ui-sdk/core to 0.1.0-beta.22

## 0.1.0-beta.21

### Minor Changes

- 868e338: `@ui-sdk/angular` brings every component to Angular 21 and 22, as directives you put on your own elements, like `<button uiTabsTab value="account">`. Options are signal inputs, a value binds with `[(value)]`, and each part's state is a signal you read from a template reference.

### Patch Changes

- Updated @ui-sdk/core to 0.1.0-beta.21
