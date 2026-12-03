
"use client";

import {
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CarFront,
  Camera,
  Upload,
  X,
  Check,
  Save,
  Eye,
  IndianRupee,
  FileText,
  Settings2,
  ImagePlus,
  Fuel,
  Gauge,
} from "lucide-react";

type VehicleStatus = "AVAILABLE" | "RESERVED" | "SOLD";
type PublicationStatus = "DRAFT" | "PUBLISHED" | "UNPUBLISHED";

type VehicleForm = {
  brand: string;
  model: string;
  variant: string;
  year: string;
  registrationYear: string;
  fuel: string;
  transmission: string;
  kilometers: string;
  ownership: string;
  price: string;
  originalPrice: string;
  color: string;
  engine: string;
  description: string;
  features: string;
  status: VehicleStatus;
  publicationStatus: PublicationStatus;
};

const initialForm: VehicleForm = {
  brand: "",
  model: "",
  variant: "",
  year: "",
  registrationYear: "",
  fuel: "",
  transmission: "",
  kilometers: "",
  ownership: "",
  price: "",
  originalPrice: "",
  color: "",
  engine: "",
  description: "",
  features: "",
  status: "AVAILABLE",
  publicationStatus: "DRAFT",
};

const inputClass =
  "mt-2 w-full rounded-xl border border-[#dfe7ef] bg-[#f9fbfd] px-4 py-3.5 text-sm text-[#023047] outline-none transition placeholder:text-slate-400 focus:border-[#219ebc] focus:bg-white focus:ring-4 focus:ring-[#219ebc]/10";

const labelClass = "text-sm font-semibold text-[#023047]";

const currentYear = new Date().getFullYear();

function SectionHeading({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-7 flex items-center gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eaf4fb] text-[#219ebc]">
        {icon}
      </div>

      <div>
        <h2 className="text-lg font-bold text-[#023047] sm:text-xl">
          {title}
        </h2>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
    </div>
  );
}

export default function AddVehiclePage() {
  const [form, setForm] = useState<VehicleForm>(initialForm);
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const [submittedStatus, setSubmittedStatus] =
    useState<PublicationStatus | null>(null);

  function updateField<K extends keyof VehicleForm>(
    field: K,
    value: VehicleForm[K]
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setSaved(false);
    setSubmittedStatus(null);
  }

  function handleImageUpload(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(event.target.files ?? []);
    const remaining = Math.max(0, 8 - images.length);

    const validFiles = selectedFiles
      .filter((file) =>
        ["image/jpeg", "image/png", "image/webp"].includes(file.type)
      )
      .filter((file) => file.size <= 10 * 1024 * 1024)
      .slice(0, remaining);

    const newPreviews = validFiles.map((file) =>
      URL.createObjectURL(file)
    );

    setImages((current) => [...current, ...validFiles]);
    setPreviews((current) => [...current, ...newPreviews]);

    event.target.value = "";
  }

  function removeImage(index: number) {
    URL.revokeObjectURL(previews[index]);

    setImages((current) =>
      current.filter((_, i) => i !== index)
    );

    setPreviews((current) =>
      current.filter((_, i) => i !== index)
    );
  }

  function validateForm(): string[] {
    const newErrors: string[] = [];

    if (!form.brand.trim()) {
      newErrors.push("Select a vehicle brand.");
    }

    if (!form.model.trim()) {
      newErrors.push("Enter the vehicle model.");
    }

    if (!form.year) {
      newErrors.push("Select the manufacturing year.");
    }

    if (
      form.registrationYear &&
      Number(form.registrationYear) < Number(form.year)
    ) {
      newErrors.push(
        "Registration year cannot be earlier than manufacturing year."
      );
    }

    if (!form.fuel) {
      newErrors.push("Select the fuel type.");
    }

    if (!form.transmission) {
      newErrors.push("Select the transmission.");
    }

    if (
      !form.kilometers ||
      !Number.isFinite(Number(form.kilometers)) ||
      Number(form.kilometers) < 0
    ) {
      newErrors.push("Enter valid kilometres driven.");
    }

    if (!form.price || Number(form.price) <= 0) {
      newErrors.push("Enter a valid selling price.");
    }

    if (
      form.originalPrice &&
      Number(form.originalPrice) < 0
    ) {
      newErrors.push("Enter a valid reference price.");
    }

    if (!form.description.trim()) {
      newErrors.push("Enter a vehicle description.");
    }

    return newErrors;
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>,
    publicationStatus: PublicationStatus
  ) {
    event.preventDefault();

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (validationErrors.length > 0) {
      setSaved(false);
      setSubmittedStatus(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const finalData = {
      ...form,
      publicationStatus,
      year: Number(form.year),
      registrationYear: form.registrationYear
        ? Number(form.registrationYear)
        : null,
      kilometers: Number(form.kilometers),
      price: Number(form.price),
      originalPrice: form.originalPrice
        ? Number(form.originalPrice)
        : null,
      features: form.features
        .split(",")
        .map((feature) => feature.trim())
        .filter(Boolean),
    };

    // Frontend demo only. API and database integration will follow.
    console.log("Vehicle data:", finalData);
    console.log("Vehicle images:", images);

    setForm((current) => ({
      ...current,
      publicationStatus,
    }));

    setSaved(true);
    setSubmittedStatus(publicationStatus);
    setErrors([]);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleReset() {
    previews.forEach((preview) => URL.revokeObjectURL(preview));

    setForm(initialForm);
    setImages([]);
    setPreviews([]);
    setErrors([]);
    setSaved(false);
    setSubmittedStatus(null);
  }

  return (
    <div className="mx-auto max-w-[1250px] space-y-8">
      {/* Page heading */}
      <section>
        <Link
          href="/admin/cars"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-[#219ebc]"
        >
          <ArrowLeft size={18} />
          Back to Inventory
        </Link>

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[2px] text-[#219ebc]">
              INVENTORY MANAGEMENT
            </p>

            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#023047] sm:text-4xl">
              Add New Vehicle
            </h1>

            <p className="mt-2 text-base text-slate-500">
              Enter vehicle information to add it to your dealership inventory.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-xl border border-[#dcebf2] bg-white px-4 py-3">
            <CarFront size={20} className="text-[#219ebc]" />
            <span className="text-sm font-bold text-[#023047]">
              New Inventory Entry
            </span>
          </div>
        </div>
      </section>

      {/* Validation errors */}
      {errors.length > 0 && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5">
          <p className="font-bold text-red-700">
            Please correct the following:
          </p>

          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-red-600">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Submission message */}
      {saved && submittedStatus && (
        <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-5">
          <Check size={21} className="mt-0.5 text-green-600" />

          <div>
            <p className="font-bold text-green-700">
              {submittedStatus === "PUBLISHED"
                ? "Vehicle publication validation successful!"
                : "Vehicle draft validation successful!"}
            </p>

            <p className="mt-1 text-sm text-green-700">
              The form passed validation. This is a frontend demo;
              no database record or image has been uploaded yet.
            </p>
          </div>
        </div>
      )}

      <form
        onSubmit={(event) =>
          handleSubmit(event, form.publicationStatus)
        }
        className="space-y-7"
      >
        {/* Basic information */}
        <section className="rounded-2xl border border-[#e7edf3] bg-white p-6 shadow-sm sm:p-8">
          <SectionHeading
            icon={<CarFront size={24} />}
            title="Basic Vehicle Information"
            description="Enter the vehicle's identity and model details."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className={labelClass}>Brand *</label>
              <select
                required
                className={inputClass}
                value={form.brand}
                onChange={(e) => updateField("brand", e.target.value)}
              >
                <option value="">Select brand</option>
                {[
                  "Audi",
                  "BMW",
                  "Mercedes-Benz",
                  "Land Rover",
                  "Porsche",
                  "Toyota",
                  "Honda",
                  "Hyundai",
                  "Kia",
                  "Volkswagen",
                  "Volvo",
                  "Other",
                ].map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Model *</label>
              <input
                required
                className={inputClass}
                placeholder="e.g. Q3, X5, C-Class"
                value={form.model}
                onChange={(e) => updateField("model", e.target.value)}
              />
            </div>

            <div>
              <label className={labelClass}>Variant</label>
              <input
                className={inputClass}
                placeholder="e.g. S Line, xDrive"
                value={form.variant}
                onChange={(e) => updateField("variant", e.target.value)}
              />
            </div>

            <div>
              <label className={labelClass}>Manufacturing Year *</label>
              <select
                required
                className={inputClass}
                value={form.year}
                onChange={(e) => updateField("year", e.target.value)}
              >
                <option value="">Select year</option>
                {Array.from(
                  { length: 30 },
                  (_, i) => currentYear - i
                ).map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Registration Year</label>
              <select
                className={inputClass}
                value={form.registrationYear}
                onChange={(e) =>
                  updateField("registrationYear", e.target.value)
                }
              >
                <option value="">Select year</option>
                {Array.from(
                  { length: 30 },
                  (_, i) => currentYear - i
                ).map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Exterior Colour</label>
              <input
                className={inputClass}
                placeholder="e.g. Glacier White"
                value={form.color}
                onChange={(e) => updateField("color", e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* Technical specifications */}
        <section className="rounded-2xl border border-[#e7edf3] bg-white p-6 shadow-sm sm:p-8">
          <SectionHeading
            icon={<Settings2 size={24} />}
            title="Technical Specifications"
            description="Provide accurate vehicle specifications."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className={labelClass}>Fuel Type *</label>
              <select
                required
                className={inputClass}
                value={form.fuel}
                onChange={(e) => updateField("fuel", e.target.value)}
              >
                <option value="">Select fuel</option>
                <option>Petrol</option>
                <option>Diesel</option>
                <option>Electric</option>
                <option>Hybrid</option>
                <option>CNG</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Transmission *</label>
              <select
                required
                className={inputClass}
                value={form.transmission}
                onChange={(e) =>
                  updateField("transmission", e.target.value)
                }
              >
                <option value="">Select transmission</option>
                <option>Manual</option>
                <option>Automatic</option>
                <option>CVT</option>
                <option>DCT</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Kilometres Driven *</label>
              <input
                required
                type="number"
                min="0"
                className={inputClass}
                placeholder="e.g. 18500"
                value={form.kilometers}
                onChange={(e) =>
                  updateField("kilometers", e.target.value)
                }
              />
            </div>

            <div>
              <label className={labelClass}>Ownership</label>
              <select
                className={inputClass}
                value={form.ownership}
                onChange={(e) =>
                  updateField("ownership", e.target.value)
                }
              >
                <option value="">Select ownership</option>
                <option>1st Owner</option>
                <option>2nd Owner</option>
                <option>3rd Owner</option>
                <option>4th Owner or above</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Engine Capacity</label>
              <input
                className={inputClass}
                placeholder="e.g. 1998 cc"
                value={form.engine}
                onChange={(e) => updateField("engine", e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="rounded-2xl border border-[#e7edf3] bg-white p-6 shadow-sm sm:p-8">
          <SectionHeading
            icon={<IndianRupee size={24} />}
            title="Pricing Information"
            description="Set the selling price and reference price."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className={labelClass}>Selling Price (₹) *</label>
              <input
                required
                type="number"
                min="1"
                className={inputClass}
                placeholder="e.g. 3850000"
                value={form.price}
                onChange={(e) => updateField("price", e.target.value)}
              />
            </div>

            <div>
              <label className={labelClass}>
                Original / Reference Price (₹)
              </label>
              <input
                type="number"
                min="0"
                className={inputClass}
                placeholder="e.g. 4500000"
                value={form.originalPrice}
                onChange={(e) =>
                  updateField("originalPrice", e.target.value)
                }
              />
            </div>
          </div>
        </section>

        {/* Images */}
        <section className="rounded-2xl border border-[#e7edf3] bg-white p-6 shadow-sm sm:p-8">
          <SectionHeading
            icon={<Camera size={24} />}
            title="Vehicle Images"
            description="Upload up to 8 photographs. JPG, PNG and WebP supported. Maximum 10 MB per image."
          />

          <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#b9dce8] bg-[#f5fafc] p-8 text-center transition hover:border-[#219ebc] hover:bg-[#eaf4fb]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e0f1f8] text-[#219ebc]">
              <ImagePlus size={27} />
            </div>

            <p className="mt-4 text-base font-bold text-[#023047]">
              Click to upload vehicle photos
            </p>

            <p className="mt-2 text-sm text-slate-500">
              Select multiple images from your device
            </p>

            <span className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#219ebc] px-5 py-2.5 text-sm font-bold text-white">
              <Upload size={17} />
              Choose Images
            </span>

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              disabled={images.length >= 8}
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>

          {previews.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {previews.map((preview, index) => (
                <div
                  key={preview}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200"
                >
                  <img
                    src={preview}
                    alt={`Vehicle preview ${index + 1}`}
                    className="h-full w-full object-cover"
                  />

                  {index === 0 && (
                    <span className="absolute bottom-2 left-2 rounded-md bg-[#023047]/90 px-2 py-1 text-xs font-bold text-white">
                      Cover Image
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    aria-label={`Remove image ${index + 1}`}
                    className="absolute right-2 top-2 rounded-lg bg-white p-2 text-red-600 shadow transition hover:bg-red-50"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <p className="mt-4 text-sm text-slate-400">
            {images.length} / 8 images selected
          </p>

          <p className="mt-1 text-xs text-slate-400">
            The first image will be used as the cover image.
          </p>
        </section>

        {/* Description */}
        <section className="rounded-2xl border border-[#e7edf3] bg-white p-6 shadow-sm sm:p-8">
          <SectionHeading
            icon={<FileText size={24} />}
            title="Vehicle Description"
            description="Describe the vehicle and highlight its key features."
          />

          <div>
            <label className={labelClass}>Description *</label>
            <textarea
              required
              rows={5}
              className={inputClass}
              placeholder="Describe the vehicle condition, service history, features and other important details..."
              value={form.description}
              onChange={(e) =>
                updateField("description", e.target.value)
              }
            />
          </div>

          <div className="mt-6">
            <label className={labelClass}>Key Features</label>
            <textarea
              rows={3}
              className={inputClass}
              placeholder="Sunroof, leather seats, reverse camera, parking sensors..."
              value={form.features}
              onChange={(e) =>
                updateField("features", e.target.value)
              }
            />

            <p className="mt-2 text-xs text-slate-400">
              Separate features using commas.
            </p>
          </div>
        </section>

        {/* Status */}
        <section className="rounded-2xl border border-[#e7edf3] bg-white p-6 shadow-sm sm:p-8">
          <SectionHeading
            icon={<Check size={24} />}
            title="Inventory & Publication Status"
            description="Control availability and public visibility separately."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className={labelClass}>Inventory Status</label>

              <select
                className={inputClass}
                value={form.status}
                onChange={(e) =>
                  updateField("status", e.target.value as VehicleStatus)
                }
              >
                <option value="AVAILABLE">Available</option>
                <option value="RESERVED">Reserved</option>
                <option value="SOLD">Sold</option>
              </select>

              <p className="mt-2 text-xs text-slate-400">
                Green for Available, amber for Reserved and red for Sold.
              </p>
            </div>

            <div>
              <label className={labelClass}>Publication Status</label>

              <select
                className={inputClass}
                value={form.publicationStatus}
                onChange={(e) =>
                  updateField(
                    "publicationStatus",
                    e.target.value as PublicationStatus
                  )
                }
              >
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="UNPUBLISHED">Unpublished</option>
              </select>

              <p className="mt-2 text-xs text-slate-400">
                Published vehicles can appear on the customer website.
              </p>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="sticky bottom-4 z-20 flex flex-col justify-between gap-4 rounded-2xl border border-[#e7edf3] bg-white/95 p-4 shadow-xl backdrop-blur-lg sm:flex-row sm:items-center sm:px-6">
          <p className="hidden text-sm text-slate-500 sm:block">
            Fields marked * are required.
          </p>

          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
            >
              Reset Form
            </button>

            <button
              type="button"
              onClick={() => {
                const fakeFormEvent = {
                  preventDefault: () => {},
                } as FormEvent<HTMLFormElement>;

                handleSubmit(fakeFormEvent, "DRAFT");
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-[#219ebc] px-5 py-3 text-sm font-bold text-[#219ebc] transition hover:bg-[#eaf4fb]"
            >
              <Save size={18} />
              Save as Draft
            </button>

            <button
              type="button"
              onClick={() => {
                const fakeFormEvent = {
                  preventDefault: () => {},
                } as FormEvent<HTMLFormElement>;

                handleSubmit(fakeFormEvent, "PUBLISHED");
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#219ebc] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#219ebc]/20 transition hover:bg-[#1786a3]"
            >
              <Eye size={18} />
              Publish Vehicle
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
