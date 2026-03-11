"use client";

import { useState, FormEvent } from "react";
import { SECTION_IDS } from "@/lib/constants";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ScrollFadeIn from "@/components/ui/ScrollFadeIn";

interface ShareMemoryProps {
  onMemorySubmitted?: () => void;
}

export default function ShareMemory({ onMemorySubmitted }: ShareMemoryProps) {
  const [name, setName] = useState("");
  const [relationship, setRelationship] = useState("");
  const [message, setMessage] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");
    setErrorMessage("");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("relationship", relationship);
    formData.append("message", message);
    // Honeypot field — value comes from the hidden input
    const honeypotInput = (e.target as HTMLFormElement).querySelector<HTMLInputElement>(
      'input[name="website"]'
    );
    if (honeypotInput) {
      formData.append("website", honeypotInput.value);
    }
    for (const photo of photos) {
      formData.append("photos", photo);
    }

    try {
      const res = await fetch("/api/memories", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setName("");
      setRelationship("");
      setMessage("");
      setPhotos([]);
      // Reset file input
      const fileInput = (e.target as HTMLFormElement).querySelector<HTMLInputElement>(
        'input[type="file"]'
      );
      if (fileInput) fileInput.value = "";
      onMemorySubmitted?.();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    if (files.length > 10) {
      setErrorMessage("You can upload up to 10 photos at a time.");
      setStatus("error");
      e.target.value = "";
      return;
    }

    for (const file of files) {
      if (file.size > 4 * 1024 * 1024) {
        setErrorMessage(`"${file.name}" exceeds the 4MB limit.`);
        setStatus("error");
        e.target.value = "";
        return;
      }
    }

    setPhotos(files);
    setErrorMessage("");
    setStatus("idle");
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <SectionWrapper id={SECTION_IDS.share} className="bg-cream">
      <ScrollFadeIn>
        <h2 className="font-serif text-3xl md:text-5xl text-brown text-center mb-4">
          Share a Memory
        </h2>
        <p className="text-center text-brown-light mb-12 max-w-2xl mx-auto text-lg">
          We&apos;d love to hear your stories about Carol. Share a memory, a photo, or both.
        </p>
      </ScrollFadeIn>

      <ScrollFadeIn>
        <form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto bg-warm-white rounded-2xl border border-gold-light/50 p-6 md:p-8 shadow-sm"
        >
          {/* Honeypot - hidden from humans */}
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              type="text"
              id="website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-brown mb-1">
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={100}
                className="w-full rounded-lg border border-gold-light/60 bg-cream/50 px-4 py-2.5 text-brown placeholder-brown-light/40 focus:border-sage focus:ring-2 focus:ring-sage/30 focus:outline-none transition-colors"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="relationship" className="block text-sm font-medium text-brown mb-1">
                Your Relationship to Carol *
              </label>
              <input
                type="text"
                id="relationship"
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                required
                maxLength={100}
                className="w-full rounded-lg border border-gold-light/60 bg-cream/50 px-4 py-2.5 text-brown placeholder-brown-light/40 focus:border-sage focus:ring-2 focus:ring-sage/30 focus:outline-none transition-colors"
                placeholder="e.g., Grandchild, Friend, Former Student"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-brown mb-1">
                Your Memory *
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                maxLength={2000}
                rows={5}
                className="w-full rounded-lg border border-gold-light/60 bg-cream/50 px-4 py-2.5 text-brown placeholder-brown-light/40 focus:border-sage focus:ring-2 focus:ring-sage/30 focus:outline-none transition-colors resize-y"
                placeholder="Share a favorite memory, story, or something you'd like Carol to know..."
              />
              <p className="text-xs text-brown-light/50 mt-1 text-right">
                {message.length}/2000
              </p>
            </div>

            <div>
              <label htmlFor="photos" className="block text-sm font-medium text-brown mb-1">
                Add Photos (optional)
              </label>
              <input
                type="file"
                id="photos"
                accept="image/jpeg,image/png,image/gif,image/webp"
                multiple
                onChange={handleFileChange}
                className="w-full text-sm text-brown-light file:mr-4 file:rounded-full file:border-0 file:bg-gold-light file:px-4 file:py-2 file:text-sm file:font-medium file:text-brown hover:file:bg-gold/50 file:cursor-pointer file:transition-colors"
              />
              <p className="text-xs text-brown-light/50 mt-1">
                JPEG, PNG, GIF, or WebP. Max 4MB each, up to 10 photos.
              </p>

              {/* Photo previews */}
              {photos.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {photos.map((file, index) => (
                    <div key={`${file.name}-${index}`} className="relative group">
                      <img
                        src={URL.createObjectURL(file)}
                        alt={file.name}
                        className="h-16 w-16 rounded-lg object-cover border border-gold-light/60"
                      />
                      <button
                        type="button"
                        onClick={() => removePhoto(index)}
                        className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-rose text-white text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label={`Remove ${file.name}`}
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {status === "success" && (
            <div className="mt-5 rounded-lg bg-sage/10 border border-sage/30 p-4 text-center">
              <p className="text-sage font-medium">
                Thank you for sharing your memory of Carol.
              </p>
            </div>
          )}

          {status === "error" && (
            <div className="mt-5 rounded-lg bg-rose/10 border border-rose/30 p-4 text-center">
              <p className="text-rose font-medium">{errorMessage}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 w-full rounded-full bg-sage px-8 py-3 text-white font-medium hover:bg-sage/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSubmitting ? "Sharing..." : "Share This Memory"}
          </button>
        </form>
      </ScrollFadeIn>
    </SectionWrapper>
  );
}
