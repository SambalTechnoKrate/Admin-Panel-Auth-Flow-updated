import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPropertyById } from "../../data/properties";
import { ChevronLeftIcon, UploadIcon } from "../../utils/icons";

const emptyForm = {
  title: "",
  propertyType: "",
  listingType: "",
  bedrooms: "",
  bathrooms: "",
  carpetArea: "",
  furnishing: "",
  reraNumber: "",
  ageOfProperty: "",
};

const fieldRows = [
  [
    { key: "propertyType", label: "Property Type", placeholder: "Enter Property Type" },
    { key: "listingType", label: "Listing Type", placeholder: "e.g. Rent / Sale" },
  ],
  [
    { key: "bedrooms", label: "Bedrooms", placeholder: "Enter Bedrooms" },
    { key: "bathrooms", label: "Bathrooms", placeholder: "Enter Bathrooms" },
  ],
  [
    { key: "carpetArea", label: "Carpet Area (sq ft)", placeholder: "Enter Carpet Area" },
    { key: "furnishing", label: "Furnishing", placeholder: "e.g. Semi Furnished" },
  ],
  [
    { key: "reraNumber", label: "RERA Number", placeholder: "Enter RERA number" },
    { key: "ageOfProperty", label: "Age of Property", placeholder: "e.g. 2 - 5 years" },
  ],
];

function PropertyForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState(emptyForm);
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    if (!isEdit) return;
    const existing = getPropertyById(id);
    if (existing) {
      setForm({
        title: existing.title,
        propertyType: existing.propertyType,
        listingType: existing.listingType,
        bedrooms: existing.bedrooms,
        bathrooms: existing.bathrooms,
        carpetArea: existing.carpetArea,
        furnishing: existing.furnishing,
        reraNumber: existing.reraNumber,
        ageOfProperty: existing.ageOfProperty,
      });
      setImagePreview(existing.image);
    }
  }, [id, isEdit]);

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImagePreview(URL.createObjectURL(file));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Wire this up to a real API call. For now, just return to the listing.
    navigate(isEdit ? `/properties/${id}` : "/properties");
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ChevronLeftIcon className="h-4 w-4" />
        {isEdit ? "Edit Property Listing" : "Add Property Listing"}
      </button>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6"
      >
        <h3 className="mb-5 font-semibold text-slate-900">Basic Information</h3>

        <div className="mb-6 flex justify-center">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="group relative h-24 w-24 overflow-hidden rounded-full border border-dashed border-slate-300 bg-slate-50"
          >
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Property preview"
                className="h-full w-full object-cover"
              />
            ) : null}
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/0 text-[11px] font-medium text-slate-500 transition group-hover:bg-black/40 group-hover:text-white">
              <UploadIcon className="h-4 w-4" />
              {imagePreview ? "" : "Property Image"}
            </span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </div>

        <div className="space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Property Title
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
              placeholder="Enter Property Title"
              className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-400"
            />
          </div>

          {fieldRows.map((row, i) => (
            <div key={i} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {row.map((field) => (
                <div key={field.key}>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    value={form[field.key]}
                    onChange={(e) => updateField(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-400"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-full rounded-lg border border-slate-300 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:w-auto sm:px-8"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto sm:px-8"
          >
            {isEdit ? "Update Property" : "Save Property"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default PropertyForm;
