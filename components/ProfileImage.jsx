"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil } from "lucide-react";

import AvatarSelector from "./AvatarSelector";
import SafeImage from "./SafeImage";
import Spinner from "./Spinner";
import { useToast } from "@/hooks/use-toast";

export default function ProfileImage({ user, isOwnProfile = false }) {
  const [showAvatarSelector, setShowAvatarSelector] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const finish = (response, data) => {
    if (!response.ok) {
      toast({
        title: "Couldn't update your photo",
        description:
          data?.error ||
          (response.status === 401
            ? "Please sign in first."
            : "Something went wrong. Please try again."),
        variant: "destructive",
      });
      return false;
    }

    toast({
      title: "Photo updated",
      description: "Your new profile picture is live.",
      variant: "success",
    });

    setShowAvatarSelector(false);
    router.refresh();
    return true;
  };

  const selectPreset = async (newAvatar) => {
    setIsUpdating(true);

    try {
      const response = await fetch("/api/user/update-avatar", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user._id, newAvatar }),
      });

      finish(response, await response.json().catch(() => null));
    } catch (error) {
      console.error("Error updating avatar:", error);
      toast({
        title: "Couldn't update your photo",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const uploadPhoto = async (file) => {
    setIsUpdating(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("userId", user._id);

      const response = await fetch("/api/user/upload-avatar", {
        method: "POST",
        body: formData,
      });

      finish(response, await response.json().catch(() => null));
    } catch (error) {
      console.error("Error uploading avatar:", error);
      toast({
        title: "Couldn't upload your photo",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const avatar = (
    <SafeImage
      src={user.image}
      alt={
        isOwnProfile ? "Your profile picture" : `${user.name}'s profile picture`
      }
      width={220}
      height={220}
      className={`profile_image size-[220px] transition-opacity ${
        isUpdating ? "opacity-50" : ""
      }`}
      fallback={
        <span className="profile_image flex size-[220px] items-center justify-center bg-primary-50 text-6xl font-black text-primary">
          {user.name?.[0]?.toUpperCase() || "?"}
        </span>
      }
    />
  );

  if (!isOwnProfile) {
    return <div className="relative">{avatar}</div>;
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowAvatarSelector(true)}
        disabled={isUpdating}
        aria-label="Change your profile picture"
        className="group relative rounded-full disabled:cursor-wait"
      >
        {avatar}

        <span className="absolute bottom-2 right-2 flex size-9 items-center justify-center rounded-full border-[3px] border-black bg-secondary shadow-nb transition-transform group-hover:scale-110">
          <Pencil className="size-4" aria-hidden="true" />
        </span>

        {isUpdating && (
          <span className="absolute inset-0 flex items-center justify-center rounded-full bg-white/40 text-black">
            <Spinner className="size-8" label="Updating photo" />
          </span>
        )}
      </button>

      <AvatarSelector
        open={showAvatarSelector}
        onOpenChange={setShowAvatarSelector}
        current={user?.image}
        isBusy={isUpdating}
        onSelect={selectPreset}
        onUpload={uploadPhoto}
      />
    </>
  );
}
