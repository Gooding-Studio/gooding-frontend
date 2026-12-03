import { useState } from "react";
import Switch from "./Switch";

export default {
  title: "Components/Switch",
  component: Switch,
};

export const Controlled = () => {
  const [on, setOn] = useState(false);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <Switch checked={on} onChange={setOn} label="푸시 알림" />
      <span style={{ fontSize: 13 }}>{on ? "켜짐" : "꺼짐"}</span>
    </div>
  );
};

export const States = () => (
  <div style={{ display: "flex", gap: 16 }}>
    <Switch checked={false} label="꺼짐" />
    <Switch checked label="켜짐" />
  </div>
);
