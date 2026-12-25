"use client";

export function ExportCsvButton() {
  return (
    <button
      type="button"
      className="rounded-full bg-teal px-4 py-2 text-sm font-semibold text-white"
      onClick={() => {
        // CSV download is an API file response, not an App Router page.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.assign("/api/admin/enquiries?export=csv");
      }}
    >
      Export CSV
    </button>
  );
}
