"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import { Input, Textarea } from "@/components/ui/Input";
import { settingsApi } from "@/lib/settingsApi";
import { Settings } from "@/lib/types";
import { ApiRequestError, authHeader, getApiBaseUrl } from "@/lib/api";
import Swal from "sweetalert2";

const COMPACT_INPUT_CLASS = "h-[32px] !px-2.5 !py-1 !text-[12px]";
const COMPACT_TEXTAREA_CLASS = "!px-2.5 !py-1.5 !text-[12px]";

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingHeader, setUploadingHeader] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    settingsApi
      .get()
      .then(setSettings)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    setMessage(null);
    try {
      const updated = await settingsApi.update(settings);
      setSettings(updated);
      setMessage({ type: "success", text: "Settings saved." });
      Swal.fire({
        title: "Settings Saved",
        text: `Max image upload size is now ${updated.maxImageUploadSizeKB ?? 500} KB.`,
        icon: "success",
        confirmButtonColor: "#218DAE",
        timer: 2500,
      });
    } catch (err) {
      const text = err instanceof ApiRequestError ? err.message : "Could not save settings.";
      setMessage({ type: "error", text });
      Swal.fire({ title: "Save Failed", text, icon: "error", confirmButtonColor: "#218DAE" });
    } finally {
      setSaving(false);
    }
  };

  const handleHeaderUpload = async (file: File) => {
    if (!settings) return;
    setUploadingHeader(true);
    setMessage(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "branding");

      let res = await fetch("/api/uploads?folder=branding", {
        headers: authHeader(),
        method: "POST",
        body: formData,
      }).catch(() => null);

      if (!res) {
        res = await fetch(`${getApiBaseUrl()}/uploads?folder=branding`, {
          headers: authHeader(),
          method: "POST",
          body: formData,
        }).catch(() => null);
      }

      if (!res || !res.ok) {
        const errJson = res ? await res.json().catch(() => null) : null;
        throw new Error(errJson?.message || "Failed to upload bill header image.");
      }

      const json = await res.json().catch(() => null);
      const uploadedUrl = json?.data?.url || json?.url || json?.data?.secure_url || json?.secure_url;
      if (!uploadedUrl) {
        throw new Error("Upload succeeded but no image URL was returned.");
      }

      setSettings({ ...settings, billHeaderImageUrl: uploadedUrl });
      setMessage({ type: "success", text: "Bill header image uploaded. Click Save Settings to apply." });
    } catch (err) {
      const text = err instanceof Error ? err.message : "Could not upload bill header image.";
      setMessage({ type: "error", text });
      Swal.fire({ title: "Upload Failed", text, icon: "error", confirmButtonColor: "#218DAE" });
    } finally {
      setUploadingHeader(false);
    }
  };

  if (loading || !settings) {
    return <div className="flex min-h-[40vh] items-center justify-center text-text-muted">Loading...</div>;
  }

  return (
    <div className="min-h-[calc(100vh-100px)] w-full bg-white text-[#18233b]">
      <div className="flex min-h-full flex-col px-[18px] pb-[16px] pt-[14px]">
        {/* Page Heading */}
        <div className="mb-[20px] flex shrink-0 items-center justify-between border-b-[2px] border-[#293681] pb-[8px]">
          <div>
            <h1
              className="text-[19px] font-bold leading-[1.15] tracking-[-0.018em]"
              style={{ color: "#23471d" }}
            >
              Settings
            </h1>
            <p className="mt-0.5 text-[9px] font-medium text-[#6c7587]">
              Site-wide configuration and 80G registration details.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-[#23471d] px-3 py-1.5 text-xs font-semibold text-white">
              General Settings
            </span>
            <Link
              href="/settings/integrations"
              className="rounded border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 hover:text-[#23471d]"
            >
              Google Integrations
            </Link>
          </div>
        </div>

        <div className="w-full space-y-4">

          {message && (
            <div
              className={`rounded border p-3 text-xs font-medium ${
                message.type === "success" ? "border-green-200 bg-green-50 text-green-700" : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {message.text}
            </div>
          )}

          {/* General */}
          <Card>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#2563eb]">General</h2>
            <div className="grid grid-cols-4 gap-3">
              <Input
                label="Site Name"
                className={COMPACT_INPUT_CLASS}
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              />
              <Input
                label="Helpline Number"
                className={COMPACT_INPUT_CLASS}
                value={settings.helplineNumber}
                onChange={(e) => setSettings({ ...settings, helplineNumber: e.target.value })}
              />
              <Input
                label="WhatsApp Number"
                className={COMPACT_INPUT_CLASS}
                value={settings.whatsappNumber ?? ""}
                onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
              />
              <Input
                label="Support Email"
                type="email"
                className={COMPACT_INPUT_CLASS}
                value={settings.supportEmail ?? ""}
                onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
              />
              <div className="col-span-4">
                <Input
                  label="Address"
                  className={COMPACT_INPUT_CLASS}
                  value={settings.address ?? ""}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                />
              </div>
            </div>
          </Card>

          {/* Billing / Document Header Banner */}
          <Card>
            <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-[#2563eb]">
              CRM Bill &amp; Document Header Banner
            </h2>
            <p className="mb-3 text-[11px] text-[#4B1426]">
              Wide letterhead image shown at the top of CRM bills, invoices, challans, credit/debit notes, and estimates.
              Leave blank to use the default banner.
            </p>
            <div className="space-y-3">
              <div className="flex flex-wrap items-end gap-3">
                <div className="min-w-[260px] flex-1">
                  <Input
                    label="Header Banner Image URL"
                    className={COMPACT_INPUT_CLASS}
                    placeholder="https://... or /uploads/..."
                    value={settings.billHeaderImageUrl ?? ""}
                    onChange={(e) => setSettings({ ...settings, billHeaderImageUrl: e.target.value })}
                  />
                </div>
                <label className="inline-flex h-[32px] cursor-pointer items-center gap-1.5 rounded border border-[#2563eb] bg-[#eff6ff] px-3 text-xs font-semibold text-[#1d4ed8] hover:bg-[#dbeafe]">
                  {uploadingHeader ? "Uploading..." : "Upload Image"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={uploadingHeader}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        void handleHeaderUpload(file);
                        e.target.value = "";
                      }
                    }}
                  />
                </label>
                {settings.billHeaderImageUrl && (
                  <button
                    type="button"
                    onClick={() => setSettings({ ...settings, billHeaderImageUrl: "" })}
                    className="inline-flex h-[32px] items-center rounded border border-gray-300 bg-white px-3 text-xs font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Clear
                  </button>
                )}
              </div>
              {settings.billHeaderImageUrl && (
                <div className="rounded border border-gray-200 bg-gray-50 p-2">
                  <p className="mb-1 text-[10px] font-medium uppercase tracking-wide text-gray-500">Preview</p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={settings.billHeaderImageUrl}
                    alt="CRM Bill Header Banner Preview"
                    className="max-h-28 w-full object-contain"
                  />
                </div>
              )}
            </div>
          </Card>

          {/* CRM Billing Bank & Registered Address */}
          <Card>
            <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-[#2563eb]">
              CRM Billing Bank &amp; Registered Address
            </h2>
            <p className="mb-3 text-[11px] text-[#4B1426]">
              Default bank details and registered address pre-filled on new CRM bills, invoices, challans, credit/debit
              notes, and estimates. Override per document while editing. Configure once here and it applies across the
              CRM billing module.
            </p>
            <div className="grid grid-cols-4 gap-3">
              <Input
                label="Bank Title"
                className={COMPACT_INPUT_CLASS}
                placeholder="NGWPL BANK DETAILS"
                value={settings.billBankDetails?.title ?? ""}
                onChange={(e) => setSettings({ ...settings, billBankDetails: { ...settings.billBankDetails, title: e.target.value } })}
              />
              <Input
                label="Bank Name"
                className={COMPACT_INPUT_CLASS}
                placeholder="Kotak Mahindra Bank"
                value={settings.billBankDetails?.name ?? ""}
                onChange={(e) => setSettings({ ...settings, billBankDetails: { ...settings.billBankDetails, name: e.target.value } })}
              />
              <Input
                label="Account Name"
                className={COMPACT_INPUT_CLASS}
                placeholder="Namo Gange Wellness Pvt. Ltd."
                value={settings.billBankDetails?.accountName ?? ""}
                onChange={(e) => setSettings({ ...settings, billBankDetails: { ...settings.billBankDetails, accountName: e.target.value } })}
              />
              <Input
                label="Account No."
                className={COMPACT_INPUT_CLASS}
                placeholder="6812013962"
                value={settings.billBankDetails?.accountNo ?? ""}
                onChange={(e) => setSettings({ ...settings, billBankDetails: { ...settings.billBankDetails, accountNo: e.target.value } })}
              />
              <Input
                label="IFSC Code"
                className={COMPACT_INPUT_CLASS}
                placeholder="KKBK0004584"
                value={settings.billBankDetails?.ifsc ?? ""}
                onChange={(e) => setSettings({ ...settings, billBankDetails: { ...settings.billBankDetails, ifsc: e.target.value } })}
              />
              <Input
                label="Branch Name"
                className={COMPACT_INPUT_CLASS}
                placeholder="MG Road"
                value={settings.billBankDetails?.branch ?? ""}
                onChange={(e) => setSettings({ ...settings, billBankDetails: { ...settings.billBankDetails, branch: e.target.value } })}
              />
              <Input
                label="Footer Phone"
                className={COMPACT_INPUT_CLASS}
                placeholder="+91 9810247319"
                value={settings.billContactDetails?.phone ?? ""}
                onChange={(e) => setSettings({ ...settings, billContactDetails: { ...settings.billContactDetails, phone: e.target.value } })}
              />
              <Input
                label="Footer Email"
                type="email"
                className={COMPACT_INPUT_CLASS}
                placeholder="info@namogangewellness.com"
                value={settings.billContactDetails?.email ?? ""}
                onChange={(e) => setSettings({ ...settings, billContactDetails: { ...settings.billContactDetails, email: e.target.value } })}
              />
              <Input
                label="Footer Website"
                className={COMPACT_INPUT_CLASS}
                placeholder="www.namogangewellness.com"
                value={settings.billContactDetails?.website ?? ""}
                onChange={(e) => setSettings({ ...settings, billContactDetails: { ...settings.billContactDetails, website: e.target.value } })}
              />
              <div className="col-span-4">
                <Textarea
                  label="Registered Address"
                  className={COMPACT_TEXTAREA_CLASS}
                  placeholder="First Floor, E-1, Opposite KFC, Kalkaji Main Market, South Delhi-110019, Delhi, India"
                  value={settings.billRegisteredAddress ?? ""}
                  onChange={(e) => setSettings({ ...settings, billRegisteredAddress: e.target.value })}
                  rows={2}
                  hint="Appears as the registered address on CRM billing PDF documents."
                />
              </div>
              <Input
                label="Footer Phone"
                className={COMPACT_INPUT_CLASS}
                placeholder="+91 9810247319"
                value={settings.billContactDetails?.phone ?? ""}
                onChange={(e) => setSettings({ ...settings, billContactDetails: { ...settings.billContactDetails, phone: e.target.value } })}
              />
              <Input
                label="Footer Email"
                className={COMPACT_INPUT_CLASS}
                placeholder="info@namogangewellness.com"
                value={settings.billContactDetails?.email ?? ""}
                onChange={(e) => setSettings({ ...settings, billContactDetails: { ...settings.billContactDetails, email: e.target.value } })}
              />
              <Input
                label="Footer Website"
                className={COMPACT_INPUT_CLASS}
                placeholder="www.namogangewellness.com"
                value={settings.billContactDetails?.website ?? ""}
                onChange={(e) => setSettings({ ...settings, billContactDetails: { ...settings.billContactDetails, website: e.target.value } })}
              />
            </div>
          </Card>

          {/* Media & Uploads */}
          <Card>
            <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-[#2563eb]">Media & Uploads</h2>
            <p className="mb-3 text-[11px] text-[#4B1426]">
              Applies to every image uploaded across the admin (Media Library, footer, job postings, etc.) — an upload
              larger than this is rejected with an error instead of being silently accepted.
            </p>
            <div className="grid grid-cols-4 gap-3">
              <Input
                label="Max Image Upload Size (KB)"
                type="number"
                min={1}
                className={COMPACT_INPUT_CLASS}
                value={settings.maxImageUploadSizeKB ?? 500}
                onChange={(e) =>
                  setSettings({ ...settings, maxImageUploadSizeKB: e.target.value === "" ? undefined : Number(e.target.value) })
                }
                hint="Default is 500 KB. Increase or decrease as needed."
              />
            </div>
          </Card>

          {/* 80G / Organisation */}
          <Card>
            <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-[#2563eb]">80G / Organisation Registration</h2>
            <p className="mb-3 text-[11px] text-[#4B1426]">
              A donation receipt is only ever issued once <strong>Exemption Reference</strong> below is filled in — an
              unconfigured organisation must never imply a tax exemption it doesn&apos;t actually have.
            </p>
            <div className="grid grid-cols-4 gap-3">
              <Input
                label="Legal Name"
                className={COMPACT_INPUT_CLASS}
                value={settings.organisation?.legalName ?? ""}
                onChange={(e) => setSettings({ ...settings, organisation: { ...settings.organisation, legalName: e.target.value } })}
              />
              <Input
                label="Organisation PAN"
                className={COMPACT_INPUT_CLASS}
                value={settings.organisation?.panNumber ?? ""}
                onChange={(e) => setSettings({ ...settings, organisation: { ...settings.organisation, panNumber: e.target.value } })}
              />
              <Input
                label="80G Exemption Reference"
                className={COMPACT_INPUT_CLASS}
                value={settings.organisation?.exemptionRef ?? ""}
                onChange={(e) => setSettings({ ...settings, organisation: { ...settings.organisation, exemptionRef: e.target.value } })}
                hint="Leave blank to keep receipt generation disabled."
              />
              <Input
                label="Registered Address"
                className={COMPACT_INPUT_CLASS}
                value={settings.organisation?.registeredAddress ?? ""}
                onChange={(e) => setSettings({ ...settings, organisation: { ...settings.organisation, registeredAddress: e.target.value } })}
              />
            </div>
          </Card>

          {/* Notification Quiet Hours */}
          <Card>
            <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-[#2563eb]">Notification Quiet Hours</h2>
            <p className="mb-3 text-[11px] text-[#4B1426]">
              Marketing-category notifications are held back during this window and sent right after it ends — an
              assignment, receipt, or other transactional notification always goes out immediately regardless. Leave both
              blank to disable quiet hours entirely.
            </p>
            <div className="grid grid-cols-4 gap-3">
              <Input
                label="Quiet Hours Start"
                type="time"
                className={COMPACT_INPUT_CLASS}
                value={settings.notifications?.quietHoursStart ?? ""}
                onChange={(e) => setSettings({ ...settings, notifications: { ...settings.notifications, quietHoursStart: e.target.value } })}
              />
              <Input
                label="Quiet Hours End"
                type="time"
                className={COMPACT_INPUT_CLASS}
                value={settings.notifications?.quietHoursEnd ?? ""}
                onChange={(e) => setSettings({ ...settings, notifications: { ...settings.notifications, quietHoursEnd: e.target.value } })}
              />
            </div>
          </Card>

          {/* Advanced SEO / Scripts */}
          <Card>
            <h2 className="mb-1 text-xs font-semibold uppercase tracking-wide text-[#2563eb]">Advanced SEO / Scripts</h2>
            <p className="mb-3 text-[11px] text-[#4B1426]">
              Global head and body scripts (like GTM or Analytics) and robots.txt configuration.
            </p>
            <div className="grid grid-cols-4 gap-3">
              <Input
                label="Google Search Console Verification"
                className={COMPACT_INPUT_CLASS}
                value={settings.advancedSeo?.googleSearchConsoleVerification ?? ""}
                onChange={(e) => setSettings({ ...settings, advancedSeo: { ...settings.advancedSeo, googleSearchConsoleVerification: e.target.value } })}
                hint="The meta content value (e.g., 'v1234...')"
              />
              <Input
                label="Default Open Graph Image URL"
                className={COMPACT_INPUT_CLASS}
                value={settings.advancedSeo?.defaultOgImage ?? ""}
                onChange={(e) => setSettings({ ...settings, advancedSeo: { ...settings.advancedSeo, defaultOgImage: e.target.value } })}
                hint="Fallback image for pages without an explicit OG image."
              />
              <Input
                label="GA4 Measurement ID"
                className={COMPACT_INPUT_CLASS}
                value={settings.advancedSeo?.ga4MeasurementId ?? ""}
                onChange={(e) => setSettings({ ...settings, advancedSeo: { ...settings.advancedSeo, ga4MeasurementId: e.target.value } })}
                hint="e.g., 'G-XXXXXXXXXX'"
              />
              <Input
                label="GTM Container ID"
                className={COMPACT_INPUT_CLASS}
                value={settings.advancedSeo?.gtmContainerId ?? ""}
                onChange={(e) => setSettings({ ...settings, advancedSeo: { ...settings.advancedSeo, gtmContainerId: e.target.value } })}
                hint="e.g., 'GTM-XXXXXXX'"
              />
              <div className="col-span-4">
                <Textarea
                  label="Global Head Code"
                  className={COMPACT_TEXTAREA_CLASS}
                  value={settings.advancedSeo?.globalHeadCode ?? ""}
                  onChange={(e) => setSettings({ ...settings, advancedSeo: { ...settings.advancedSeo, globalHeadCode: e.target.value } })}
                  rows={3}
                  hint="Raw HTML scripts to be placed in the <head> of every page."
                />
              </div>
              <div className="col-span-4">
                <Textarea
                  label="Global Body Code"
                  className={COMPACT_TEXTAREA_CLASS}
                  value={settings.advancedSeo?.globalBodyCode ?? ""}
                  onChange={(e) => setSettings({ ...settings, advancedSeo: { ...settings.advancedSeo, globalBodyCode: e.target.value } })}
                  rows={3}
                  hint="Raw HTML scripts to be placed at the end of the <body>."
                />
              </div>
              <div className="col-span-4">
                <Textarea
                  label="Robots.txt Content"
                  className={COMPACT_TEXTAREA_CLASS}
                  value={settings.advancedSeo?.robotsTxt ?? ""}
                  onChange={(e) => setSettings({ ...settings, advancedSeo: { ...settings.advancedSeo, robotsTxt: e.target.value } })}
                  rows={3}
                  hint="Override the default robots.txt. Leave blank to use Next.js defaults."
                />
              </div>
            </div>
          </Card>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex h-[32px] items-center gap-1.5 px-[14px] text-[12px] font-semibold text-white transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 active:scale-95"
            style={{
              background: "#16a34a",
              borderRadius: "4px",
              boxShadow: "rgba(0,0,0,0.02) 0px 1px 3px 0px, rgba(22,163,74,0.2) 0px 0px 0px 1px",
            }}
          >
            {saving && <svg className="h-3.5 w-3.5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>}
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}

