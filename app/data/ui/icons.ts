export type DxIconCategory =
  | "Controls & Inputs"
  | "Navigation & Layout"
  | "Display & Feedback"
  | "Charts & Data"
  | "Agentic & System";

export interface DxIconDef<N extends string = string> {
  name: N;
  label: string;
  category: DxIconCategory;
  paths: string[];
}

export const dxIcons = [
  // ================= DOCS / GETTING STARTED (4) =================
  {
    name: "book",
    label: "Book / Guide",
    category: "Navigation & Layout",
    paths: [
      "M2.5 3.25C2.5 2.56 3.06 2 3.75 2H7.5V13.5H3.75C3.06 13.5 2.5 12.94 2.5 12.25V3.25Z",
      "M13.5 3.25C13.5 2.56 12.94 2 12.25 2H8.5V13.5H12.25C12.94 13.5 13.5 12.94 13.5 12.25V3.25Z",
    ],
  },
  {
    name: "terminal",
    label: "CLI Terminal",
    category: "Agentic & System",
    paths: [
      "M2 3.75C2 2.92 2.67 2.25 3.5 2.25H12.5C13.33 2.25 14 2.92 14 3.75V12.25C14 13.08 13.33 13.75 12.5 13.75H3.5C2.67 13.75 2 13.08 2 12.25V3.75Z",
      "M4.75 6L7 8L4.75 10",
      "M8.25 10.25H11.25",
    ],
  },
  {
    name: "palette",
    label: "Design Tokens",
    category: "Display & Feedback",
    paths: [
      "M8 2C4.69 2 2 4.69 2 8C2 11.31 4.69 14 8 14C8.83 14 9.5 13.33 9.5 12.5C9.5 12.11 9.35 11.76 9.11 11.49C8.88 11.23 8.75 10.89 8.75 10.5C8.75 9.67 9.42 9 10.25 9H11.5C12.88 9 14 7.88 14 6.5C14 3.9 11.31 2 8 2Z",
      "M5.25 6.75H5.35M7.5 4.75H7.6M10.5 6H10.6",
    ],
  },
  {
    name: "phone",
    label: "Mobile / React Native",
    category: "Navigation & Layout",
    paths: [
      "M4.5 2.75C4.5 1.92 5.17 1.25 6 1.25H10C10.83 1.25 11.5 1.92 11.5 2.75V13.25C11.5 14.08 10.83 14.75 10 14.75H6C5.17 14.75 4.5 14.08 4.5 13.25V2.75Z",
      "M7.25 12.5H8.75",
    ],
  },

  // ================= CONTROLS & INPUTS (16) =================
  {
    name: "button",
    label: "Button",
    category: "Controls & Inputs",
    paths: [
      "M2 5.25C2 4.28 2.78 3.5 3.75 3.5H12.25C13.22 3.5 14 4.28 14 5.25V10.75C14 11.72 13.22 12.5 12.25 12.5H3.75C2.78 12.5 2 11.72 2 10.75V5.25Z",
      "M5.5 8H10.5",
    ],
  },
  {
    name: "icon-button",
    label: "Icon Button",
    category: "Controls & Inputs",
    paths: [
      "M3 4.25C3 3.56 3.56 3 4.25 3H11.75C12.44 3 13 3.56 13 4.25V11.75C13 12.44 12.44 13 11.75 13H4.25C3.56 13 3 12.44 3 11.75V4.25Z",
      "M8 5.5V10.5M5.5 8H10.5",
    ],
  },
  {
    name: "button-group",
    label: "Button Group",
    category: "Controls & Inputs",
    paths: [
      "M2 5.25C2 4.42 2.67 3.75 3.5 3.75H12.5C13.33 3.75 14 4.42 14 5.25V10.75C14 11.58 13.33 12.25 12.5 12.25H3.5C2.67 12.25 2 11.58 2 10.75V5.25Z",
      "M6 3.75V12.25M10 3.75V12.25",
    ],
  },
  {
    name: "segmented",
    label: "Segmented",
    category: "Controls & Inputs",
    paths: [
      "M2 5.5C2 4.67 2.67 4 3.5 4H12.5C13.33 4 14 4.67 14 5.5V10.5C14 11.33 13.33 12 12.5 12H3.5C2.67 12 2 11.33 2 10.5V5.5Z",
      "M3.75 5.75H7.25V10.25H3.75V5.75Z",
      "M9.75 8H11.75",
    ],
  },
  {
    name: "switch",
    label: "Switch",
    category: "Controls & Inputs",
    paths: [
      "M1.75 8C1.75 6.07 3.32 4.5 5.25 4.5H10.75C12.68 4.5 14.25 6.07 14.25 8C14.25 9.93 12.68 11.5 10.75 11.5H5.25C3.32 11.5 1.75 9.93 1.75 8Z",
      "M10.75 6.25C11.72 6.25 12.5 7.03 12.5 8C12.5 8.97 11.72 9.75 10.75 9.75C9.78 9.75 9 8.97 9 8C9 7.03 9.78 6.25 10.75 6.25Z",
    ],
  },
  {
    name: "checkbox",
    label: "Checkbox",
    category: "Controls & Inputs",
    paths: [
      "M2.75 4C2.75 3.31 3.31 2.75 4 2.75H12C12.69 2.75 13.25 3.31 13.25 4V12C13.25 12.69 12.69 13.25 12 13.25H4C3.31 13.25 2.75 12.69 2.75 12V4Z",
      "M5.25 8.25L7.25 10.25L10.75 5.75",
    ],
  },
  {
    name: "radio-card",
    label: "Radio Card",
    category: "Controls & Inputs",
    paths: [
      "M2 4C2 3.17 2.67 2.5 3.5 2.5H12.5C13.33 2.5 14 3.17 14 4V12C14 12.83 13.33 13.5 12.5 13.5H3.5C2.67 13.5 2 12.83 2 12V4Z",
      "M5.5 6.5C6.33 6.5 7 7.17 7 8C7 8.83 6.33 9.5 5.5 9.5C4.67 9.5 4 8.83 4 8C4 7.17 4.67 6.5 5.5 6.5Z",
      "M8.75 7.25H11.75M8.75 9.25H10.75",
    ],
  },
  {
    name: "theme-toggle",
    label: "Theme Toggle",
    category: "Controls & Inputs",
    paths: [
      "M8 5C9.66 5 11 6.34 11 8C11 9.66 9.66 11 8 11C6.34 11 5 9.66 5 8C5 6.34 6.34 5 8 5Z",
      "M8 2V3.25M8 12.75V14M2 8H3.25M12.75 8H14M3.75 3.75L4.65 4.65M11.35 11.35L12.25 12.25M12.25 3.75L11.35 4.65M4.65 11.35L3.75 12.25",
    ],
  },
  {
    name: "input",
    label: "Text Input",
    category: "Controls & Inputs",
    paths: [
      "M2 5.25C2 4.42 2.67 3.75 3.5 3.75H12.5C13.33 3.75 14 4.42 14 5.25V10.75C14 11.58 13.33 12.25 12.5 12.25H3.5C2.67 12.25 2 11.58 2 10.75V5.25Z",
      "M5 6V10M4.25 6H5.75M4.25 10H5.75",
    ],
  },
  {
    name: "textarea",
    label: "Textarea",
    category: "Controls & Inputs",
    paths: [
      "M2.25 3.5C2.25 2.81 2.81 2.25 3.5 2.25H12.5C13.19 2.25 13.75 2.81 13.75 3.5V12.5C13.75 13.19 13.19 13.75 12.5 13.75H3.5C2.81 13.75 2.25 13.19 2.25 12.5V3.5Z",
      "M4.75 5.5H11.25M4.75 8H9.5M10.25 11.5L11.75 10",
    ],
  },
  {
    name: "select",
    label: "Select",
    category: "Controls & Inputs",
    paths: [
      "M2 5.25C2 4.42 2.67 3.75 3.5 3.75H12.5C13.33 3.75 14 4.42 14 5.25V10.75C14 11.58 13.33 12.25 12.5 12.25H3.5C2.67 12.25 2 11.58 2 10.75V5.25Z",
      "M4.5 8H7.5M10 7L11.25 8.5L12.5 7",
    ],
  },
  {
    name: "input-otp",
    label: "Input OTP",
    category: "Controls & Inputs",
    paths: [
      "M1.75 5.5C1.75 4.95 2.2 4.5 2.75 4.5H4.5C5.05 4.5 5.5 4.95 5.5 5.5V10.5C5.5 11.05 5.05 11.5 4.5 11.5H2.75C2.2 11.5 1.75 11.05 1.75 10.5V5.5Z",
      "M6.15 5.5C6.15 4.95 6.6 4.5 7.15 4.5H8.85C9.4 4.5 9.85 4.95 9.85 5.5V10.5C9.85 11.05 9.4 11.5 8.85 11.5H7.15C6.6 11.5 6.15 11.05 6.15 10.5V5.5Z",
      "M10.5 5.5C10.5 4.95 10.95 4.5 11.5 4.5H13.25C13.8 4.5 14.25 4.95 14.25 5.5V10.5C14.25 11.05 13.8 11.5 13.25 11.5H11.5C10.95 11.5 10.5 11.05 10.5 10.5V5.5Z",
    ],
  },
  {
    name: "slider",
    label: "Slider",
    category: "Controls & Inputs",
    paths: [
      "M2 5.25H6.25M9.75 5.25H14M2 10.75H4.25M7.75 10.75H14",
      "M8 3.5C8.97 3.5 9.75 4.28 9.75 5.25C9.75 6.22 8.97 7 8 7C7.03 7 6.25 6.22 6.25 5.25C6.25 4.28 7.03 3.5 8 3.5Z",
      "M6 9C6.97 9 7.75 9.78 7.75 10.75C7.75 11.72 6.97 12.5 6 12.5C5.03 12.5 4.25 11.72 4.25 10.75C4.25 9.78 5.03 9 6 9Z",
    ],
  },
  {
    name: "token-input",
    label: "Token Input",
    category: "Controls & Inputs",
    paths: [
      "M2 4.75C2 3.92 2.67 3.25 3.5 3.25H12.5C13.33 3.25 14 3.92 14 4.75V11.25C14 12.08 13.33 12.75 12.5 12.75H3.5C2.67 12.75 2 12.08 2 11.25V4.75Z",
      "M4 5.75H7.25V8.25H4V5.75Z",
      "M9 5.75H12V8.25H9V5.75Z",
      "M4 10.25H8.5",
    ],
  },
  {
    name: "date-picker",
    label: "Date Picker",
    category: "Controls & Inputs",
    paths: [
      "M2.5 4.5C2.5 3.67 3.17 3 4 3H12C12.83 3 13.5 3.67 13.5 4.5V12.5C13.5 13.33 12.83 14 12 14H4C3.17 14 2.5 13.33 2.5 12.5V4.5Z",
      "M5.25 1.75V3.75M10.75 1.75V3.75M2.5 6.25H13.5",
      "M5.5 9H6.5M8.5 9H9.5M5.5 11.25H6.5",
    ],
  },
  {
    name: "file-upload",
    label: "File Upload",
    category: "Controls & Inputs",
    paths: [
      "M8 9.75V3M8 3L5.25 5.75M8 3L10.75 5.75",
      "M2.5 10.25V12C2.5 12.83 3.17 13.5 4 13.5H12C12.83 13.5 13.5 12.83 13.5 12V10.25",
    ],
  },

  // ================= NAVIGATION & LAYOUT (12) =================
  {
    name: "tabs",
    label: "Tabs",
    category: "Navigation & Layout",
    paths: [
      "M2 4C2 3.17 2.67 2.5 3.5 2.5H12.5C13.33 2.5 14 3.17 14 4V12C14 12.83 13.33 13.5 12.5 13.5H3.5C2.67 13.5 2 12.83 2 12V4Z",
      "M2 6H14M6.5 2.5V6M10.5 2.5V6",
    ],
  },
  {
    name: "breadcrumb",
    label: "Breadcrumb",
    category: "Navigation & Layout",
    paths: [
      "M2 8H4.25M6.25 6L7.75 8L6.25 10M9.25 8H11.25M12.5 6L14 8L12.5 10",
    ],
  },
  {
    name: "pagination",
    label: "Pagination",
    category: "Navigation & Layout",
    paths: [
      "M4.25 5.5L2 8L4.25 10.5M11.75 5.5L14 8L11.75 10.5",
      "M6.5 6.5H9.5V9.5H6.5V6.5Z",
    ],
  },
  {
    name: "dropdown-menu",
    label: "Dropdown Menu",
    category: "Navigation & Layout",
    paths: [
      "M3 2.75H8.5M10.75 2.75L12 4L13.25 2.75",
      "M3 6.25C3 5.7 3.45 5.25 4 5.25H12C12.55 5.25 13 5.7 13 6.25V12.5C13 13.05 12.55 13.5 12 13.5H4C3.45 13.5 3 13.05 3 12.5V6.25Z",
      "M5.25 8.25H10.75M5.25 10.75H9",
    ],
  },
  {
    name: "tooltip",
    label: "Tooltip",
    category: "Navigation & Layout",
    paths: [
      "M2.5 4.25C2.5 3.42 3.17 2.75 4 2.75H12C12.83 2.75 13.5 3.42 13.5 4.25V9.5C13.5 10.33 12.83 11 12 11H9.5L8 13L6.5 11H4C3.17 11 2.5 10.33 2.5 9.5V4.25Z",
      "M5.5 6.75H10.5",
    ],
  },
  {
    name: "modal",
    label: "Modal Dialog",
    category: "Navigation & Layout",
    paths: [
      "M2.25 3.75C2.25 2.92 2.92 2.25 3.75 2.25H12.25C13.08 2.25 13.75 2.92 13.75 3.75V12.25C13.75 13.08 13.08 13.75 12.25 13.75H3.75C2.92 13.75 2.25 13.08 2.25 12.25V3.75Z",
      "M2.25 6H13.75M10.5 4.15H11.5M5 9.5H11",
    ],
  },
  {
    name: "drawer",
    label: "Slide Drawer",
    category: "Navigation & Layout",
    paths: [
      "M2 3.5C2 2.67 2.67 2 3.5 2H12.5C13.33 2 14 2.67 14 3.5V12.5C14 13.33 13.33 14 12.5 14H3.5C2.67 14 2 13.33 2 12.5V3.5Z",
      "M9.25 2V14M6.5 6.5L5 8L6.5 9.5",
    ],
  },
  {
    name: "app-shell",
    label: "App Shell",
    category: "Navigation & Layout",
    paths: [
      "M2 3.5C2 2.67 2.67 2 3.5 2H12.5C13.33 2 14 2.67 14 3.5V12.5C14 13.33 13.33 14 12.5 14H3.5C2.67 14 2 13.33 2 12.5V3.5Z",
      "M2 5.25H14M5.75 5.25V14M10.75 5.25V14",
    ],
  },
  {
    name: "topbar",
    label: "Topbar",
    category: "Navigation & Layout",
    paths: [
      "M2 3.5C2 2.67 2.67 2 3.5 2H12.5C13.33 2 14 2.67 14 3.5V12.5C14 13.33 13.33 14 12.5 14H3.5C2.67 14 2 13.33 2 12.5V3.5Z",
      "M2 6H14M4.5 4H7.5M10.5 4H11.5",
    ],
  },
  {
    name: "sidebar",
    label: "Sidebar",
    category: "Navigation & Layout",
    paths: [
      "M2 3.5C2 2.67 2.67 2 3.5 2H12.5C13.33 2 14 2.67 14 3.5V12.5C14 13.33 13.33 14 12.5 14H3.5C2.67 14 2 13.33 2 12.5V3.5Z",
      "M6.5 2V14M3.75 5.25H4.75M3.75 8H4.75M3.75 10.75H4.75",
    ],
  },
  {
    name: "page-header",
    label: "Page Header",
    category: "Navigation & Layout",
    paths: [
      "M2.5 3.5H7.5M2.5 6.5H10.5M2.5 9.5H13.5M11.25 3.5H13.5",
      "M2.5 12.5H9.5",
    ],
  },
  {
    name: "page-layout",
    label: "Page Layout",
    category: "Navigation & Layout",
    paths: [
      "M2 3.5C2 2.67 2.67 2 3.5 2H12.5C13.33 2 14 2.67 14 3.5V12.5C14 13.33 13.33 14 12.5 14H3.5C2.67 14 2 13.33 2 12.5V3.5Z",
      "M2 5.5H14M9.75 5.5V14",
    ],
  },

  // ================= DISPLAY & FEEDBACK (17) =================
  {
    name: "icon",
    label: "Icon Primitive",
    category: "Display & Feedback",
    paths: [
      "M5 2.5C6.38 2.5 7.5 3.62 7.5 5C7.5 6.38 6.38 7.5 5 7.5C3.62 7.5 2.5 6.38 2.5 5C2.5 3.62 3.62 2.5 5 2.5Z",
      "M11 2.5L13.5 7.25H8.5L11 2.5Z",
      "M2.75 9.25H7.25V13.75H2.75V9.25Z",
      "M11 9.25V13.75M8.75 11.5H13.25",
    ],
  },
  {
    name: "icon-set",
    label: "Icon Set",
    category: "Display & Feedback",
    paths: [
      "M2.5 2.5H5.5V5.5H2.5V2.5ZM6.5 2.5H9.5V5.5H6.5V2.5ZM10.5 2.5H13.5V5.5H10.5V2.5Z",
      "M2.5 6.5H5.5V9.5H2.5V6.5ZM6.5 6.5H9.5V9.5H6.5V6.5ZM10.5 6.5H13.5V9.5H10.5V6.5Z",
      "M2.5 10.5H5.5V13.5H2.5V10.5ZM6.5 10.5H9.5V13.5H6.5V10.5ZM10.5 10.5H13.5V13.5H10.5V10.5Z",
    ],
  },
  {
    name: "badge",
    label: "Badge",
    category: "Display & Feedback",
    paths: [
      "M2 6C2 4.9 2.9 4 4 4H12C13.1 4 14 4.9 14 6V10C14 11.1 13.1 12 12 12H4C2.9 12 2 11.1 2 10V6Z",
      "M4.75 8H5.15M7.25 8H11",
    ],
  },
  {
    name: "avatar",
    label: "Avatar",
    category: "Display & Feedback",
    paths: [
      "M8 2C4.69 2 2 4.69 2 8C2 11.31 4.69 14 8 14C11.31 14 14 11.31 14 8C14 4.69 11.31 2 8 2Z",
      "M8 5C9.1 5 10 5.9 10 7C10 8.1 9.1 9 8 9C6.9 9 6 8.1 6 7C6 5.9 6.9 5 8 5Z",
      "M4.5 12.5C5.25 11.1 6.5 10.5 8 10.5C9.5 10.5 10.75 11.1 11.5 12.5",
    ],
  },
  {
    name: "card",
    label: "Card",
    category: "Display & Feedback",
    paths: [
      "M2.25 3.75C2.25 2.92 2.92 2.25 3.75 2.25H12.25C13.08 2.25 13.75 2.92 13.75 3.75V12.25C13.75 13.08 13.08 13.75 12.25 13.75H3.75C2.92 13.75 2.25 13.08 2.25 12.25V3.75Z",
      "M2.25 6.5H13.75M4.75 9.25H9.5M4.75 11.25H7.75",
    ],
  },
  {
    name: "callout",
    label: "Callout",
    category: "Display & Feedback",
    paths: [
      "M8 2C4.69 2 2 4.69 2 8C2 11.31 4.69 14 8 14C11.31 14 14 11.31 14 8C14 4.69 11.31 2 8 2Z",
      "M8 7.25V11M8 5.15V5.25",
    ],
  },
  {
    name: "toast",
    label: "Toast",
    category: "Display & Feedback",
    paths: [
      "M2 5.25C2 4.42 2.67 3.75 3.5 3.75H12.5C13.33 3.75 14 4.42 14 5.25V10.75C14 11.58 13.33 12.25 12.5 12.25H3.5C2.67 12.25 2 11.58 2 10.75V5.25Z",
      "M4.5 8.25L6.25 10L9.25 6.75M11.5 6.75V9.25",
    ],
  },
  {
    name: "accordion",
    label: "Accordion",
    category: "Display & Feedback",
    paths: [
      "M2.5 3.5H13.5M2.5 7.25H13.5M11.25 6.25L12.75 7.5L11.25 8.75M2.5 10.5H8.5M2.5 12.75H13.5",
    ],
  },
  {
    name: "tree-view",
    label: "Tree View",
    category: "Display & Feedback",
    paths: [
      "M3 3H7.5M5 3V12.5M5 7.5H12M5 12.5H12",
      "M9.25 6.5H12.75M9.25 11.5H12.75",
    ],
  },
  {
    name: "kbd",
    label: "Keycap Kbd",
    category: "Display & Feedback",
    paths: [
      "M2.25 4.25C2.25 3.42 2.92 2.75 3.75 2.75H12.25C13.08 2.75 13.75 3.42 13.75 4.25V11.25C13.75 12.08 13.08 12.75 12.25 12.75H3.75C2.92 12.75 2.25 12.08 2.25 11.25V4.25Z",
      "M5.25 5.5V10M5.25 8L8 5.5M6.25 7.25L8.25 10M10.75 6V10",
    ],
  },
  {
    name: "progress",
    label: "Progress",
    category: "Display & Feedback",
    paths: [
      "M2 6.25C2 5.42 2.67 4.75 3.5 4.75H12.5C13.33 4.75 14 5.42 14 6.25V9.75C14 10.58 13.33 11.25 12.5 11.25H3.5C2.67 11.25 2 10.58 2 9.75V6.25Z",
      "M3.75 8H10.25",
    ],
  },
  {
    name: "skeleton",
    label: "Skeleton",
    category: "Display & Feedback",
    paths: [
      "M2.5 3.5H6.5V6H2.5V3.5Z",
      "M8.5 3.5H13.5M8.5 6H12M2.5 9H13.5M2.5 12H10",
    ],
  },

  {
    name: "table",
    label: "Table",
    category: "Display & Feedback",
    paths: [
      "M2 3.75C2 2.92 2.67 2.25 3.5 2.25H12.5C13.33 2.25 14 2.92 14 3.75V12.25C14 13.08 13.33 13.75 12.5 13.75H3.5C2.67 13.75 2 13.08 2 12.25V3.75Z",
      "M2 6.25H14M2 10H14",
      "M7.25 6.25V13.75",
    ],
  },
  {
    name: "scroll-area",
    label: "Scroll Area",
    category: "Display & Feedback",
    paths: [
      "M2 3.75C2 2.92 2.67 2.25 3.5 2.25H12.5C13.33 2.25 14 2.92 14 3.75V12.25C14 13.08 13.33 13.75 12.5 13.75H3.5C2.67 13.75 2 13.08 2 12.25V3.75Z",
      "M4.75 5.5H9M4.75 8H9M4.75 10.5H7.5",
      "M11.5 4.75V7.75",
    ],
  },
  {
    name: "separator",
    label: "Separator",
    category: "Display & Feedback",
    paths: [
      "M2 8H14",
      "M4.5 4.5H11.5M4.5 11.5H11.5",
    ],
  },
  {
    name: "resizable",
    label: "Resizable Panels",
    category: "Display & Feedback",
    paths: [
      "M2 3.75C2 2.92 2.67 2.25 3.5 2.25H12.5C13.33 2.25 14 2.92 14 3.75V12.25C14 13.08 13.33 13.75 12.5 13.75H3.5C2.67 13.75 2 13.08 2 12.25V3.75Z",
      "M8 2.25V13.75",
      "M5.25 6.5 3.75 8l1.5 1.5M10.75 6.5 12.25 8l-1.5 1.5",
    ],
  },
  {
    name: "aspect-ratio",
    label: "Aspect Ratio",
    category: "Display & Feedback",
    paths: [
      "M2 4.75C2 4.06 2.56 3.5 3.25 3.5H12.75C13.44 3.5 14 4.06 14 4.75V11.25C14 11.94 13.44 12.5 12.75 12.5H3.25C2.56 12.5 2 11.94 2 11.25V4.75Z",
      "M4.25 7.5V5.75H6M11.75 8.5V10.25H10",
    ],
  },

  // ================= CHARTS & DATA (12) =================
  {
    name: "metric-card",
    label: "Metric Card",
    category: "Charts & Data",
    paths: [
      "M2.25 3.75C2.25 2.92 2.92 2.25 3.75 2.25H12.25C13.08 2.25 13.75 2.92 13.75 3.75V12.25C13.75 13.08 13.08 13.75 12.25 13.75H3.75C2.92 13.75 2.25 13.08 2.25 12.25V3.75Z",
      "M4.5 10L6.75 7.75L8.5 9.25L11.5 5.75M9.5 5.75H11.5V7.75",
    ],
  },
  {
    name: "area-chart",
    label: "Area Chart",
    category: "Charts & Data",
    paths: [
      "M2.25 2.75V13.25H13.75",
      "M2.25 11.5L5.75 7.5L8.75 9.25L13.25 4.25V13.25",
      "M4.5 11.25H11.5",
    ],
  },
  {
    name: "chart-card",
    label: "Bar Chart Card",
    category: "Charts & Data",
    paths: [
      "M2.25 13.25H13.75M4 13.25V8.5H6.25V13.25M7.25 13.25V5H9.5V13.25M10.5 13.25V3H12.75V13.25",
    ],
  },
  {
    name: "line-chart",
    label: "Line Chart",
    category: "Charts & Data",
    paths: [
      "M2.25 2.75V13.25H13.75",
      "M3.5 10.5L6.5 6.5L9.5 8.5L13.25 4",
      "M3.5 6.5L6.5 9.25L9.5 11L13.25 9.5",
    ],
  },
  {
    name: "bar-list",
    label: "Bar List",
    category: "Charts & Data",
    paths: [
      "M2.5 3.75H13.5M2.5 6.75H10.5M2.5 9.75H8M2.5 12.75H5.5",
    ],
  },
  {
    name: "activity-rings",
    label: "Activity Rings",
    category: "Charts & Data",
    paths: [
      "M8 2C11.31 2 14 4.69 14 8C14 11.31 11.31 14 8 14C4.69 14 2 11.31 2 8C2 5.8 3.18 3.88 4.95 2.83",
      "M8 4.75C9.79 4.75 11.25 6.21 11.25 8C11.25 9.79 9.79 11.25 8 11.25C6.21 11.25 4.75 9.79 4.75 8",
    ],
  },
  {
    name: "heatmap-chart",
    label: "Heatmap",
    category: "Charts & Data",
    paths: [
      "M2.25 3H5.25V6H2.25V3ZM6.5 3H9.5V6H6.5V3ZM10.75 3H13.75V6H10.75V3Z",
      "M2.25 7.25H5.25V10.25H2.25V7.25ZM6.5 7.25H9.5V10.25H6.5V7.25ZM10.75 7.25H13.75V10.25H10.75V7.25Z",
      "M2.25 11.5H5.25V13.75H2.25V11.5ZM6.5 11.5H9.5V13.75H6.5V11.5Z",
    ],
  },
  {
    name: "funnel-chart",
    label: "Funnel Chart",
    category: "Charts & Data",
    paths: [
      "M2.25 3H13.75L9.75 8V13L6.25 12V8L2.25 3Z",
      "M4.5 5.75H11.5",
    ],
  },
  {
    name: "radar-chart",
    label: "Radar Chart",
    category: "Charts & Data",
    paths: [
      "M8 2L13.5 6L11.4 13H4.6L2.5 6L8 2Z",
      "M8 5L10.75 7L9.7 10.5H6.3L5.25 7L8 5Z",
      "M8 2V5M13.5 6L10.75 7M2.5 6L5.25 7",
    ],
  },
  {
    name: "combo-chart",
    label: "Combo Chart",
    category: "Charts & Data",
    paths: [
      "M2.25 13.25H13.75M4 13.25V9H6.25V13.25M7.5 13.25V6.75H9.75V13.25M11 13.25V8.5H13.25V13.25",
      "M3.5 6.5L7.5 3.5L12.5 5",
    ],
  },
  {
    name: "stage-bars",
    label: "Stage Bars",
    category: "Charts & Data",
    paths: [
      "M2.25 4.25H13.75V7H2.25V4.25ZM6 4.25V7M10 4.25V7",
      "M2.25 9.25H13.75V12H2.25V9.25ZM5 9.25V12M8.75 9.25V12",
    ],
  },
  {
    name: "uptime-strip",
    label: "Uptime Strip",
    category: "Charts & Data",
    paths: [
      "M2.25 5V11M4.5 4.25V11.75M6.75 5V11M9 3.75V12.25M11.25 5V11M13.5 4.5V11.5",
    ],
  },

  // ================= AGENTIC & SYSTEM / TEMPLATES (14) =================
  {
    name: "agent-composer",
    label: "Agent Composer",
    category: "Agentic & System",
    paths: [
      "M2.25 3.75C2.25 2.92 2.92 2.25 3.75 2.25H12.25C13.08 2.25 13.75 2.92 13.75 3.75V12.25C13.75 13.08 13.08 13.75 12.25 13.75H3.75C2.92 13.75 2.25 13.08 2.25 12.25V3.75Z",
      "M4.5 5.5H9.5M4.5 8H7.5",
      "M11 11L9.5 9.5M11 11L9.5 12.5M11 11H8",
    ],
  },
  {
    name: "agent-thinking",
    label: "Agent Thinking",
    category: "Agentic & System",
    paths: [
      "M8 2.25L9.2 5.8L12.75 7L9.2 8.2L8 11.75L6.8 8.2L3.25 7L6.8 5.8L8 2.25Z",
      "M4.5 13.25H4.65M8 13.25H8.15M11.5 13.25H11.65",
    ],
  },
  {
    name: "agent-trace",
    label: "Agent Trace",
    category: "Agentic & System",
    paths: [
      "M4 4C4.55 4 5 4.45 5 5C5 5.55 4.55 6 4 6C3.45 6 3 5.55 3 5C3 4.45 3.45 4 4 4Z",
      "M4 10C4.55 10 5 10.45 5 11C5 11.55 4.55 12 4 12C3.45 12 3 11.55 3 11C3 10.45 3.45 10 4 10Z",
      "M4 6V10M7.5 5H13M7.5 8H11.5M7.5 11H13",
    ],
  },
  {
    name: "multi-agent-panel",
    label: "Multi-Agent Swarm",
    category: "Agentic & System",
    paths: [
      "M8 3C9.1 3 10 3.9 10 5C10 6.1 9.1 7 8 7C6.9 7 6 6.1 6 5C6 3.9 6.9 3 8 3Z",
      "M4.25 9.5C5.08 9.5 5.75 10.17 5.75 11C5.75 11.83 5.08 12.5 4.25 12.5C3.42 12.5 2.75 11.83 2.75 11C2.75 10.17 3.42 9.5 4.25 9.5Z",
      "M11.75 9.5C12.58 9.5 13.25 10.17 13.25 11C13.25 11.83 12.58 12.5 11.75 12.5C10.92 12.5 10.25 11.83 10.25 11C10.25 10.17 10.92 9.5 11.75 9.5Z",
      "M6.75 6.5L5 9.5M9.25 6.5L11 9.5M5.75 11H10.25",
    ],
  },
  {
    name: "code-block",
    label: "Code Block",
    category: "Agentic & System",
    paths: [
      "M5.5 4.5L2 8L5.5 11.5M10.5 4.5L14 8L10.5 11.5M9 3.25L7 12.75",
    ],
  },
  {
    name: "data-table",
    label: "Data Table",
    category: "Agentic & System",
    paths: [
      "M2 3.5C2 2.67 2.67 2 3.5 2H12.5C13.33 2 14 2.67 14 3.5V12.5C14 13.33 13.33 14 12.5 14H3.5C2.67 14 2 13.33 2 12.5V3.5Z",
      "M2 6H14M2 10H14M6.5 6V14M10.5 6V14",
    ],
  },
  {
    name: "command-palette",
    label: "Command Palette",
    category: "Agentic & System",
    paths: [
      "M6.75 6.75V4.75C6.75 3.78 5.97 3 5 3C4.03 3 3.25 3.78 3.25 4.75C3.25 5.72 4.03 6.5 5 6.5H11C11.97 6.5 12.75 5.72 12.75 4.75C12.75 3.78 11.97 3 11 3C10.03 3 9.25 3.78 9.25 4.75V11.25C9.25 12.22 10.03 13 11 13C11.97 13 12.75 12.22 12.75 11.25C12.75 10.28 11.97 9.5 11 9.5H5C4.03 9.5 3.25 10.28 3.25 11.25C3.25 12.22 4.03 13 5 13C5.97 13 6.75 12.22 6.75 11.25V6.75Z",
    ],
  },
  {
    name: "notification-center",
    label: "Notifications",
    category: "Agentic & System",
    paths: [
      "M4.25 11V7C4.25 4.93 5.93 3.25 8 3.25C10.07 3.25 11.75 4.93 11.75 7V11L13.25 12.25H2.75L4.25 11Z",
      "M6.5 12.5C6.75 13.4 7.3 14 8 14C8.7 14 9.25 13.4 9.5 12.5M8 2V3.25",
    ],
  },
  {
    name: "auth-card",
    label: "Auth & Lock",
    category: "Agentic & System",
    paths: [
      "M3.5 7.5C3.5 6.95 3.95 6.5 4.5 6.5H11.5C12.05 6.5 12.5 6.95 12.5 7.5V12.5C12.5 13.05 12.05 13.5 11.5 13.5H4.5C3.95 13.5 3.5 13.05 3.5 12.5V7.5Z",
      "M5.5 6.5V4.75C5.5 3.37 6.62 2.25 8 2.25C9.38 2.25 10.5 3.37 10.5 4.75V6.5",
      "M8 9.5V11",
    ],
  },
  {
    name: "settings-panel",
    label: "Settings Sliders",
    category: "Agentic & System",
    paths: [
      "M2.5 4.5H13.5M2.5 8H13.5M2.5 11.5H13.5",
      "M5.5 3V6M10.5 6.5V9.5M7 10V13",
    ],
  },
  {
    name: "template-ai-workspace",
    label: "AI Workspace",
    category: "Agentic & System",
    paths: [
      "M2 3.5C2 2.67 2.67 2 3.5 2H12.5C13.33 2 14 2.67 14 3.5V12.5C14 13.33 13.33 14 12.5 14H3.5C2.67 14 2 13.33 2 12.5V3.5Z",
      "M5.75 2V14M10 5.25L10.75 7L12.5 7.75L10.75 8.5L10 10.25L9.25 8.5L7.5 7.75L9.25 7L10 5.25Z",
    ],
  },
  {
    name: "template-analytics",
    label: "Analytics App",
    category: "Agentic & System",
    paths: [
      "M2 3.5C2 2.67 2.67 2 3.5 2H12.5C13.33 2 14 2.67 14 3.5V12.5C14 13.33 13.33 14 12.5 14H3.5C2.67 14 2 13.33 2 12.5V3.5Z",
      "M4.5 11.5V8.5M8 11.5V6M11.5 11.5V4.5",
    ],
  },
  {
    name: "template-billing",
    label: "Billing Portal",
    category: "Agentic & System",
    paths: [
      "M2 4.5C2 3.67 2.67 3 3.5 3H12.5C13.33 3 14 3.67 14 4.5V11.5C14 12.33 13.33 13 12.5 13H3.5C2.67 13 2 12.33 2 11.5V4.5Z",
      "M2 6.25H14M4.5 9.75H7.5",
    ],
  },
  {
    name: "template-settings",
    label: "Org Settings",
    category: "Agentic & System",
    paths: [
      "M8 2.25L13 4.5V8C13 10.95 10.85 13.15 8 14C5.15 13.15 3 10.95 3 8V4.5L8 2.25Z",
      "M6 8.25L7.5 9.75L10.25 6.75",
    ],
  },
] as const satisfies readonly DxIconDef[];

export type DxIconName = (typeof dxIcons)[number]["name"];

export const dxIconMap = Object.fromEntries(
  dxIcons.map((icon) => [icon.name, icon]),
) as unknown as Record<DxIconName, DxIconDef<DxIconName>>;

export const componentIconMap: Record<string, DxIconName> = {
  button: "button",
  "icon-button": "icon-button",
  "button-group": "button-group",
  segmented: "segmented",
  switch: "switch",
  checkbox: "checkbox",
  "radio-card": "radio-card",
  "theme-toggle": "theme-toggle",
  input: "input",
  textarea: "textarea",
  select: "select",
  "input-otp": "input-otp",
  slider: "slider",
  "token-input": "token-input",
  "date-picker": "date-picker",
  "date-range-picker": "date-picker",
  label: "input",
  field: "input",
  "radio-group": "radio-card",
  "input-group": "input",
  combobox: "select",
  "file-upload": "file-upload",
  tabs: "tabs",
  breadcrumb: "breadcrumb",
  pagination: "pagination",
  "dropdown-menu": "dropdown-menu",
  tooltip: "tooltip",
  modal: "modal",
  dialog: "modal",
  drawer: "drawer",
  toggle: "switch",
  "toggle-group": "segmented",
  spinner: "progress",
  empty: "callout",
  item: "table",
  calendar: "date-picker",
  "native-select": "select",
  carousel: "aspect-ratio",
  popover: "tooltip",
  "alert-dialog": "modal",
  "hover-card": "tooltip",
  "context-menu": "dropdown-menu",
  command: "command-palette",
  "navigation-menu": "topbar",
  menubar: "dropdown-menu",
  collapsible: "accordion",
  icon: "icon",
  "icon-set": "icon-set",
  badge: "badge",
  avatar: "avatar",
  card: "card",
  callout: "callout",
  toast: "toast",
  accordion: "accordion",
  "tree-view": "tree-view",
  kbd: "kbd",
  typography: "textarea",
  progress: "progress",
  skeleton: "skeleton",
  table: "table",
  "scroll-area": "scroll-area",
  separator: "separator",
  resizable: "resizable",
  "aspect-ratio": "aspect-ratio",
  "metric-card": "metric-card",
  "area-chart": "area-chart",
  "chart-card": "chart-card",
  "line-chart": "line-chart",
  "bar-list": "bar-list",
  "activity-rings": "activity-rings",
  "heatmap-chart": "heatmap-chart",
  "funnel-chart": "funnel-chart",
  "radar-chart": "radar-chart",
  "combo-chart": "combo-chart",
  "stage-bars": "stage-bars",
  "uptime-strip": "uptime-strip",
  "agent-composer": "agent-composer",
  "agent-thinking": "agent-thinking",
  "agent-trace": "agent-trace",
  "multi-agent-panel": "multi-agent-panel",
  "tool-approval": "agent-composer",
  "run-timeline": "agent-trace",
  "token-meter": "metric-card",
  "eval-table": "data-table",
  "agent-fleet": "multi-agent-panel",
  "run-failure": "callout",
  "context-window": "metric-card",
  "log-stream": "terminal",
  "diff-view": "code-block",
  "code-block": "code-block",
  "data-table": "data-table",
  "command-palette": "command-palette",
  "notification-center": "notification-center",
  "auth-card": "auth-card",
  "settings-panel": "settings-panel",
  "app-shell": "app-shell",
  topbar: "topbar",
  sidebar: "sidebar",
  "page-header": "page-header",
  "page-layout": "page-layout",
  "template-ai-workspace": "template-ai-workspace",
  "template-analytics": "template-analytics",
  "template-billing": "template-billing",
  "template-settings": "template-settings",
};

export function getComponentIcon(slug: string): DxIconName {
  return componentIconMap[slug] ?? "icon";
}
