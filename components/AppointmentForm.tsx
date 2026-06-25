"use client";

import { useState, useRef, useEffect } from "react";
import {
  CheckCircle2,
  AlertCircle,
  X,
  Loader2,
  Send,
  ChevronDown,
  Check,
  UploadCloud,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export function AppointmentForm({
  sourcePage = "Website",
  prefilledService = "",
}: {
  sourcePage?: string;
  prefilledService?: string;
}) {
  const [status, setStatus] = useState<
    "idle" | "uploading" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Image Upload State
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Validation Logic
  const validateForm = (formData: FormData) => {
    const errors: Record<string, string> = {};
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const service = formData.get("service") as string;
    const preferredDate = formData.get("preferredDate") as string;
    const preferredSlot = formData.get("preferredSlot") as string;

    if (!name || name.trim().length < 2) errors.name = "Full name is required.";
    if (!phone || phone.trim().length === 0) {
      errors.phone = "Phone number is required.";
    } else if (!/^\+?[\d\s-]{10,}$/.test(phone)) {
      errors.phone = "Enter a valid 10-digit phone number.";
    }
    if (!service) errors.service = "Please select a service.";
    if (!preferredDate)
      errors.preferredDate = "Please select a preferred date.";
    if (!preferredSlot) errors.preferredSlot = "Please select a time slot.";

    return errors;
  };

  // Image Handlers
  const processFile = (selectedFile: File) => {
    if (selectedFile.size > 5 * 1024 * 1024) {
      setErrorMessage("File is too large. Max size is 5MB.");
      return;
    }
    setFile(selectedFile);
    if (previewUrl) URL.revokeObjectURL(previewUrl); // Clean up old URL
    setPreviewUrl(URL.createObjectURL(selectedFile));
    setErrorMessage("");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) processFile(e.target.files[0]);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.[0]) processFile(e.dataTransfer.files[0]);
  };
  const removeFile = () => {
    setFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
  };
  const clearFieldError = (fieldName: string) => {
    if (fieldErrors[fieldName])
      setFieldErrors((prev) => ({ ...prev, [fieldName]: "" }));
  };

  // Cleanup effect for object URL
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const errors = validateForm(formData);

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      // Scroll to first error for better mobile UX
      const firstErrorKey = Object.keys(errors)[0];
      const element = document.getElementsByName(firstErrorKey)[0];
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    setStatus("uploading");
    let uploadedImageUrl = "";

    try {
      if (file) {
        const uploadResponse = await fetch(
          `/api/upload?filename=${encodeURIComponent(file.name)}`,
          {
            method: "POST",
            body: file,
          },
        );

        if (!uploadResponse.ok) throw new Error("Image upload failed.");
        const blobData = await uploadResponse.json();
        uploadedImageUrl = blobData.url;
      }

      setStatus("submitting");

      const payload = {
        leadType: "booking",
        sourcePage,
        email_page: "Appointment Booking",
        name: formData.get("name"),
        phone: formData.get("phone"),
        email: formData.get("email"),
        location: formData.get("location"),
        property: formData.get("property"),
        pest: formData.get("pest"),
        service: formData.get("service") || prefilledService,
        // urgency: formData.get("urgency"),
        preferredDate: formData.get("preferredDate"),
        preferredSlot: formData.get("preferredSlot"),
        message: formData.get("message"),
        imageUrl: uploadedImageUrl,
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (!response.ok)
        throw new Error(result.error || "Failed to book appointment.");

      setStatus("success");
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setErrorMessage(err.message);
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-8 sm:py-12 animate-fade-in bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-border shadow-glow mx-auto max-w-lg">
        <div className="mx-auto grid h-16 w-16 sm:h-20 sm:w-20 place-items-center rounded-full bg-leaf/10 text-leaf mb-6">
          <CheckCircle2 className="h-8 w-8 sm:h-10 sm:w-10" />
        </div>
        <h2 className="font-display text-2xl sm:text-3xl text-primary mb-3">
          Appointment Requested
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground mb-6">
          We are confirming your slot and will call you shortly to finalize the
          booking.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-border shadow-glow max-w-4xl mx-auto">
      <h3 className="font-display text-xl sm:text-2xl text-primary mb-1.5">
        Book an Inspection
      </h3>
      <p className="text-xs sm:text-sm text-muted-foreground mb-6 sm:mb-8">
        Select a convenient date and time for our expert to visit your property.
      </p>

      {status === "error" && (
        <div className="mb-6 rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 text-sm text-destructive flex items-start gap-2.5">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">Booking failed:</span>{" "}
            {errorMessage}
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid gap-x-5 gap-y-4 md:grid-cols-2 text-left"
      >
        <input
          type="text"
          name="websiteURL"
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="md:col-span-2">
          <Select
            label="Service Needed"
            name="service"
            defaultValue={prefilledService}
            options={[
              "Termite Control",
              "Cockroach Control",
              "Rodent Control",
              "Mosquito Control",
              "Bed Bug Treatment",
              "Ant Control",
              "Wood Borer Treatment",
              "Commercial IPM",
              "General Inspection",
            ]}
            required
            disabled={status === "uploading" || status === "submitting"}
            error={fieldErrors.service}
            onChange={() => clearFieldError("service")}
          />
        </div>

        <DatePicker
          label="Preferred Date"
          name="preferredDate"
          required
          disabled={status === "uploading" || status === "submitting"}
          error={fieldErrors.preferredDate}
          onChange={() => clearFieldError("preferredDate")}
        />

        <Select
          label="Time Slot"
          name="preferredSlot"
          options={[
            "Morning (9 AM - 12 PM)",
            "Afternoon (12 PM - 4 PM)",
            "Evening (4 PM - 7 PM)",
          ]}
          required
          disabled={status === "uploading" || status === "submitting"}
          error={fieldErrors.preferredSlot}
          onChange={() => clearFieldError("preferredSlot")}
        />

        <div className="md:col-span-2 border-t border-border pt-6 mt-2">
          <h4 className="font-display text-lg text-primary mb-4">
            Contact Details
          </h4>
          <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
            <Field
              label="Full Name"
              name="name"
              required
              disabled={status === "uploading" || status === "submitting"}
              error={fieldErrors.name}
              onChange={() => clearFieldError("name")}
            />
            <Field
              label="Phone"
              name="phone"
              type="tel"
              placeholder="10-digit number"
              required
              disabled={status === "uploading" || status === "submitting"}
              error={fieldErrors.phone}
              onChange={() => clearFieldError("phone")}
            />
            <Field
              label="Email (Optional)"
              name="email"
              type="email"
              placeholder="your@email.com"
              disabled={status === "uploading" || status === "submitting"}
            />
            <Field
              label="Location / Area"
              name="location"
              placeholder="e.g., Andheri West"
              disabled={status === "uploading" || status === "submitting"}
            />
            <Select
              label="Property Type"
              name="property"
              options={[
                "Apartment",
                "Villa / Independent",
                "Office",
                "Restaurant",
                "Warehouse",
                "Shop",
                "Other",
              ]}
              disabled={status === "uploading" || status === "submitting"}
            />
            {/* <Select
              label="Urgency"
              name="urgency"
              options={[
                "Standard Booking",
                "Immediate / Today",
                "Within 2 Days",
              ]}
              disabled={status === "uploading" || status === "submitting"}
            /> */}
          </div>
        </div>

        <div className="md:col-span-2 mt-2">
          <label className="text-xs font-bold uppercase tracking-wider text-primary ml-1 mb-1.5 block">
            Message / Notes
          </label>
          <textarea
            name="message"
            rows={3}
            disabled={status === "uploading" || status === "submitting"}
            className="w-full rounded-2xl border border-input bg-ivory/50 px-4 py-3 text-sm outline-none transition-colors focus:border-leaf focus:ring-1 focus:ring-leaf disabled:opacity-50 resize-none"
            placeholder="Tell us more about the pest issue (optional)..."
          />
        </div>

        {/* CUSTOM DRAG AND DROP IMAGE UPLOAD */}
        <div className="md:col-span-2 mt-2">
          <label className="text-xs font-bold uppercase tracking-wider text-primary ml-1 mb-1.5 block">
            Upload Photo (Optional)
          </label>
          <div
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            className={`relative border-2 border-dashed rounded-2xl p-5 sm:p-8 text-center transition-all duration-200 cursor-pointer flex flex-col items-center justify-center ${isDragging ? "border-leaf bg-leaf/10 scale-[1.01]" : "border-border bg-ivory/50 hover:bg-secondary"} ${status === "uploading" || status === "submitting" ? "opacity-60 cursor-not-allowed" : ""}`}
          >
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10 disabled:cursor-not-allowed"
              disabled={status === "uploading" || status === "submitting"}
            />
            <UploadCloud
              className={`h-8 w-8 sm:h-10 sm:w-10 mb-3 transition-colors ${isDragging ? "text-leaf" : "text-muted-foreground"}`}
            />
            <p className="text-sm font-semibold text-primary mb-1">
              {isDragging ? "Drop to upload" : "Drag & Drop or Click"}
            </p>
            <p className="text-xs text-muted-foreground max-w-xs">
              Upload a photo of the pest or damage (Max 5MB). Accepted: JPG,
              PNG, WEBP.
            </p>
          </div>

          {/* IMAGE PREVIEW AREA */}
          {previewUrl && (
            <div className="mt-4 p-3 sm:p-4 bg-secondary/50 border border-border rounded-2xl flex items-center justify-between animate-fade-in gap-3">
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="h-12 w-12 sm:h-16 sm:w-16 object-cover rounded-lg shadow-sm border border-border shrink-0"
                />
                <div className="flex flex-col min-w-0">
                  <div className="text-sm font-medium text-primary truncate">
                    {file?.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {(file!.size / 1024 / 1024).toFixed(2)} MB
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={removeFile}
                disabled={status === "uploading" || status === "submitting"}
                className="h-8 w-8 bg-white border border-border text-destructive rounded-full flex items-center justify-center shadow-sm hover:bg-destructive hover:text-white transition-colors disabled:opacity-50 shrink-0"
                aria-label="Remove photo"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={status === "uploading" || status === "submitting"}
          className="md:col-span-2 mt-6 sm:mt-8 inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-amber px-8 py-4 text-sm sm:text-base font-bold text-primary shadow-amber hover:-translate-y-0.5 transition disabled:opacity-70 disabled:hover:translate-y-0 w-full sm:w-auto sm:justify-self-center md:w-full"
        >
          {status === "uploading" ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" /> Uploading Photo...
            </>
          ) : status === "submitting" ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" /> Booking
              Appointment...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" /> Book Appointment
            </>
          )}
        </button>
      </form>
    </div>
  );
}

/* ---------- CUSTOM UI COMPONENTS ---------- */
interface BaseFieldProps {
  label: string;
  name: string;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  onChange?: () => void;
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  disabled,
  error,
  onChange,
}: BaseFieldProps & { type?: string; placeholder?: string }) {
  const inputId = `input-${name}`;
  return (
    <div className="w-full">
      <label
        htmlFor={inputId}
        className="text-xs font-bold uppercase tracking-wider text-primary ml-1 mb-1.5 block"
      >
        {label}
        {required && <span className="text-amber-warm"> *</span>}
      </label>
      <input
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={255}
        onChange={onChange}
        className={`w-full rounded-xl sm:rounded-2xl border bg-ivory/50 px-4 py-3 sm:py-3.5 text-sm sm:text-base outline-none transition-all placeholder:text-muted-foreground/50 ${error ? "border-destructive focus:ring-1 focus:ring-destructive" : "border-input focus:border-leaf focus:ring-1 focus:ring-leaf"}`}
      />
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-destructive animate-fade-in pl-1">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {error}
        </p>
      )}
    </div>
  );
}

/* ---------- SMOOTH SLIDING SELECT COMPONENT ---------- */
function Select({
  label,
  name,
  options,
  required,
  disabled,
  error,
  onChange,
  defaultValue = "",
}: BaseFieldProps & { options: string[]; defaultValue?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(defaultValue);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerId = `select-trigger-${name}`;

  useEffect(() => {
    const clickAway = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", clickAway);
    return () => document.removeEventListener("mousedown", clickAway);
  }, []);

  const handleSelect = (option: string) => {
    setSelected(option);
    setIsOpen(false);
    if (onChange) onChange();
  };

  return (
    <div ref={dropdownRef} className="relative w-full">
      <label
        htmlFor={triggerId}
        className="text-xs font-bold uppercase tracking-wider text-primary ml-1 mb-1.5 block"
      >
        {label}
        {required && <span className="text-amber-warm"> *</span>}
      </label>
      <input type="hidden" name={name} value={selected} />
      <button
        id={triggerId}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between rounded-xl sm:rounded-2xl border bg-ivory/50 px-4 py-3 sm:py-3.5 text-sm sm:text-base outline-none transition-all text-left shadow-sm disabled:opacity-50 ${error ? "border-destructive focus:ring-1 focus:ring-destructive text-destructive" : isOpen ? "border-leaf ring-1 ring-leaf text-foreground" : "border-input focus:border-leaf focus:ring-1 focus:ring-leaf text-foreground"}`}
      >
        <span
          className={`block truncate ${selected ? "font-medium" : "text-muted-foreground/60"}`}
        >
          {selected || "Select…"}
        </span>
        <ChevronDown
          className={`h-4 w-4 sm:h-5 sm:w-5 shrink-0 transition-transform duration-200 ml-2 ${isOpen ? "rotate-180 text-leaf" : "text-muted-foreground"}`}
        />
      </button>

      {/* Changed to Smooth Slider instead of Conditional Fade */}
      <div
        className={`absolute z-50 w-full overflow-hidden rounded-2xl bg-white transition-all duration-300 ease-in-out ${
          isOpen && !disabled
            ? "mt-2 max-h-[300px] border border-border shadow-glow opacity-100 pointer-events-auto"
            : "mt-0 max-h-0 border-transparent shadow-none opacity-0 pointer-events-none"
        }`}
      >
        <div className="max-h-60 overflow-y-auto p-1.5 scrollbar-thin">
          {options.map((o) => (
            <div
              key={o}
              role="option"
              aria-selected={selected === o}
              onClick={() => handleSelect(o)}
              className={`cursor-pointer rounded-xl px-4 py-2.5 text-sm sm:text-base transition-colors flex items-center justify-between gap-2 ${selected === o ? "bg-secondary text-primary font-semibold" : "text-foreground/80 hover:bg-ivory"}`}
            >
              <span className="truncate">{o}</span>
              {selected === o && (
                <Check className="h-4 w-4 sm:h-5 sm:w-5 text-leaf shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>

      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-destructive animate-fade-in pl-1">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {error}
        </p>
      )}
    </div>
  );
}

/* ---------- SMOOTH SLIDING CUSTOM DATE PICKER ---------- */
function DatePicker({
  label,
  name,
  required,
  disabled,
  error,
  onChange,
}: BaseFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerId = `date-trigger-${name}`;

  useEffect(() => {
    const clickAway = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", clickAway);
    return () => document.removeEventListener("mousedown", clickAway);
  }, []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0,
  ).getDate();
  const firstDayOfMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1,
  ).getDay();

  const handleDateSelect = (day: number) => {
    const newDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day,
    );
    if (newDate < today) return; // Prevent past dates
    setSelectedDate(newDate);
    setIsOpen(false);
    if (onChange) onChange();
  };

  const nextMonth = () =>
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1),
    );
  const prevMonth = () => {
    const newMonth = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() - 1,
      1,
    );
    if (newMonth >= new Date(today.getFullYear(), today.getMonth(), 1)) {
      setCurrentMonth(newMonth);
    }
  };

  const formattedDate = selectedDate
    ? selectedDate.toLocaleDateString("en-CA", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";
  const isoDate = selectedDate ? selectedDate.toLocaleDateString("en-CA") : ""; // Format YYYY-MM-DD

  return (
    <div ref={dropdownRef} className="relative w-full">
      <label
        htmlFor={triggerId}
        className="text-xs font-bold uppercase tracking-wider text-primary ml-1 mb-1.5 block"
      >
        {label}
        {required && <span className="text-amber-warm"> *</span>}
      </label>

      <input type="hidden" name={name} value={isoDate} />

      <button
        id={triggerId}
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between rounded-xl sm:rounded-2xl border bg-ivory/50 px-4 py-3 sm:py-3.5 text-sm sm:text-base outline-none transition-all text-left shadow-sm disabled:opacity-50 ${error ? "border-destructive focus:ring-1 focus:ring-destructive text-destructive" : isOpen ? "border-leaf ring-1 ring-leaf text-foreground" : "border-input hover:border-border/80 focus:border-leaf focus:ring-1 focus:ring-leaf text-foreground"}`}
      >
        <span
          className={`block truncate ${selectedDate ? "font-medium" : "text-muted-foreground/60"}`}
        >
          {formattedDate || "Pick a date…"}
        </span>
        <CalendarIcon className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-muted-foreground ml-2" />
      </button>

      {/* Changed to Smooth Slider instead of Conditional Fade */}
      <div
        className={`absolute z-50 w-full min-w-[280px] max-w-[320px] bg-white overflow-hidden rounded-2xl transition-all duration-300 ease-in-out left-0 md:right-0 md:left-auto ${
          isOpen && !disabled
            ? "mt-2 max-h-[400px] border border-border shadow-glow opacity-100 pointer-events-auto"
            : "mt-0 max-h-0 border-transparent shadow-none opacity-0 pointer-events-none"
        }`}
      >
        {/* Inner wrapper holds the padding so max-h-0 can completely hide it */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={prevMonth}
              className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-primary hover:bg-border transition-colors disabled:opacity-30"
              disabled={
                currentMonth <=
                new Date(today.getFullYear(), today.getMonth(), 1)
              }
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="text-sm font-bold text-primary">
              {currentMonth.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </div>
            <button
              type="button"
              onClick={nextMonth}
              className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center text-primary hover:bg-border transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
              <div
                key={day}
                className="text-[10px] sm:text-xs font-bold text-muted-foreground"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 justify-items-center">
            {Array.from({ length: firstDayOfMonth }).map((_, i) => (
              <div key={`empty-${i}`} className="h-8 w-8 sm:h-9 sm:w-9" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dateToCheck = new Date(
                currentMonth.getFullYear(),
                currentMonth.getMonth(),
                day,
              );
              const isPast = dateToCheck < today;
              const isSelected =
                selectedDate &&
                dateToCheck.toDateString() === selectedDate.toDateString();
              const isToday =
                dateToCheck.toDateString() === today.toDateString();

              return (
                <button
                  key={day}
                  type="button"
                  disabled={isPast}
                  onClick={() => handleDateSelect(day)}
                  className={`h-8 w-8 sm:h-9 sm:w-9 rounded-full flex items-center justify-center text-sm transition-colors relative ${isPast ? "text-muted-foreground/30 cursor-not-allowed" : isSelected ? "bg-leaf text-white font-bold shadow-sm" : "text-primary hover:bg-secondary"} ${isToday && !isSelected ? "text-leaf font-semibold" : ""}`}
                >
                  {day}
                  {isToday && !isSelected && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-leaf rounded-full"></span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-destructive animate-fade-in pl-1">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {error}
        </p>
      )}
    </div>
  );
}