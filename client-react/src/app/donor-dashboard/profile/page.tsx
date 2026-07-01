"use client";

import { useState, useMemo } from "react";
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import ProfileSidebar from "@/features/donor-dashboard/donor-profile/ProfileSidebar";
import ProfileDetailsForm, { Profile as ProfileForm } from "@/features/donor-dashboard/donor-profile/ProfileDetailsForm";
import GlobalDashboardHeader from "@/components/common/dashboard/GlobalDashboardHeader";
import { toast } from "sonner";
import { initialProfile } from "@/components/donor-dashboard/constants/profile";
import {
  useGetMyDonorProfileQuery,
  useCreateDonorProfileMutation,
  useUpdateDonorProfileMutation,
} from "@/store/features/donor/donorApi";
import type { CreateDonorRequest } from "@/store/features/donor/donor.types";
import { useAppSelector } from "@/store/hooks";

type ApiErrorData = {
  message?: string | string[];
  error?: string;
};

function getErrorMessage(error: unknown): string {
  if (!error) return "Something went wrong. Please try again.";

  if (typeof error === 'object' && 'data' in error) {
    const apiError = error as FetchBaseQueryError;
    const data = apiError.data as ApiErrorData | undefined;

    // Handle array of validation errors
    if (Array.isArray(data?.message)) {
      return data.message.join(" • ");
    }

    // Handle single error message
    if (typeof data?.message === 'string') {
      return data.message;
    }

    // Handle error field
    if (typeof data?.error === 'string') {
      return data.error;
    }

    // Handle status property
    if (apiError.status) {
      return `Request failed (${apiError.status})`;
    }
  }

  return "Something went wrong. Please try again.";
}

export default function ProfilePage() {
  const { accessToken, user } = useAppSelector((state) => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [editProfile, setEditProfile] = useState<ProfileForm>(initialProfile as ProfileForm);

  const { data: donorData, isLoading, error } = useGetMyDonorProfileQuery(undefined, {
    skip: !accessToken,
  });

  const [createDonorProfile, { isLoading: isCreating }] = useCreateDonorProfileMutation();
  const [updateDonorProfile, { isLoading: isUpdating }] = useUpdateDonorProfileMutation();

  const hasDonorProfile = !!donorData;
  const isSaving = isCreating || isUpdating;

  const apiProfile = useMemo(
    () =>
      donorData
        ? {
          fullName: donorData.name || user?.name || "",
          email: user?.email ?? donorData.email,
          image: donorData.image ?? "",
          phone: donorData.phone,
          address: donorData.address,
          city: donorData.city,
          bloodType: donorData.bloodGroup,
          donationType: donorData.donationType,
          weight: donorData.weight,
          height: donorData.height ?? "",
          bmi: donorData.bmi ?? "",
          age: String(donorData.age),
          gender: donorData.gender,
          medicalConditions: donorData.medicalConditions,
          bloodPressure: donorData.bloodPressure ?? "",
          hemoglobinLevel: donorData.hemoglobinLevel ?? "",
          lastHealthCheckup: donorData.lastHealthCheckup ?? "",
          hasTattooOrPiercing: donorData.hasTattooOrPiercing ?? false,
          tattooOrPiercingDetails: donorData.tattooOrPiercingDetails ?? "",
          currentMedications: donorData.currentMedications ?? "",
          allergies: donorData.allergies ?? "",
          dietaryRestrictions: donorData.dietaryRestrictions ?? "",
          availability: donorData.availability,
          lastDonation: donorData.lastDonation ?? "",
          status: donorData.status ?? "Free",
          serviceFee: donorData.serviceFee ?? "",
        }
        : {
          ...initialProfile,
          fullName: user?.name ?? "",
          email: user?.email ?? "",
          image: "",
        },
    [donorData, user?.email, user?.name],
  );

  const profile = isEditing ? editProfile : apiProfile;

  // Helper to calculate BMI from weight and height
  const calculatePayloadBMI = (weight: string, height?: string): number | undefined => {
    const w = weight ? parseFloat(weight) : 0;
    const h = height ? parseFloat(height) : 0;

    if (!w || !h || w <= 0 || h <= 0 || isNaN(w) || isNaN(h)) {
      return undefined;
    }

    const heightInMeters = h / 100;
    const bmi = w / (heightInMeters * heightInMeters);
    return Math.round(bmi * 10) / 10;
  };

  const buildPayload = (): CreateDonorRequest => {
    // Calculate or use existing BMI
    const bmi = editProfile.bmi
      ? Number(editProfile.bmi)
      : calculatePayloadBMI(editProfile.weight, editProfile.height);

    return {
      // Keep identity tied to verified signup/auth data.
      name:
        editProfile.fullName?.trim() ||
        user?.name ||
        apiProfile.fullName,
      email: user?.email ?? apiProfile.email,
      phone: editProfile.phone,
      address: editProfile.address,
      city: editProfile.city,
      bloodGroup: editProfile.bloodType as CreateDonorRequest["bloodGroup"],
      donationType: editProfile.donationType as CreateDonorRequest["donationType"],
      weight: editProfile.weight,
      height: editProfile.height || undefined,
      bmi: bmi,
      age: parseInt(editProfile.age, 10),
      gender: editProfile.gender as CreateDonorRequest["gender"],
      medicalConditions: editProfile.medicalConditions || undefined,
      bloodPressure: editProfile.bloodPressure || undefined,
      hemoglobinLevel: editProfile.hemoglobinLevel ? Number(editProfile.hemoglobinLevel) : undefined,
      lastHealthCheckup: editProfile.lastHealthCheckup || undefined,
      hasTattooOrPiercing: editProfile.hasTattooOrPiercing || undefined,
      tattooOrPiercingDetails: editProfile.tattooOrPiercingDetails || undefined,
      currentMedications: editProfile.currentMedications || undefined,
      allergies: editProfile.allergies || undefined,
      dietaryRestrictions: editProfile.dietaryRestrictions || undefined,
      lastDonation: editProfile.lastDonation || undefined,
      availability: editProfile.availability,
      status: (editProfile.status || "Free") as CreateDonorRequest["status"],
      serviceFee: editProfile.serviceFee ? Number(editProfile.serviceFee) : undefined,
      image: editProfile.image || undefined,
    };
  };

  const validateForm = (): string | null => {
    const payload = buildPayload();

    // Check required fields
    const requiredFields = [
      { field: "phone", label: "Phone number" },
      { field: "address", label: "Address" },
      { field: "city", label: "City" },
      { field: "bloodGroup", label: "Blood group" },
      { field: "donationType", label: "Donation type" },
      { field: "weight", label: "Weight" },
      { field: "height", label: "Height (required for BMI calculation)" },
      { field: "gender", label: "Gender" },
    ];

    const missingFields = requiredFields.filter(
      ({ field }) => !payload[field as keyof typeof payload] || payload[field as keyof typeof payload] === ""
    );

    if (missingFields.length > 0) {
      const fieldNames = missingFields.map((f) => f.label).join(", ");
      return `Please fill in the following required fields: ${fieldNames}`;
    }

    // Validate age
    const age = payload.age;
    if (isNaN(age) || age < 18 || age > 65) {
      return "Age must be between 18 and 65 years old";
    }

    // Validate BMI calculation
    if (!payload.bmi) {
      return "Unable to calculate BMI. Please ensure weight and height are valid numbers.";
    }

    if (payload.bmi < 18.5 || payload.bmi > 50) {
      return `BMI (${payload.bmi}) is outside safe donation range (18.5-29.9). Please consult a doctor.`;
    }

    // Validate service fee for paid donations
    if (payload.status === "Paid") {
      if (!payload.serviceFee || payload.serviceFee <= 0 || payload.serviceFee > 100) {
        return "Service fee is required for paid donations and must be between $0 and $100.";
      }
    }

    return null;
  };

  const handleSave = async () => {
    // Validate form before submission
    const validationError = validateForm();
    if (validationError) {
      toast.error(validationError);
      return;
    }

    try {
      if (hasDonorProfile) {
        await updateDonorProfile(buildPayload()).unwrap();
        toast.success("Profile updated successfully!");
      } else {
        await createDonorProfile(buildPayload()).unwrap();
        toast.success("Welcome to the donor network!");
      }
      setIsEditing(false);
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      toast.error(errorMessage);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    toast.info("Changes discarded");
  };

  const handleEnterEdit = () => {
    setEditProfile(apiProfile);
    setIsEditing(true);
  };

  const isNotFound = !isLoading && error && "status" in error && error.status === 404;

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto flex items-center justify-center min-h-[40vh]">
        <p className="text-gray-500 animate-pulse">Loading profile...</p>
      </div>
    );
  }

  if (error && !isNotFound) {
    return (
      <div className="max-w-5xl mx-auto flex items-center justify-center min-h-[40vh]">
        <p className="text-red-500">Failed to load profile. Please refresh the page.</p>
      </div>
    );
  }

  const pageTitle = hasDonorProfile ? "My Donor Profile" : "Become a Donor";
  const pageDescription = hasDonorProfile
    ? "Update your personal and medical information."
    : "Complete your profile to join our verified donor network.";

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-10">
      <GlobalDashboardHeader
        title={pageTitle}
        description={pageDescription}
        action={
          <div className="flex items-center gap-3">
            {!isEditing ? (
              <button
                onClick={handleEnterEdit}
                className="px-5 py-2 bg-[#1D3557] text-white rounded-lg hover:bg-[#162944] transition-all text-sm font-semibold shadow-sm"
              >
                {hasDonorProfile ? "Edit Profile" : "Register as Donor"}
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCancel}
                  disabled={isSaving}
                  className="px-5 py-2 text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-all text-sm font-semibold disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="px-5 py-2 bg-[#9F0712] text-white rounded-lg hover:bg-[#8a0610] transition-all text-sm font-semibold shadow-sm disabled:opacity-50"
                >
                  {isSaving ? "Saving..." : hasDonorProfile ? "Save Changes" : "Create Profile"}
                </button>
              </div>
            )}
          </div>
        }
      />

      {!hasDonorProfile && !isEditing && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-amber-800">
          <p className="font-semibold">You haven&apos;t registered as a donor yet.</p>
          <p className="text-sm mt-1">
            Click &quot;Register as Donor&quot; to fill in your details and join the network.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <ProfileSidebar profile={profile} isEditing={isEditing} />
        </div>
        <div className="lg:col-span-3 pr-2">
          <ProfileDetailsForm
            profile={profile}
            isEditing={isEditing}
            onProfileChange={setEditProfile}
          />
        </div>
      </div>
    </div>
  );
}

