"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MDEditor from "@uiw/react-md-editor";
import { Save, Send } from "lucide-react";
import { z } from "zod";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import ImageField from "@/components/ImageField";
import Spinner from "@/components/Spinner";
import { useToast } from "@/hooks/use-toast";
import { createPitch, updateStartup } from "@/lib/actions";
import { formSchema } from "@/lib/zod";

const TITLE_LIMIT = 100;
const DESCRIPTION_LIMIT = 500;

function FieldError({ id, message }) {
  if (!message) return null;

  return (
    <p id={id} role="alert" className="startup-form_error">
      {Array.isArray(message) ? message[0] : message}
    </p>
  );
}

function CharCount({ value, limit }) {
  const isOver = value.length > limit;

  return (
    <span
      className={`ml-auto text-sm font-semibold tabular-nums ${
        isOver ? "text-destructive" : "text-black-300"
      }`}
    >
      {value.length}/{limit}
    </span>
  );
}

const StartupForm = ({ post }) => {
  const isEditing = Boolean(post?._id);

  const [errors, setErrors] = useState({});
  const [pitch, setPitch] = useState(post?.pitch ?? "");
  const [title, setTitle] = useState(post?.title ?? "");
  const [description, setDescription] = useState(post?.description ?? "");
  const { toast } = useToast();
  const router = useRouter();

  const handleFormSubmit = async (prevState, formData) => {
    try {
      const formValues = {
        title: formData.get("title"),
        description: formData.get("description"),
        category: formData.get("category"),
        link: formData.get("link"),
        pitch,
      };

      await formSchema.parseAsync(formValues);
      setErrors({});

      const result = isEditing
        ? await updateStartup(post._id, formData, pitch)
        : await createPitch(prevState, formData, pitch);

      if (result.status == "SUCCESS") {
        toast({
          title: isEditing ? "Changes saved" : "Post published",
          description: isEditing
            ? "Your post has been updated."
            : "Your startup pitch is live. Taking you to it now.",
          variant: "success",
        });

        router.push(`/startup/${result._id}`);
      } else if (result.error) {
        toast({
          title: "Something went wrong",
          description: result.error,
          variant: "destructive",
        });
      }

      return result;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors = error.flatten().fieldErrors;

        setErrors(fieldErrors);

        toast({
          title: "Check your inputs",
          description: "Some fields still need attention before we can save.",
          variant: "destructive",
        });

        return { ...prevState, error: "Validation failed", status: "ERROR" };
      }

      toast({
        title: "Something went wrong",
        description: `We couldn't ${
          isEditing ? "save your changes" : "publish your post"
        }. Please try again.`,
        variant: "destructive",
      });

      return {
        ...prevState,
        error: "An unexpected error has occurred",
        status: "ERROR",
      };
    }
  };

  const [state, formAction, isPending] = useActionState(handleFormSubmit, {
    error: "",
    status: "INITIAL",
  });

  return (
    <form action={formAction} className="startup-form" noValidate>
      <div>
        <div className="flex items-baseline gap-3">
          <label htmlFor="title" className="startup-form_label">
            Title
          </label>
          <CharCount value={title} limit={TITLE_LIMIT} />
        </div>

        <Input
          id="title"
          name="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="startup-form_input"
          required
          maxLength={TITLE_LIMIT}
          placeholder="Startup title"
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? "title-error" : undefined}
        />

        <FieldError id="title-error" message={errors.title} />
      </div>

      <div>
        <div className="flex items-baseline gap-3">
          <label htmlFor="description" className="startup-form_label">
            Description
          </label>
          <CharCount value={description} limit={DESCRIPTION_LIMIT} />
        </div>

        <Textarea
          id="description"
          name="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className="startup-form_textarea min-h-[120px]"
          required
          maxLength={DESCRIPTION_LIMIT}
          placeholder="A short summary of what you're building"
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? "description-error" : undefined}
        />

        <FieldError id="description-error" message={errors.description} />
      </div>

      <div>
        <label htmlFor="category" className="startup-form_label">
          Category
        </label>

        <Input
          id="category"
          name="category"
          defaultValue={post?.category ?? ""}
          className="startup-form_input"
          required
          placeholder="Tech, Health, Education…"
          aria-invalid={Boolean(errors.category)}
          aria-describedby={errors.category ? "category-error" : undefined}
        />

        <FieldError id="category-error" message={errors.category} />
      </div>

      <ImageField
        defaultValue={post?.image ?? ""}
        error={errors.link}
        onErrorClear={() =>
          setErrors((previous) => ({ ...previous, link: undefined }))
        }
      />

      <div data-color-mode="light">
        <label htmlFor="pitch" className="startup-form_label">
          Pitch
        </label>

        <MDEditor
          value={pitch}
          onChange={(value) => setPitch(value ?? "")}
          id="pitch"
          preview="edit"
          height={300}
          className="mt-3 !border-[3px] !border-black"
          style={{ borderRadius: 20, overflow: "hidden" }}
          textareaProps={{
            placeholder:
              "Briefly describe your idea and what problem it solves",
          }}
          previewOptions={{ disallowedElements: ["style"] }}
        />

        <FieldError id="pitch-error" message={errors.pitch} />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row-reverse">
        <button type="submit" className="startup-form_btn" disabled={isPending}>
          {isPending ? (
            <>
              <Spinner label={isEditing ? "Saving changes" : "Publishing your post"} />
              {isEditing ? "Saving…" : "Publishing…"}
            </>
          ) : (
            <>
              {isEditing ? "Save changes" : "Submit your pitch"}
              {isEditing ? (
                <Save className="size-6" aria-hidden="true" />
              ) : (
                <Send className="size-6" aria-hidden="true" />
              )}
            </>
          )}
        </button>

        {isEditing && (
          <Link
            href={`/startup/${post._id}`}
            className="inline-flex min-h-[70px] items-center justify-center rounded-full border-[4px] border-black bg-white px-8 text-[18px] font-bold shadow-nb nb-press hover:bg-white-100 sm:min-w-[12rem]"
          >
            Cancel
          </Link>
        )}
      </div>

      <p aria-live="polite" className="sr-only">
        {isPending
          ? isEditing
            ? "Saving your changes"
            : "Publishing your post"
          : state?.error || ""}
      </p>
    </form>
  );
};

export default StartupForm;
