import type { Thing } from "schema-dts";

interface SchemaProps {
  data: Thing;
}

export function Schema({ data }: SchemaProps) {
  const schema = Object.assign({ "@context": "https://schema.org" }, data);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
