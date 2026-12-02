import { describe, expect, it } from "vitest";
import { createWorkOrder, listOrganizations, listProperties, listWorkOrders } from "./operations";

describe("Supabase operations fail closed when unconfigured", () => {
  it("does not list organizations without a configured client", async () => {
    await expect(listOrganizations()).rejects.toThrow("Supabase not configured");
  });

  it("does not list properties without a configured client", async () => {
    await expect(listProperties("org-1")).rejects.toThrow("Supabase not configured");
  });

  it("does not list work orders without a configured client", async () => {
    await expect(listWorkOrders("org-1")).rejects.toThrow("Supabase not configured");
  });

  it("does not create work orders without a configured client", async () => {
    await expect(createWorkOrder("org-1", "property-1", "Test task")).rejects.toThrow("Supabase not configured");
  });
});
