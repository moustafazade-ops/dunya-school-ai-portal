import {
  CalendarRange,
  ClipboardList,
  Trophy,
  Sun,
  Utensils,
  Wallet,
  Mail,
  PenLine,
} from "lucide-react";

export const sections = [
  { key: "weekly", label: "Weekly grades", icon: CalendarRange },
  { key: "classnotes", label: "Class notes", icon: ClipboardList },
  { key: "success", label: "Achievements", icon: Trophy },
  { key: "summer", label: "Summer work", icon: Sun },
  { key: "menu", label: "Lunch menu", icon: Utensils },
  { key: "tuition", label: "Tuition", icon: Wallet },
  { key: "letters", label: "My letters", icon: Mail },
  { key: "write", label: "Write a letter", icon: PenLine },
] as const;
