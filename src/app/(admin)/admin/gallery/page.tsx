import Image from "next/image";
import {
  deleteGalleryAction,
  publishGalleryAction,
  unpublishGalleryAction,
  updateGalleryInlineAction,
} from "@/app/actions/admin";
import { GalleryForm } from "@/components/admin/gallery-form";
import {
  IconPublish,
  IconSave,
  IconSubmit,
  IconTrash,
  IconUnpublish,
} from "@/components/admin/admin-icons";
import {
  AdminEmpty,
  AdminPageHeader,
  AdminSection,
  AdminStatStrip,
  StatusMark,
  fieldClass,
} from "@/components/admin/admin-ui";
import { requireStaff } from "@/lib/auth";
import { getAdminGallery } from "@/services/gallery";

export default async function AdminGalleryPage() {
  await requireStaff();
  const items = await getAdminGallery();
  const published = items.filter((i) => i.isPublished).length;
  const drafts = items.length - published;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Gallery"

      />

      <AdminStatStrip
        items={[
          { label: "Total", value: items.length, tone: "neutral" },
          { label: "Published", value: published, tone: "ok" },
          { label: "Drafts", value: drafts, tone: drafts > 0 ? "warn" : "neutral" },
        ]}
      />

      <AdminSection
        title="Upload photo"

      >
        <GalleryForm />
      </AdminSection>

      <AdminSection
        title="Photo library"

      >
        {items.length === 0 ? (
          <AdminEmpty>No photographs yet. Upload the first image above.</AdminEmpty>
        ) : (
          <div className="grid gap-5 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-3 2xl:grid-cols-4">
            {items.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden border border-border bg-white shadow-[0_1px_0_rgba(26,39,68,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/20 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/75 to-transparent px-3 pt-10 pb-3">
                    <p className="truncate text-sm font-medium text-cream">{item.title}</p>
                    <p className="truncate text-xs text-cream/70">{item.category}</p>
                  </div>
                  <div className="absolute top-2.5 left-2.5">
                    <StatusMark status={item.isPublished ? "Published" : "Draft"} />
                  </div>
                </div>

                <form
                  id={`gallery-save-${item.id}`}
                  action={updateGalleryInlineAction}
                  className="grid flex-1 gap-2.5 p-3.5"
                >
                  <input type="hidden" name="id" value={item.id} />
                  <input
                    name="title"
                    defaultValue={item.title}
                    className={fieldClass}
                    placeholder="Title"
                    aria-label="Title"
                  />
                  <input
                    name="caption"
                    defaultValue={item.caption ?? ""}
                    className={fieldClass}
                    placeholder="Caption (optional)"
                    aria-label="Caption"
                  />
                  <div className="grid grid-cols-[1fr_4.5rem] gap-2">
                    <input
                      name="category"
                      defaultValue={item.category}
                      className={fieldClass}
                      placeholder="Category"
                      aria-label="Category"
                    />
                    <input
                      name="sortOrder"
                      type="number"
                      defaultValue={item.sortOrder}
                      className={fieldClass}
                      placeholder="#"
                      aria-label="Sort order"
                      title="Sort order"
                    />
                  </div>
                  <input
                    name="file"
                    type="file"
                    accept="image/*"
                    className="w-full text-[11px] text-muted file:mr-2 file:min-h-8 file:cursor-pointer file:border-0 file:bg-navy file:px-2.5 file:text-[11px] file:font-medium file:text-cream hover:file:bg-navy-deep"
                    aria-label="Replace image"
                  />
                  <label className="flex items-center gap-2 text-xs text-navy">
                    <input
                      type="checkbox"
                      name="publish"
                      defaultChecked={item.isPublished}
                      className="size-3.5 accent-navy"
                    />
                    Mark as published
                  </label>
                </form>

                <div className="flex items-center justify-end gap-1.5 border-t border-border bg-cream/40 px-3 py-2.5">
                  <IconSubmit
                    form={`gallery-save-${item.id}`}
                    title="Save changes"
                    tone="primary"
                  >
                    <IconSave />
                  </IconSubmit>
                  {item.isPublished ? (
                    <form action={unpublishGalleryAction}>
                      <input type="hidden" name="id" value={item.id} />
                      <IconSubmit title="Unpublish" tone="warn">
                        <IconUnpublish />
                      </IconSubmit>
                    </form>
                  ) : (
                    <form action={publishGalleryAction}>
                      <input type="hidden" name="id" value={item.id} />
                      <IconSubmit title="Publish" tone="success">
                        <IconPublish />
                      </IconSubmit>
                    </form>
                  )}
                  <form action={deleteGalleryAction}>
                    <input type="hidden" name="id" value={item.id} />
                    <IconSubmit title="Delete" tone="danger">
                      <IconTrash />
                    </IconSubmit>
                  </form>
                </div>
              </article>
            ))}
          </div>
        )}
      </AdminSection>
    </div>
  );
}
