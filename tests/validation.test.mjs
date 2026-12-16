import { test } from "node:test";
import assert from "node:assert/strict";
import { contactSchema } from "../src/features/contacts/schema.ts";
import { canWrite } from "../src/lib/permissions.ts";

const person = {
  kind: "person", first_name: "Ana", last_name: "", company_name: "", email: "",
  phone: "", address: "", country: "", notes: "", tags: "nuevo, consulta",
  status: "lead", assigned_user_id: "",
};

test("validates and normalizes contacts without duplicating their identity", () => {
  const lead = contactSchema.parse(person);
  const client = contactSchema.parse({ ...person, status: "client" });
  assert.deepEqual(lead.tags, ["nuevo", "consulta"]);
  assert.equal(lead.assigned_user_id, null);
  assert.equal(client.status, "client");
  assert.equal(client.first_name, lead.first_name);
});

test("rejects missing names, invalid emails and invalid assigned users", () => {
  assert.equal(contactSchema.safeParse({ ...person, first_name: " " }).success, false);
  assert.equal(contactSchema.safeParse({ ...person, email: "invalid" }).success, false);
  assert.equal(contactSchema.safeParse({ ...person, assigned_user_id: "not-a-uuid" }).success, false);
  assert.equal(contactSchema.safeParse({ ...person, kind: "company", first_name: "", company_name: "Empresa" }).success, true);
});

test("only staff writers can modify records", () => {
  for (const role of ["owner", "admin", "manager", "employee"]) assert.equal(canWrite(role), true);
  for (const role of ["viewer", "client", "", "OWNER"]) assert.equal(canWrite(role), false);
});
