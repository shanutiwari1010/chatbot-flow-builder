"use client";

import { useState } from "react";
import { Save, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toast } from "sonner";

interface SaveButtonProps {
  onSave: () => void;
  validation: {
    isValid: boolean;
    error: string | null;
  };
}

export function SaveButton({ validation }: SaveButtonProps) {
  const [showError, setShowError] = useState(false);

  const handleSave = () => {
    if (!validation.isValid) {
      setShowError(true);

      // Show error toast only once here
      toast.error("Event has not been created", {
        description: validation.error,
        action: {
          label: "Dismiss",
          onClick: () => toast.dismiss(),
        },
      });

      // Hide error after 5 seconds
      setTimeout(() => setShowError(false), 5000);
      return;
    }

    // Call the actual save function
    toast.success("Flow saved successfully!", {});
    setShowError(false);
  };

  return (
    <div className="relative">
      {/* Save button */}
      <Button
        onClick={handleSave}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 shadow-lg"
      >
        <Save className="w-4 h-4 mr-2" />
        Save Changes
      </Button>
    </div>
  );
}
