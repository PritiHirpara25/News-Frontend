import { useState } from "react";
import { ImagePlus, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface SettingsFormData {
    websiteTitle: string;
    logo: File | null;
    footerDescription: string;
}

const initialFormState: SettingsFormData = {
    websiteTitle: "",
    logo: null,
    footerDescription: "",
};

export default function SettingsForm() {
    const [data, setData] = useState<SettingsFormData>(initialFormState);
    const [preview, setPreview] = useState("");

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setData((prev) => ({
            ...prev,
            logo: file,
        }));

        setPreview(URL.createObjectURL(file));
    };

    const removeLogo = () => {
        setData((prev) => ({
            ...prev,
            logo: null,
        }));

        setPreview("");
    };

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        console.log(data);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            {/* Website Title */}
            <div className="space-y-2">
                <Label htmlFor="websiteTitle">
                    Website Title
                </Label>

                <Input
                    id="websiteTitle"
                    name="websiteTitle"
                    type="text"
                    placeholder="Enter website title"
                    required
                    className="h-11 rounded-xl"
                    value={data.websiteTitle}
                    onChange={handleChange}
                />
            </div>

            {/* Website Logo */}
            <div className="space-y-2">
                <Label htmlFor="logo">
                    Website Logo
                </Label>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <label
                        htmlFor="logo"
                        className="flex h-32 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-input bg-muted/30 transition hover:border-primary hover:bg-primary/5 sm:w-48"
                    >
                        <ImagePlus className="size-7 text-muted-foreground" />

                        <span className="text-sm font-medium text-muted-foreground">
                            Upload Logo
                        </span>

                        <span className="text-xs text-muted-foreground">
                            PNG, JPG or SVG
                        </span>

                        <Input
                            id="logo"
                            name="logo"
                            type="file"
                            accept="image/png,image/jpeg,image/svg+xml,image/webp"
                            className="hidden"
                            onChange={handleLogoChange}
                        />
                    </label>

                    {/* Logo Preview */}
                    {preview && (
                        <div className="relative flex h-32 w-32 items-center justify-center rounded-xl border bg-muted/30 p-3">
                            <img
                                src={preview}
                                alt="Website logo preview"
                                className="max-h-full max-w-full object-contain"
                            />

                            <button
                                type="button"
                                onClick={removeLogo}
                                className="absolute -right-2 -top-2 flex size-7 cursor-pointer items-center justify-center rounded-full bg-destructive text-white shadow transition hover:bg-destructive/90"
                                aria-label="Remove logo"
                            >
                                <X size={15} />
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Footer Description */}
            <div className="space-y-2">
                <Label htmlFor="footerDescription">
                    Footer Description
                </Label>

                <Textarea
                    id="footerDescription"
                    name="footerDescription"
                    placeholder="Enter footer description..."
                    rows={4}
                    required
                    className="min-h-28 resize-none rounded-xl p-3"
                    value={data.footerDescription}
                    onChange={handleChange}
                />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end border-t pt-5">
                <Button
                    type="submit"
                    className="h-11 rounded-xl px-6 text-sm font-semibold"
                >
                    <Save size={17} className="mr-2" />
                    Save Settings
                </Button>
            </div>

        </form>
    );
}
