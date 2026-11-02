type Props = { data: Record<string, unknown> | null };

/** Renders a JSON-LD <script>. `<` is escaped so content can never close the tag. */
export function JsonLd({ data }: Props) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
