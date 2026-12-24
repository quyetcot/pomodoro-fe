import type { ThemeConfig } from "antd";

// Giá trị màu phải khớp với src/assets/tokens.css
export const theme: ThemeConfig = {
  token: {
    colorPrimary: "#c63f24",
    colorError: "#b3261e",
    colorSuccess: "#55744a",
    colorText: "#2e2a26",
    colorTextSecondary: "#6f665c",
    colorBorder: "#e4d9c8",
    colorBgContainer: "#fffdf8",
    borderRadius: 22,
    controlHeight: 44,
    fontSize: 16,
    fontFamily: "'Segoe UI', -apple-system, Roboto, sans-serif",
  },
};
