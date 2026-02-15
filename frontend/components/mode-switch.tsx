"use client";

type Props = {
  mode: "diagnosis" | "learning";
  onChange: (mode: "diagnosis" | "learning") => void;
};

export function ModeSwitch({ mode, onChange }: Props) {
  return (
    <select value={mode} onChange={(e) => onChange(e.target.value as "diagnosis" | "learning") }>
      <option value="diagnosis">Diagnosis Mode</option>
      <option value="learning">Learning Mode</option>
    </select>
  );
}