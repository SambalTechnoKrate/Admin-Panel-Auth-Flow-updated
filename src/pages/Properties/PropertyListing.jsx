import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { properties as initialProperties } from "../../data/properties";
import StatusBadge from "../../components/StatusBadge/StatusBadge";
import ConfirmModal from "../../components/ConfirmModal/ConfirmModal";
import { SearchIcon, PlusIcon, EyeIcon, EditIcon, TrashIcon } from "../../utils/icons";

const PAGE_SIZE = 6;

function PropertyListing() {
  const navigate = useNavigate();
  const [list, setList] = useState(initialProperties);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.addedBy.toLowerCase().includes(q),
    );
  }, [list, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleDeleteConfirmed() {
    setList((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    setDeleteTarget(null);
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white">
        {/* Header */}
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <h2 className="text-lg font-semibold text-slate-900">Property Listing</h2>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search property, location, owner..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm outline-none focus:border-blue-400 focus:bg-white sm:w-64"
              />
            </div>

            <button
              type="button"
              onClick={() => navigate("/properties/add")}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <PlusIcon className="h-4 w-4" />
              Add New Property
            </button>
          </div>
        </div>

        {/* Table — horizontally scrollable on small screens so nothing breaks */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                <th className="px-5 py-3">Sr.No.</th>
                <th className="px-5 py-3">Property</th>
                <th className="px-5 py-3">Listing Type</th>
                <th className="px-5 py-3">Location</th>
                <th className="px-5 py-3">Price</th>
                <th className="px-5 py-3">Posted On</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paged.map((property, index) => (
                <tr key={property.id} className="transition hover:bg-slate-50">
                  <td className="px-5 py-3 text-slate-500">
                    {(page - 1) * PAGE_SIZE + index + 1}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="h-10 w-10 shrink-0 rounded-md object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-medium text-slate-800">
                          {property.title}
                        </p>
                        <span className="inline-block rounded bg-blue-50 px-1.5 py-0.5 text-[11px] font-medium text-blue-600">
                          {property.propertyType}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-slate-600">{property.listingType}</td>
                  <td className="px-5 py-3 text-slate-600">{property.location}</td>
                  <td className="px-5 py-3 text-slate-600">
                    {property.price}
                    <span className="text-slate-400">{property.priceUnit}</span>
                  </td>
                  <td className="px-5 py-3 text-slate-600">{property.postedOn}</td>
                  <td className="px-5 py-3">
                    <StatusBadge status={property.status} />
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => navigate(`/properties/${property.id}`)}
                        className="rounded-md p-1.5 text-blue-600 hover:bg-blue-50"
                        aria-label="View property"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate(`/properties/${property.id}/edit`)}
                        className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100"
                        aria-label="Edit property"
                      >
                        <EditIcon className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(property)}
                        className="rounded-md p-1.5 text-red-500 hover:bg-red-50"
                        aria-label="Delete property"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {paged.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-10 text-center text-slate-400">
                    No properties match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 p-4 text-sm sm:p-5">
          <span className="text-slate-500">
            Showing {paged.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}–
            {(page - 1) * PAGE_SIZE + paged.length} of {filtered.length}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-md px-2.5 py-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className={`h-8 w-8 rounded-md text-sm font-medium transition ${
                  n === page
                    ? "bg-blue-600 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-md px-2.5 py-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete"
        message="Are You Sure Want To Delete this Property?"
        confirmLabel="Delete Property"
        cancelLabel="Cancel"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirmed}
      />
    </div>
  );
}

export default PropertyListing;
