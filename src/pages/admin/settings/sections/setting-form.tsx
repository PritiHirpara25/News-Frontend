import { useEffect, useState } from "react";
import { ImagePlus, Loader2, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getSettingsData, updateSettingsData } from "@/api/admin/settings";
import { toast } from "@/components/toaster";

interface SettingsFormData {
    website_title: string;
    website_logo: File | null;
    footer_description: string;
}

const MAX_LOGO_SIZE = 5 * 1024 * 1024; // 5MB

const initialFormState: SettingsFormData = {
    website_title: "",
    website_logo: null,
    footer_description: "",
};

export default function SettingsForm() {

    const [data, setData] = useState<SettingsFormData>(initialFormState);
    const [preview, setPreview] = useState("");
    const [fetching, setFetching] = useState(true);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<any>({});

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                
                const res = await getSettingsData();
                
                if (res.settings) {
                    setData({
                        website_title: res.settings.website_title,
                        website_logo: null,
                        footer_description: res.settings.footer_description,
                    });
                    setPreview(res.settings.website_logo?.url ?? "");
                }
                
            } catch (err) {
                setErrors({
                    general: err instanceof Error ? err.message : "Failed to fetch settings",
                });
            } finally {
                setFetching(false);
            }
        };

        fetchSettings();
    }, []);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev: any) => ({
            ...prev,
            [name]: "",
        }));
    };

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > MAX_LOGO_SIZE) {
            setErrors((prev: any) => ({
                ...prev,
                website_logo: "Logo size must be less than 5MB",
            }));
            e.target.value = "";
            return;
        }

        setData((prev) => ({
            ...prev,
            website_logo: file,
        }));

        setErrors((prev: any) => ({
            ...prev,
            website_logo: "",
        }));

        setPreview(URL.createObjectURL(file));
        e.target.value = "";
    };

    const removeLogo = () => {
        setData((prev) => ({
            ...prev,
            website_logo: null,
        }));

        setPreview("");
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrors({});

        if (!data.website_logo && !preview) {
            setErrors({ website_logo: "Please upload a website logo" });
            return;
        }

        setLoading(true);

        try {
            const res = await updateSettingsData(data);

            setData({
                website_title: res.settings.website_title,
                website_logo: null,
                footer_description: res.settings.footer_description,
            });

            setPreview(res.settings.website_logo?.url ?? "");

            toast.add({
                title: "Settings updated successfully",
                type: "success"
            });

        } catch (err: any) {
            setErrors(
                err.errors || {
                    general: err instanceof Error ? err.message : "Failed to update settings",
                }
            );
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
                <Loader2 size={18} className="animate-spin" />
                Loading settings...
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">

            {/* Website Title */}
            <div className="space-y-2">
                <Label htmlFor="website_title">
                    Website Title
                </Label>

                <Input
                    id="website_title"
                    name="website_title"
                    type="text"
                    placeholder="Enter website title"
                    required
                    className="h-11 rounded-xl"
                    value={data.website_title}
                    onChange={handleChange}
                />

                {errors.website_title && (
                    <p className="text-sm text-destructive">{errors.website_title}</p>
                )}
            </div>

            {/* Website Logo */}
            <div className="space-y-2">
                <Label htmlFor="website_logo">
                    Website Logo
                </Label>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <label
                        htmlFor="website_logo"
                        className="flex h-32 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-input bg-muted/30 transition hover:border-primary hover:bg-primary/5 sm:w-48"
                    >
                        <ImagePlus className="size-7 text-muted-foreground" />

                        <span className="text-sm font-medium text-muted-foreground">
                            Upload Logo
                        </span>

                        <span className="text-xs text-muted-foreground">
                            PNG, JPG or SVG (max 5MB)
                        </span>

                        <Input
                            id="website_logo"
                            name="website_logo"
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
                                alt="Website website_logo preview"
                                className="max-h-full max-w-full object-contain"
                            />

                            <button
                                type="button"
                                onClick={removeLogo}
                                className="absolute -right-2 -top-2 flex size-7 cursor-pointer items-center justify-center rounded-full bg-destructive text-white shadow transition hover:bg-destructive/90"
                                aria-label="Remove website_logo"
                            >
                                <X size={15} />
                            </button>
                        </div>
                    )}
                </div>

                {errors.website_logo && (
                    <p className="text-sm text-destructive">{errors.website_logo}</p>
                )}
            </div>

            {/* Footer Description */}
            <div className="space-y-2">
                <Label htmlFor="footer_description">
                    Footer Description
                </Label>

                <Textarea
                    id="footer_description"
                    name="footer_description"
                    placeholder="Enter footer description..."
                    rows={4}
                    required
                    className="min-h-28 resize-none rounded-xl p-3"
                    value={data.footer_description}
                    onChange={handleChange}
                />

                {errors.footer_description && (
                    <p className="text-sm text-destructive">{errors.footer_description}</p>
                )}
            </div>

            {/* Error Message */}
            {errors.general && (
                <p className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {errors.general}
                </p>
            )}

            {/* Submit Button */}
            <div className="flex justify-end border-t pt-5">
                <Button
                    type="submit"
                    disabled={loading}
                    className="h-11 rounded-xl px-6 text-sm font-semibold"
                >
                    {loading ? (
                        <>
                            <Loader2 size={17} className="mr-2 animate-spin" />
                            Updating...
                        </>
                    ) : (
                        <>
                            <Save size={17} className="mr-2" />
                            Save Settings
                        </>
                    )
                    }
                </Button>
            </div>

        </form>
    );
}
