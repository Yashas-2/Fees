# UI Asset Inventory & Gap Analysis

## Overview
This document inventories the UI assets found in the reference project (`InteractiveLearning`) and compares them with the current `frontend` codebase.

## Global Styles & Configuration
| Asset | Reference Status | Frontend Status | Gap/Action |
|-------|------------------|-----------------|------------|
| `global.css` | Defined (Variables, Themes, Accessibility) | **Synchronized** | Updated `index.css` to match reference variables and themes. |
| `tailwind.config.ts` | Defined (Colors, Radius, Keyframes) | **Synchronized** | Created `tailwind.config.js` in frontend with matching configuration. |
| Fonts | Roboto | **Synchronized** | Updated `index.css` to use Roboto. |

## Component Inventory

| Component Name | Reference File (`.tsx`) | Frontend File (`.jsx`/`.tsx`) | Status | Notes |
|----------------|-------------------------|-------------------------------|--------|-------|
| Button | `button.tsx` | `button.jsx` / `button.tsx` | **Parity Achieved** | Refactored `button.jsx` to match reference API (variants, asChild). |
| Input | `input.tsx` | `input.jsx` / `input.tsx` | Pending Audit | Frontend has duplicate files. Needs consolidation and parity check. |
| Card | `card.tsx` | `card.jsx` / `card.tsx` | Pending Audit | Frontend has duplicate files. |
| Badge | `badge.tsx` | `badge.jsx` / `badge.tsx` | Pending Audit | Frontend has duplicate files. |
| Checkbox | `checkbox.tsx` | `checkbox.jsx` / `checkbox.tsx` | Pending Audit | Frontend has duplicate files. |
| Dialog | `dialog.tsx` | `dialog.jsx` / `dialog.tsx` | Pending Audit | Frontend has duplicate files. |
| Dropdown Menu | `dropdown-menu.tsx` | `dropdown-menu.jsx` / `dropdown-menu.tsx` | Pending Audit | Frontend has duplicate files. |
| Label | `label.tsx` | `label.jsx` / `label.tsx` | Pending Audit | Frontend has duplicate files. |
| Navigation Menu| `navigation-menu.tsx` | `navigation-menu.jsx` / `navigation-menu.tsx` | Pending Audit | Frontend has duplicate files. |
| Select | `select.tsx` | `select.jsx` / `select.tsx` | Pending Audit | Frontend has duplicate files. |
| Table | `table.tsx` | `table.jsx` / `table.tsx` | Pending Audit | Frontend has duplicate files. |
| Accordion | `accordion.tsx` | `accordion.tsx` | Pending Audit | |
| Alert | `alert.tsx` | `alert.tsx` | Pending Audit | |
| Avatar | `avatar.tsx` | `avatar.tsx` | Pending Audit | |
| Calendar | `calendar.tsx` | `calendar.tsx` | Pending Audit | |
| Carousel | `carousel.tsx` | `carousel.tsx` | Pending Audit | |
| Chart | `chart.tsx` | `chart.tsx` | Pending Audit | |
| Collapsible | `collapsible.tsx` | `collapsible.tsx` | Pending Audit | |
| Combobox | `combobox.tsx` | `combobox.tsx` | Pending Audit | |
| Command | `command.tsx` | `command.tsx` | Pending Audit | |
| Context Menu | `context-menu.tsx` | `context-menu.tsx` | Pending Audit | |
| Date Range Picker| `date-range-picker.tsx`| `date-range-picker.tsx` | Pending Audit | |
| Drawer | `drawer.tsx` | `drawer.tsx` | Pending Audit | |
| Form | `form.tsx` | `form.tsx` | Pending Audit | |
| Hover Card | `hover-card.tsx` | `hover-card.tsx` | Pending Audit | |
| Input OTP | `input-otp.tsx` | `input-otp.tsx` | Pending Audit | |
| Menubar | `menubar.tsx` | `menubar.tsx` | Pending Audit | |
| Pagination | `pagination.tsx` | `pagination.tsx` | Pending Audit | |
| Popover | `popover.tsx` | `popover.tsx` | Pending Audit | |
| Progress | `progress.tsx` | `progress.tsx` | Pending Audit | |
| Radio Group | `radio-group.tsx` | `radio-group.tsx` | Pending Audit | |
| Resizable | `resizable.tsx` | `resizable.tsx` | Pending Audit | |
| Scroll Area | `scroll-area.tsx` | `scroll-area.tsx` | Pending Audit | |
| Separator | `separator.tsx` | `separator.tsx` | Pending Audit | |
| Sheet | `sheet.tsx` | `sheet.tsx` | Pending Audit | |
| Sidebar | `sidebar.tsx` | `sidebar.tsx` | Pending Audit | |
| Skeleton | `skeleton.tsx` | `skeleton.tsx` | Pending Audit | |
| Slider | `slider.tsx` | `slider.tsx` | Pending Audit | |
| Sonner | `sonner.tsx` | `sonner.tsx` | Pending Audit | |
| Switch | `switch.tsx` | `switch.tsx` | Pending Audit | |
| Tabs | `tabs.tsx` | `tabs.tsx` | Pending Audit | |
| Textarea | `textarea.tsx` | `textarea.tsx` | Pending Audit | |
| Toast | `toast.tsx` | `toast.tsx` | Pending Audit | |
| Toggle | `toggle.tsx` | `toggle.tsx` | Pending Audit | |
| Tooltip | `tooltip.tsx` | `tooltip.tsx` | Pending Audit | |

## Action Plan
1.  **Consolidate**: Remove unused `.tsx` files in frontend if `.jsx` is the active version, OR migrate `.jsx` to `.tsx` if the project supports it. Given the presence of `vite.config.js` and mostly `.jsx` in `src`, we will assume `.jsx` is the target for now, but we will ensure the *content* matches the Reference `.tsx`.
2.  **Refactor**: Update each component in `frontend` to match the Reference implementation (props, classes, structure).
3.  **Test**: Verify functionality.
