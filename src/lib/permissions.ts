export function canWrite(role: string) {
  return ["owner", "admin", "manager", "employee"].includes(role);
}
