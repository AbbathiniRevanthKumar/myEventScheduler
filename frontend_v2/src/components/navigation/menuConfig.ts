import {
  Bell,
  Briefcase,
  Cpu,
  Key,
  LayoutDashboard,
  ListTodo,
  Settings2,
  Users,
  Webhook,
} from "lucide-react";

export const menuGroup = {
  main: [
    { title: "overview", icon: LayoutDashboard, path: "/" },
    { title: "jobs", icon: Briefcase, path: "/jobs" },
  ],
  // developer: [
  //   { title: "API keys", icon: Key, path: "/api-keys" },
  //   { title: "webhooks", icon: Webhook, path: "/webhooks" },
  // ],
  // administration: [
  //   { title: "users", icon: Users, path: "/users" },
  //   { title: "workers", icon: Cpu, path: "/workers" },
  //   { title: "queues", icon: ListTodo, path: "/queues" },
  //   { title: "events", icon: Bell, path: "/events" },
  //   { title: "system", icon: Settings2, path: "/system" },
  // ],
};
