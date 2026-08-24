import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPropertyById } from "../../data/properties";
import StatusBadge from "../../components/StatusBadge/StatusBadge";
import ConfirmModal from "../../components/ConfirmModal/ConfirmModal";
import { ChevronLeftIcon, EditIcon, TrashIcon } from "../../utils/icons";

const infoRows = [
  { key: "propertyType", label: "Property Type" },
  { key: "listingType", label: "Listing Type" },
  { key: "bedrooms", label: "Bedrooms" },
  { key: "bathrooms", label: "Bathrooms" },
  { key: "carpetArea", label: "Carpet Area" },
  { key: "furnishing", label: "Furnishing" },
  { key: "reraNumber", label: "RERA Number" },
  { key: "ageOfProperty", label: "Age of Property" },
  { key: "postedOn", label: "Posted On" },
];

function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = getPropertyById(id);

  const [status, setStatus] = useState(property?.status);
  const [deleteOpen, setDeleteOpen] = useState(false);

  if (!property) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-slate-600">Property not found.</p>
        <button
          type="button"
          onClick={() => navigate("/properties")}
          className="mt-4 text-sm font-semibold text-blue-600 hover:underline"
        >
          Back to Property Listing
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <button
        type="button"
        onClick={() => navigate("/properties")}
        className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ChevronLeftIcon className="h-4 w-4" />
        Property Details
      </button>

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        {/* Header block */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <img
              src={property.image}
              alt={property.title}
              className="h-40 w-full rounded-lg object-cover sm:h-24 sm:w-32"
            />
            <div>
              <h2 className="text-lg font-bold text-slate-900">{property.title}</h2>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-500">
                <span className="text-slate-400">{property.id}</span>
                <span className="rounded bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-600">
                  {property.propertyType}
                </span>
              </div>
              <p className="mt-1 font-semibold text-slate-800">
                {property.price}
                <span className="font-normal text-slate-400"> {property.priceUnit}</span>
              </p>
              <p className="text-sm text-slate-500">{property.location}</p>
              <p className="text-sm text-slate-500">Added By: {property.addedBy}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:flex-col sm:items-end">
            <StatusBadge status={status} />
            <div className="flex items-center gap-1.5">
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
                onClick={() => setDeleteOpen(true)}
                className="rounded-md p-1.5 text-red-500 hover:bg-red-50"
                aria-label="Delete property"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Info grid */}
        <div className="mt-6 rounded-lg border border-slate-200 p-4 sm:p-5">
          <h3 className="mb-4 font-semibold text-slate-900">Property Information</h3>
          <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {infoRows.map((row) => (
              <div key={row.key} className="flex justify-between border-b border-dashed border-slate-100 pb-2 sm:justify-start sm:gap-2">
                <dt className="font-medium text-slate-500">{row.label} :</dt>
                <dd className="text-slate-700">{property[row.key]}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Approve / Reject */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            disabled={status === "Approved"}
            onClick={() => setStatus("Approved")}
            className="rounded-lg bg-emerald-500 px-8 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Approve
          </button>
          <button
            type="button"
            disabled={status === "Rejected"}
            onClick={() => setStatus("Rejected")}
            className="rounded-lg bg-red-500 px-8 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Reject
          </button>
        </div>
      </div>

      <ConfirmModal
        open={deleteOpen}
        title="Delete"
        message="Are You Sure Want To Delete this Property?"
        confirmLabel="Delete Property"
        cancelLabel="Cancel"
        onCancel={() => setDeleteOpen(false)}
        onConfirm={() => {
          setDeleteOpen(false);
          navigate("/properties");
        }}
      />
    </div>
  );
}

export default PropertyDetails;
