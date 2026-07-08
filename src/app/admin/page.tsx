"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type {
  AdminCategory,
  AdminTable,
  MenuItem,
  MenuItemStatus,
  PreparationStation,
  RestaurantSettings,
  StaffMember,
  TagOption,
} from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { getMenuCategoriesByRestaurant, getMenuItemsByRestaurant, getMenuTagsByRestaurant } from "@/lib/services/menu-service";
import { getRestaurantSettingsById } from "@/lib/services/restaurant-service";
import { getStaffMembersByRestaurant } from "@/lib/services/staff-service";
import { getTablesByRestaurantId } from "@/lib/services/table-service";

const tabs = ["menu", "categories", "tables", "branding", "staff"] as const;

type Tab = (typeof tabs)[number];

type ItemFormState = {
  name: string;
  description: string;
  categoryId: string;
  priceDzd: string;
  tags: string[];
  availability: MenuItemStatus;
  preparationStation: PreparationStation;
};

const defaultItemFormState = {
  name: "",
  description: "",
  categoryId: "starters",
  priceDzd: "",
  tags: [] as string[],
  availability: "active" as MenuItemStatus,
  preparationStation: "Kitchen" as PreparationStation,
};

const statusStyle: Record<MenuItemStatus, string> = {
  active: "bg-emerald-100 text-emerald-700",
  hidden: "bg-slate-100 text-slate-700",
  "sold-out": "bg-amber-100 text-amber-700",
};

const fallbackSettings: RestaurantSettings = {
  name: "RestaurantFlow Demo",
  logoPlaceholder: "RF",
  primaryColor: "#f59e0b",
  currency: "DZD",
  serviceFee: 5,
  taxRate: 19,
  defaultLanguage: "French",
  languages: ["French", "Arabic", "English"],
  rtlSupportPlanned: true,
};

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>("menu");
  const initialCategories = getMenuCategoriesByRestaurant("restaurant-flow") as AdminCategory[];
  const initialTags = getMenuTagsByRestaurant("restaurant-flow") as TagOption[];
  const initialTables = getTablesByRestaurantId("restaurant-flow") as AdminTable[];
  const initialItems = getMenuItemsByRestaurant("restaurant-flow");
  const initialSettings = getRestaurantSettingsById("restaurant-flow");
  const initialStaff = getStaffMembersByRestaurant("restaurant-flow");
  const [items, setItems] = useState<MenuItem[]>(initialItems);
  const [categories, setCategories] = useState<AdminCategory[]>(initialCategories);
  const [tags, setTags] = useState<TagOption[]>(initialTags);
  const [tables, setTables] = useState<AdminTable[]>(initialTables);
  const [settings, setSettings] = useState<RestaurantSettings>(initialSettings ?? fallbackSettings);
  const [staff, setStaff] = useState<StaffMember[]>(initialStaff);
  const [feedback, setFeedback] = useState("Local backoffice changes are simulated for this demo.");
  const [showItemForm, setShowItemForm] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [itemForm, setItemForm] = useState<ItemFormState>(defaultItemFormState);
  const [previewQrTableId, setPreviewQrTableId] = useState<string | null>(initialTables[0]?.id ?? null);

  const categoryOptions = useMemo(
    () => categories.map((category) => ({ id: category.id, name: category.name })),
    [categories],
  );

  const resetItemForm = () => {
    setItemForm(defaultItemFormState);
    setEditingItem(null);
    setShowItemForm(false);
  };

  const openNewItemForm = () => {
    setEditingItem(null);
    setItemForm(defaultItemFormState);
    setShowItemForm(true);
  };

  const openEditItemForm = (item: MenuItem) => {
    setEditingItem(item);
    setItemForm({
      name: item.name,
      description: item.description,
      categoryId: item.categoryId,
      priceDzd: String(item.priceDzd),
      tags: item.tags,
      availability: item.status,
      preparationStation: item.preparationStation,
    });
    setShowItemForm(true);
  };

  const saveItem = (event: React.FormEvent) => {
    event.preventDefault();
    const parsedPrice = Number(itemForm.priceDzd);
    if (!itemForm.name || Number.isNaN(parsedPrice)) {
      setFeedback("Please fill in the item name and a valid price.");
      return;
    }

    const payload: MenuItem = {
      id: editingItem?.id ?? `item-${Date.now()}`,
      restaurantId: "restaurant-flow",
      name: itemForm.name,
      description: itemForm.description,
      priceDzd: parsedPrice,
      categoryId: itemForm.categoryId,
      tags: itemForm.tags,
      status: itemForm.availability,
      preparationStation: itemForm.preparationStation,
    };

    setItems((current) => {
      if (editingItem) {
        return current.map((item) => (item.id === editingItem.id ? payload : item));
      }
      return [payload, ...current];
    });
    setFeedback(editingItem ? `${payload.name} updated locally.` : `${payload.name} added to the menu.`);
    resetItemForm();
  };

  const updateItemAvailability = (itemId: string, next: MenuItemStatus) => {
    setItems((current) => current.map((item) => (item.id === itemId ? { ...item, status: next } : item)));
    setFeedback("Availability updated for this menu item.");
  };

  const toggleItemVisibility = (itemId: string) => {
    setItems((current) =>
      current.map((item) =>
        item.id === itemId ? { ...item, status: item.status === "hidden" ? "active" : "hidden" } : item,
      ),
    );
    setFeedback("Menu visibility updated locally.");
  };

  const addCategory = () => {
    const nextCategory: AdminCategory = {
      id: `category-${Date.now()}`,
      name: "New Category",
      description: "Freshly added for the demo",
      order: categories.length + 1,
    };
    setCategories((current) => [...current, nextCategory]);
    setFeedback("A new category placeholder was added to the backoffice.");
  };

  const renameCategory = (categoryId: string) => {
    setCategories((current) =>
      current.map((category) => (category.id === categoryId ? { ...category, name: `${category.name} • Updated` } : category)),
    );
    setFeedback("Category renamed in the local admin view.");
  };

  const reorderCategories = () => {
    setCategories((current) => {
      if (current.length < 2) return current;
      const [first, ...rest] = current;
      return [...rest, first];
    });
    setFeedback("Categories reordered for the demo layout.");
  };

  const addTag = () => {
    const newTag: TagOption = {
      id: `tag-${Date.now()}`,
      label: "New Tag",
    };
    setTags((current) => [...current, newTag]);
    setFeedback("A new tag was added to the menu tagging system.");
  };

  const toggleTableStatus = (tableId: string) => {
    setTables((current) =>
      current.map((table) => (table.id === tableId ? { ...table, status: table.status === "active" ? "disabled" : "active" } : table)),
    );
    setFeedback("Table availability updated locally.");
  };

  const copyTableLink = async (table: AdminTable) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(table.qrLink);
    }
    setFeedback(`QR link for table ${table.number} copied to the clipboard.`);
  };

  const previewQr = (tableId: string) => {
    setPreviewQrTableId(tableId);
    setFeedback("QR preview is visible for the selected table.");
  };

  const printQr = (table: AdminTable) => {
    setFeedback(`Print layout prepared for table ${table.number}.`);
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const updateSetting = <Key extends keyof RestaurantSettings>(key: Key, value: RestaurantSettings[Key]) => {
    setSettings((current) => ({ ...current, [key]: value }));
  };

  const changeStaffRole = (staffId: string) => {
    setStaff((current) =>
      current.map((member) => {
        if (member.id !== staffId) return member;
        const roles: StaffMember["role"][] = ["Owner", "Manager", "Waiter", "Kitchen", "Cashier"];
        const currentIndex = roles.indexOf(member.role);
        const nextRole = roles[(currentIndex + 1) % roles.length];
        return { ...member, role: nextRole };
      }),
    );
    setFeedback("Staff role updated locally for the demo.");
  };

  const toggleStaffStatus = (staffId: string) => {
    setStaff((current) =>
      current.map((member) => (member.id === staffId ? { ...member, status: member.status === "active" ? "disabled" : "active" } : member)),
    );
    setFeedback("Staff account status updated locally.");
  };

  const addStaffMember = () => {
    const newMember: StaffMember = {
      id: `staff-${Date.now()}`,
      restaurantId: "restaurant-flow",
      branchId: "branch-1",
      name: "New Staff",
      role: "Waiter",
      area: "Floor",
      status: "active",
    };
    setStaff((current) => [newMember, ...current]);
    setFeedback("A new staff member placeholder was added to the mock roster.");
  };

  const previewTable = tables.find((table) => table.id === previewQrTableId) ?? tables[0];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.16),_transparent_35%),linear-gradient(135deg,_#f8fafc_0%,_#fff_100%)] px-4 py-6 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[2rem] border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur sm:p-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">Admin backoffice</p>
            <h1 className="text-2xl font-semibold">Configure the restaurant experience</h1>
            <p className="mt-1 text-sm text-slate-600">Menu setup, table QR links, branding, and staff settings for a polished local demo.</p>
          </div>
          <Link href="/" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-emerald-500 hover:text-emerald-600">
            Back home
          </Link>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${activeTab === tab ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-2xl bg-slate-50 p-3 text-sm text-slate-600">{feedback}</div>

          {activeTab === "menu" ? (
            <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold">Menu management</h2>
                    <p className="text-sm text-slate-500">Control item availability and update the dining experience.</p>
                  </div>
                  <button onClick={openNewItemForm} className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
                    Add item
                  </button>
                </div>
                <div className="space-y-3">
                  {items.map((item) => (
                    <article key={item.id} className="rounded-[1.25rem] border border-slate-200 bg-white p-4 shadow-sm">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-lg font-semibold">{item.name}</p>
                          <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                        </div>
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${statusStyle[item.status]}`}>
                          {item.status}
                        </span>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-600">
                        <span className="rounded-full bg-slate-100 px-3 py-1">{categoryOptions.find((category) => category.id === item.categoryId)?.name ?? "Menu"}</span>
                        <span className="rounded-full bg-slate-100 px-3 py-1">{formatCurrency(item.priceDzd)}</span>
                        <span className="rounded-full bg-slate-100 px-3 py-1">{item.preparationStation}</span>
                        {item.tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <button onClick={() => openEditItemForm(item)} className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
                          Edit
                        </button>
                        <button onClick={() => updateItemAvailability(item.id, "sold-out")} className="rounded-full border border-amber-200 px-3 py-2 text-sm font-medium text-amber-700">
                          Mark sold out
                        </button>
                        <button onClick={() => toggleItemVisibility(item.id)} className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
                          {item.status === "hidden" ? "Activate" : "Hide"}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {showItemForm ? (
                <aside className="rounded-[1.5rem] border border-slate-200 bg-slate-950 p-5 text-white shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">{editingItem ? "Edit item" : "Add item"}</p>
                      <h3 className="text-xl font-semibold">Mock item editor</h3>
                    </div>
                    <button onClick={resetItemForm} className="text-sm text-slate-300">
                      Close
                    </button>
                  </div>
                  <form onSubmit={saveItem} className="mt-4 space-y-3">
                    <input
                      value={itemForm.name}
                      onChange={(event) => setItemForm((current) => ({ ...current, name: event.target.value }))}
                      placeholder="Item name"
                      className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm outline-none"
                    />
                    <textarea
                      value={itemForm.description}
                      onChange={(event) => setItemForm((current) => ({ ...current, description: event.target.value }))}
                      placeholder="Description"
                      rows={3}
                      className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm outline-none"
                    />
                    <select
                      value={itemForm.categoryId}
                      onChange={(event) => setItemForm((current) => ({ ...current, categoryId: event.target.value }))}
                      className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm outline-none"
                    >
                      {categoryOptions.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="number"
                        value={itemForm.priceDzd}
                        onChange={(event) => setItemForm((current) => ({ ...current, priceDzd: event.target.value }))}
                        placeholder="Price"
                        className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm outline-none"
                      />
                      <select
                        value={itemForm.availability}
                        onChange={(event) => setItemForm((current) => ({ ...current, availability: event.target.value as MenuItemStatus }))}
                        className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm outline-none"
                      >
                        <option value="active">Active</option>
                        <option value="hidden">Hidden</option>
                        <option value="sold-out">Sold out</option>
                      </select>
                    </div>
                    <select
                      value={itemForm.preparationStation}
                      onChange={(event) => setItemForm((current) => ({ ...current, preparationStation: event.target.value as PreparationStation }))}
                      className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm outline-none"
                    >
                      <option value="Kitchen">Kitchen</option>
                      <option value="Bar">Bar</option>
                      <option value="Dessert">Dessert</option>
                    </select>
                    <div>
                      <p className="mb-2 text-sm text-slate-300">Tags</p>
                      <div className="flex flex-wrap gap-2">
                        {initialTags.map((tag) => {
                          const isSelected = itemForm.tags.includes(tag.label);
                          return (
                            <button
                              key={tag.id}
                              type="button"
                              onClick={() =>
                                setItemForm((current) => ({
                                  ...current,
                                  tags: isSelected ? current.tags.filter((entry) => entry !== tag.label) : [...current.tags, tag.label],
                                }))
                              }
                              className={`rounded-full px-3 py-1.5 text-sm ${isSelected ? "bg-emerald-500 text-white" : "bg-white/10 text-slate-300"}`}
                            >
                              {tag.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <button type="submit" className="w-full rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white">
                      Save item
                    </button>
                  </form>
                </aside>
              ) : null}
            </div>
          ) : null}

          {activeTab === "categories" ? (
            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
              <section className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold">Categories & tags</h2>
                    <p className="text-sm text-slate-500">Shape the menu structure for daily service and special offers.</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={addCategory} className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
                      Add category
                    </button>
                    <button onClick={reorderCategories} className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
                      Reorder
                    </button>
                  </div>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {categories.map((category) => (
                    <div key={category.id} className="rounded-[1.25rem] border border-slate-200 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="font-semibold">{category.name}</p>
                          <p className="text-sm text-slate-500">{category.description}</p>
                        </div>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">#{category.order}</span>
                      </div>
                      <button onClick={() => renameCategory(category.id)} className="mt-3 rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
                        Rename
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-[1.5rem] border border-slate-200 bg-slate-950 p-5 text-white shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold">Available tags</h2>
                    <p className="text-sm text-slate-400">Use them to highlight diet, spice, popularity, and seasonal picks.</p>
                  </div>
                  <button onClick={addTag} className="rounded-full bg-emerald-500 px-3 py-2 text-sm font-semibold text-white">
                    Add tag
                  </button>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span key={tag.id} className="rounded-full bg-white/10 px-3 py-2 text-sm text-slate-200">
                      {tag.label}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          ) : null}

          {activeTab === "tables" ? (
            <div className="mt-6 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
              <section className="space-y-3">
                {tables.map((table) => (
                  <article key={table.id} className="rounded-[1.25rem] border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-lg font-semibold">Table {table.number}</p>
                        <p className="text-sm text-slate-500">{table.zone} • {table.seats} seats</p>
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${table.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"}`}>
                        {table.status}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-slate-600">QR link: {table.qrLink}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button onClick={() => previewQr(table.id)} className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
                        Preview QR
                      </button>
                      <button onClick={() => copyTableLink(table)} className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
                        Copy link
                      </button>
                      <button onClick={() => printQr(table)} className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
                        Print QR
                      </button>
                      <button onClick={() => toggleTableStatus(table.id)} className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
                        Disable table
                      </button>
                    </div>
                  </article>
                ))}
              </section>

              <aside className="rounded-[1.5rem] border border-slate-200 bg-slate-950 p-5 text-white shadow-sm">
                <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">QR preview</p>
                <h2 className="mt-2 text-xl font-semibold">Each table has its own linked menu</h2>
                <div className="mt-4 rounded-[1.5rem] border border-white/10 bg-white/10 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-300">Table {previewTable?.number}</p>
                      <p className="text-lg font-semibold">{previewTable?.zone}</p>
                    </div>
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-dashed border-white/25 text-2xl font-semibold">
                      QR
                    </div>
                  </div>
                  <div className="mt-4 rounded-2xl border border-white/10 bg-slate-900/60 p-3 text-sm text-slate-300">
                    <p>Scan to open the menu directly on the correct table.</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">{previewTable?.qrLink}</p>
                  </div>
                </div>
              </aside>
            </div>
          ) : null}

          {activeTab === "branding" ? (
            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.85fr]">
              <section className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold">Branding & restaurant settings</h2>
                    <p className="text-sm text-slate-500">Adjust the look and feel of the restaurant experience.</p>
                  </div>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="text-sm text-slate-600">
                    <span className="mb-1 block font-medium">Restaurant name</span>
                    <input value={settings?.name ?? ""} onChange={(event) => updateSetting("name", event.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </label>
                  <label className="text-sm text-slate-600">
                    <span className="mb-1 block font-medium">Logo placeholder</span>
                    <input value={settings?.logoPlaceholder ?? ""} onChange={(event) => updateSetting("logoPlaceholder", event.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </label>
                  <label className="text-sm text-slate-600">
                    <span className="mb-1 block font-medium">Primary brand color</span>
                    <input type="color" value={settings?.primaryColor ?? "#f59e0b"} onChange={(event) => updateSetting("primaryColor", event.target.value)} className="h-11 w-full rounded-xl border border-slate-200" />
                  </label>
                  <label className="text-sm text-slate-600">
                    <span className="mb-1 block font-medium">Currency</span>
                    <input value={settings?.currency ?? "DZD"} onChange={(event) => updateSetting("currency", event.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </label>
                  <label className="text-sm text-slate-600">
                    <span className="mb-1 block font-medium">Service fee</span>
                    <input type="number" value={settings?.serviceFee ?? 0} onChange={(event) => updateSetting("serviceFee", Number(event.target.value))} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </label>
                  <label className="text-sm text-slate-600">
                    <span className="mb-1 block font-medium">Tax rate</span>
                    <input type="number" value={settings?.taxRate ?? 0} onChange={(event) => updateSetting("taxRate", Number(event.target.value))} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
                  </label>
                  <label className="text-sm text-slate-600">
                    <span className="mb-1 block font-medium">Default language</span>
                    <select value={settings?.defaultLanguage ?? "French"} onChange={(event) => updateSetting("defaultLanguage", event.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                      {(settings?.languages ?? []).map((language) => (
                        <option key={language} value={language}>
                          {language}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="text-sm text-slate-600">
                    <span className="mb-1 block font-medium">Available languages</span>
                    <div className="flex flex-wrap gap-2">
                      {settings.languages.map((language) => (
                        <span key={language} className="rounded-full bg-slate-100 px-3 py-1.5">
                          {language}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              <aside className="rounded-[1.5rem] border border-slate-200 bg-slate-950 p-5 text-white shadow-sm">
                <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">Brand preview</p>
                <div className="mt-4 rounded-[1.5rem] border border-white/10 bg-white/10 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-300">Restaurant identity</p>
                      <h3 className="text-xl font-semibold">{settings?.name}</h3>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-sm font-semibold" style={{ backgroundColor: settings?.primaryColor ?? "#f59e0b" }}>
                      {(settings?.logoPlaceholder ?? "RF").slice(0, 2).toUpperCase()}
                    </div>
                  </div>
                  <div className="mt-4 rounded-2xl bg-slate-900/60 p-3 text-sm text-slate-300">
                    <p>Currency: {settings?.currency ?? "DZD"}</p>
                    <p>Service fee: {settings?.serviceFee ?? 0}%</p>
                    <p>Tax rate: {settings?.taxRate ?? 0}%</p>
                    <p className="mt-2 text-amber-300">Arabic / RTL support: coming soon</p>
                  </div>
                </div>
              </aside>
            </div>
          ) : null}

          {activeTab === "staff" ? (
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold">Staff roster</h2>
                    <p className="text-sm text-slate-500">Assign responsibilities and keep a polished team overview.</p>
                  </div>
                  <button onClick={addStaffMember} className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
                    Add staff
                  </button>
                </div>
                {staff.map((member) => (
                  <article key={member.id} className="rounded-[1.25rem] border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-lg font-semibold">{member.name}</p>
                        <p className="text-sm text-slate-500">{member.role} • {member.area}</p>
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${member.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"}`}>
                        {member.status}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button onClick={() => changeStaffRole(member.id)} className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
                        Edit role
                      </button>
                      <button onClick={() => toggleStaffStatus(member.id)} className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700">
                        Disable account
                      </button>
                    </div>
                  </article>
                ))}
              </section>

              <aside className="rounded-[1.5rem] border border-slate-200 bg-slate-950 p-5 text-white shadow-sm">
                <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">Role overview</p>
                <div className="mt-4 space-y-3">
                  {[
                    { label: "Owner", value: "Restaurant strategy" },
                    { label: "Manager", value: "Floor and service oversight" },
                    { label: "Waiter", value: "Table service and requests" },
                    { label: "Kitchen", value: "Prep and handoff" },
                    { label: "Cashier", value: "Checkout and billing" },
                  ].map((role) => (
                    <div key={role.label} className="rounded-2xl border border-white/10 bg-white/10 p-3">
                      <p className="font-semibold">{role.label}</p>
                      <p className="mt-1 text-sm text-slate-300">{role.value}</p>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}
