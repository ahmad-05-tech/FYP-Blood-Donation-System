"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Activity, Loader2, ShieldCheck, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { useGetDonorUploadSignatureMutation } from "@/store/features/donor/donorApi";

export interface Profile {
  fullName: string;
  email: string;
  image: string;
  phone: string;
  address: string;
  city: string;
  bloodType: string;
  donationType: string;
  weight: string;
  height?: string;
  bmi?: string | number;
  age: string;
  gender: string;
  medicalConditions: string;
  bloodPressure?: string;
  hemoglobinLevel?: string | number;
  lastHealthCheckup?: string;
  hasTattooOrPiercing?: boolean;
  tattooOrPiercingDetails?: string;
  currentMedications?: string;
  allergies?: string;
  dietaryRestrictions?: string;
  availability: boolean;
  lastDonation: string;
  status?: string;
  serviceFee?: string | number;
}

interface ProfileDetailsFormProps {
  profile: Profile;
  isEditing: boolean;
  onProfileChange: (profile: Profile) => void;
}

export default function ProfileDetailsForm({ profile, isEditing, onProfileChange }: ProfileDetailsFormProps) {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [getUploadSignature] = useGetDonorUploadSignatureMutation();

  // Auto-calculate BMI when height or weight changes
  const calculateBMI = (weight: string, height: string): number | null => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    
    if (!w || !h || w <= 0 || h <= 0) {
      return null;
    }
    
    // BMI = weight(kg) / (height(m)^2)
    const heightInMeters = h / 100;
    const bmi = w / (heightInMeters * heightInMeters);
    return Math.round(bmi * 10) / 10; // Round to 1 decimal place
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const updatedProfile = { ...profile, [name]: value };
    
    // Auto-calculate BMI if weight or height changes
    if (name === "weight" || name === "height") {
      const newBMI = calculateBMI(
        name === "weight" ? value : profile.weight,
        name === "height" ? value : profile.height || ""
      );
      updatedProfile.bmi = newBMI || "";
    }
    
    onProfileChange(updatedProfile);
  };

  const handleUploadClick = () => {
    if (!isEditing || isUploading) return;
    fileInputRef.current?.click();
  };

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5MB.");
      return;
    }

    setIsUploading(true);
    try {
      const uploadConfig = await getUploadSignature().unwrap();
      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", uploadConfig.apiKey);
      formData.append("timestamp", String(uploadConfig.timestamp));
      formData.append("signature", uploadConfig.signature);
      formData.append("folder", uploadConfig.folder);

      const response = await fetch(`https://api.cloudinary.com/v1_1/${uploadConfig.cloudName}/image/upload`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorPayload = (await response.json().catch(() => null)) as { error?: { message?: string } } | null;
        throw new Error(errorPayload?.error?.message || "Upload failed");
      }

      const data = (await response.json()) as { secure_url?: string };
      if (!data.secure_url) {
        throw new Error("Missing image URL");
      }

      onProfileChange({ ...profile, image: data.secure_url });
      toast.success("Profile image uploaded.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to upload image. Please try again.";
      toast.error(message);
    } finally {
      setIsUploading(false);
    }
  };

  const inputClasses = "w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-[#1D3557] focus:ring-1 focus:ring-[#1D3557] outline-none transition-all text-sm disabled:bg-gray-50 disabled:text-gray-500";
  const labelClasses = "text-xs font-semibold text-gray-600 mb-1.5 block";

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-8">
      {/* Personal Information */}
      <div>
        <h3 className="text-sm font-bold text-[#1D3557] uppercase tracking-wider mb-6 pb-2 border-b border-gray-50">
          Personal Information
        </h3>
        <p className="text-xs text-gray-500 mb-4">
          You can update your name and donor details here. Your verified email address is fixed and cannot be changed.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className={labelClasses}>Full Name <span className="text-red-500">*</span></label>
            <input
              type="text"
              name="fullName"
              disabled={!isEditing}
              value={profile.fullName}
              onChange={handleChange}
              className={inputClasses}
            />
          </div>
          <div className="space-y-1">
            <label className={labelClasses}>Email Address <span className="text-red-500">*</span></label>
            <input
              type="email"
              name="email"
              disabled
              value={profile.email}
              onChange={handleChange}
              className={inputClasses}
            />
          </div>
          <div className="space-y-1">
            <label className={labelClasses}>Phone Number <span className="text-red-500">*</span></label>
            <input
              type="tel"
              name="phone"
              disabled={!isEditing}
              value={profile.phone}
              onChange={handleChange}
              className={inputClasses}
            />
          </div>
          <div className="space-y-1 md:col-span-2">
            <label className={labelClasses}>Profile Image</label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageSelect}
              className="hidden"
              disabled={!isEditing || isUploading}
            />
            <div className="border border-gray-200 rounded-lg p-3 bg-gray-50/60 space-y-3">
              <div className="flex items-center gap-3">
                {profile.image ? (
                  <Image
                    src={profile.image}
                    alt="Profile preview"
                    width={56}
                    height={56}
                    className="w-14 h-14 rounded-full object-cover border border-gray-200"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full bg-gray-200 text-gray-500 grid place-items-center text-xs font-semibold">
                    No image
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleUploadClick}
                  disabled={!isEditing || isUploading}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#1D3557] text-white text-xs font-semibold hover:bg-[#162944] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isUploading ? <Loader2 size={14} className="animate-spin" /> : <UploadCloud size={14} />}
                  {isUploading ? "Uploading..." : "Upload from device"}
                </button>
              </div>
              <input
                type="text"
                value={profile.image}
                disabled
                readOnly
                className={inputClasses}
                placeholder="Uploaded image URL will appear here"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className={labelClasses}>Gender <span className="text-red-500">*</span></label>
            <select
              name="gender"
              disabled={!isEditing}
              value={profile.gender}
              onChange={handleChange}
              className={inputClasses}
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className={labelClasses}>Address <span className="text-red-500">*</span></label>
            <input
              type="text"
              name="address"
              disabled={!isEditing}
              value={profile.address}
              onChange={handleChange}
              className={inputClasses}
            />
          </div>
          <div className="space-y-1">
            <label className={labelClasses}>City <span className="text-red-500">*</span></label>
            <input
              type="text"
              name="city"
              disabled={!isEditing}
              value={profile.city}
              onChange={handleChange}
              className={inputClasses}
            />
          </div>
        </div>
      </div>

      {/* Medical Information */}
      <div>
        <h3 className="text-sm font-bold text-[#1D3557] uppercase tracking-wider mb-6 pb-2 border-b border-gray-50">
          Medical Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1">
            <label className={labelClasses}>Blood Type <span className="text-red-500">*</span></label>
            <select
              name="bloodType"
              disabled={!isEditing}
              value={profile.bloodType}
              onChange={handleChange}
              className={inputClasses}
            >
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(type => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className={labelClasses}>Donation Type <span className="text-red-500">*</span></label>
            <select
              name="donationType"
              disabled={!isEditing}
              value={profile.donationType}
              onChange={handleChange}
              className={inputClasses}
            >
              <option>Blood</option>
              <option>Plasma</option>
              <option>Organ</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className={labelClasses}>Age <span className="text-red-500">*</span></label>
            <input
              type="number"
              name="age"
              disabled={!isEditing}
              value={profile.age}
              onChange={handleChange}
              className={inputClasses}
              min="18"
              max="65"
            />
          </div>
          <div className="space-y-1">
            <label className={labelClasses}>Weight (kg) <span className="text-red-500">*</span></label>
            <input
              type="number"
              name="weight"
              disabled={!isEditing}
              value={profile.weight}
              onChange={handleChange}
              className={inputClasses}
              placeholder="e.g., 70"
            />
            <p className="text-xs text-gray-500 mt-1">Used for BMI calculation</p>
          </div>
          <div className="space-y-1">
            <label className={labelClasses}>Height (cm) <span className="text-red-500">*</span></label>
            <input
              type="number"
              name="height"
              disabled={!isEditing}
              value={profile.height || ""}
              onChange={handleChange}
              className={inputClasses}
              placeholder="e.g., 175"
            />
            <p className="text-xs text-gray-500 mt-1">Used for BMI calculation</p>
          </div>
          <div className="space-y-1">
            <label className={labelClasses}>BMI (kg/m²) - Auto-calculated</label>
            <input
              type="number"
              name="bmi"
              disabled={true}
              value={profile.bmi || ""}
              className={`${inputClasses} bg-blue-50 text-blue-900 font-semibold cursor-not-allowed`}
              placeholder="Auto-calculated from height & weight"
              step="0.1"
              readOnly
            />
            <p className="text-xs text-gray-500 mt-1">
              {profile.bmi !== undefined && profile.bmi !== "" && (
                <>
                  {Number(profile.bmi) < 18.5 && "⚠️ Underweight"}
                  {Number(profile.bmi) >= 18.5 && Number(profile.bmi) < 25 && "✅ Normal weight (ideal)"}
                  {Number(profile.bmi) >= 25 && Number(profile.bmi) < 30 && "⚠️ Overweight"}
                  {Number(profile.bmi) >= 30 && "⚠️ Obese"}
                </>
              )}
            </p>
          </div>
          <div className="space-y-1">
            <label className={labelClasses}>Blood Pressure (mmHg)</label>
            <input
              type="text"
              name="bloodPressure"
              disabled={!isEditing}
              value={profile.bloodPressure || ""}
              onChange={handleChange}
              className={inputClasses}
              placeholder="Format: 120/80"
            />
          </div>
          <div className="space-y-1">
            <label className={labelClasses}>Hemoglobin Level (g/dL)</label>
            <input
              type="number"
              name="hemoglobinLevel"
              disabled={!isEditing}
              value={profile.hemoglobinLevel || ""}
              onChange={handleChange}
              className={inputClasses}
              placeholder="Men: 13.5-17.5, Women: 12-15.5"
              step="0.1"
            />
          </div>
          <div className="space-y-1">
            <label className={labelClasses}>Last Health Checkup</label>
            <input
              type="date"
              name="lastHealthCheckup"
              disabled={!isEditing}
              value={profile.lastHealthCheckup || ""}
              onChange={handleChange}
              className={inputClasses}
            />
          </div>
          <div className="md:col-span-3 space-y-1">
            <label className={labelClasses}>Medical Conditions (if any)</label>
            <textarea
              name="medicalConditions"
              disabled={!isEditing}
              value={profile.medicalConditions}
              onChange={handleChange}
              rows={2}
              className={`${inputClasses} resize-none`}
              placeholder="List any chronic conditions, diabetes, hypertension, etc."
            />
          </div>
          <div className="md:col-span-3 space-y-1">
            <label className={labelClasses}>Current Medications</label>
            <textarea
              name="currentMedications"
              disabled={!isEditing}
              value={profile.currentMedications || ""}
              onChange={handleChange}
              rows={2}
              className={`${inputClasses} resize-none`}
              placeholder="List any medications you are currently taking"
            />
          </div>
          <div className="md:col-span-3 space-y-1">
            <label className={labelClasses}>Allergies</label>
            <textarea
              name="allergies"
              disabled={!isEditing}
              value={profile.allergies || ""}
              onChange={handleChange}
              rows={2}
              className={`${inputClasses} resize-none`}
              placeholder="List any known allergies"
            />
          </div>
          <div className="md:col-span-3 space-y-1">
            <label className={labelClasses}>Dietary Restrictions</label>
            <select
              name="dietaryRestrictions"
              disabled={!isEditing}
              value={profile.dietaryRestrictions || ""}
              onChange={handleChange}
              className={inputClasses}
            >
              <option value="">None</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Vegan">Vegan</option>
              <option value="Gluten-Free">Gluten-Free</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="md:col-span-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="hasTattooOrPiercing"
                disabled={!isEditing}
                checked={profile.hasTattooOrPiercing || false}
                onChange={(e) => onProfileChange({ ...profile, hasTattooOrPiercing: e.target.checked })}
                className="w-4 h-4 rounded border-gray-300 text-[#1D3557] cursor-pointer"
              />
              <span className="text-sm font-semibold text-gray-600">
                I have tattoos or piercings
              </span>
            </label>
            {profile.hasTattooOrPiercing && (
              <div className="mt-3 space-y-1">
                <label className={labelClasses}>When was it done?</label>
                <input
                  type="date"
                  name="tattooOrPiercingDetails"
                  disabled={!isEditing}
                  value={profile.tattooOrPiercingDetails || ""}
                  onChange={handleChange}
                  className={inputClasses}
                />
                <p className="text-xs text-gray-500 mt-1">Note: Most blood banks require 6-12 months after tattoo/piercing</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Status */}
      <div>
        <h3 className="text-sm font-bold text-[#1D3557] uppercase tracking-wider mb-6 pb-2 border-b border-gray-50">
          Donation Status & Preferences
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1 p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
                  <Activity size={18} />
                </div>
                <span className="text-sm font-bold text-[#1D3557]">Last Donation</span>
              </div>
              <input
                type="date"
                name="lastDonation"
                disabled={!isEditing}
                value={profile.lastDonation}
                onChange={handleChange}
                className={`${inputClasses} text-lg font-black`}
              />
            </div>
            <div className="flex-1 p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
                  <ShieldCheck size={18} />
                </div>
                <span className="text-sm font-bold text-[#1D3557]">Donation Type</span>
              </div>
              <select
                name="status"
                disabled={!isEditing}
                value={profile.status || "Free"}
                onChange={handleChange}
                className={`${inputClasses} text-sm font-bold`}
              >
                <option value="Free">Free Donation</option>
                <option value="Paid">Paid Donation</option>
              </select>
            </div>
          </div>

          {/* Service Fee (only shown for Paid donations) */}
          {profile.status === "Paid" && (
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                  $
                </div>
                <span className="text-sm font-bold text-[#1D3557]">Service Fee *</span>
              </div>
              <input
                type="number"
                name="serviceFee"
                disabled={!isEditing}
                value={profile.serviceFee || ""}
                onChange={handleChange}
                min="0"
                max="100"
                placeholder="Enter fee (0-$100)"
                className={`${inputClasses} text-sm font-bold placeholder-gray-400`}
              />
              <p className="text-xs text-gray-600 mt-2">Set your donation service fee (USD $0-$100)</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
